// Gerador do projeto Selenium IDE (arquivo .side).
// Uso: node gerar-side.js
const fs = require('fs');
const path = require('path');

function uid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
  });
}

const cmd = (command, target = '', value = '') => ({
  id: uid(),
  comment: '',
  command,
  target,
  targets: [],
  value
});

// --- blocos reutilizados ----------------------------------------------------
const abrirLogin = () => cmd('open', '/login');

const loginAdmin = () => [
  cmd('type', 'id=email', 'teste1@flexdrive.com'),
  cmd('type', 'id=senha', '123456'),
  cmd('click', 'css=button.btn-login'),
  cmd('waitForElementVisible', 'css=.sidebar', '10000')
];

const loginCliente = () => [
  cmd('type', 'id=email', 'claudemyr@flexdrive.com'),
  cmd('type', 'id=senha', '123456'),
  cmd('click', 'css=button.btn-login'),
  cmd('waitForElementVisible', 'css=.sidebar', '10000')
];

const abrirAba = (nome) => [
  cmd('click', `xpath=//span[contains(@class,'p-panelmenu-item-label') and normalize-space()='${nome}']`)
];

const MENU_CLIENTES = "xpath=//span[contains(@class,'p-panelmenu-item-label') and normalize-space()='Clientes']";
const MENU_LOGS = "xpath=//span[contains(@class,'p-panelmenu-item-label') and normalize-space()='Logs']";
const BUSCA_CLIENTES = 'css=app-clientes input.search-input';
const SALVAR = "document.querySelectorAll('button').forEach(b => { if (b.textContent.trim() === 'Salvar alterações') b.click(); });";

// --- testes ----------------------------------------------------------------
const testes = [];
const teste = (name, commands) => testes.push({ id: uid(), name, commands });

teste('01 - Login ADMIN por e-mail', [
  abrirLogin(),
  cmd('assertText', 'css=.login-card h1', 'Bem-vindo!'),
  ...loginAdmin(),
  cmd('assertText', 'css=.perfil-rotulo', 'Administrador'),
  cmd('assertElementPresent', MENU_CLIENTES),
]);

teste('02 - Login com credenciais invalidas mostra erro', [
  abrirLogin(),
  cmd('type', 'id=email', 'inexistente@teste.com'),
  cmd('type', 'id=senha', '123456789'),
  cmd('click', 'css=button.btn-login'),
  cmd('waitForElementVisible', 'css=.alert-danger', '10000'),
  cmd('assertElementPresent', "xpath=//*[contains(.,'E-mail ou senha inválidos.') or contains(.,'Muitas tentativas')]")
]);

teste('03 - E-mail invalido bloqueia o botao Entrar', [
  abrirLogin(),
  cmd('type', 'id=email', 'sem-arroba'),
  cmd('sendKeys', 'id=email', '${KEY_TAB}'),
  cmd('type', 'id=senha', '123456'),
  cmd('assertElementPresent', 'css=button.btn-login[disabled]'),
  cmd('assertElementPresent', "xpath=//div[contains(@class,'text-danger') and contains(.,'Informe um e-mail válido.')]")
]);

teste('04 - CLIENTE nao ve a aba Clientes', [
  abrirLogin(),
  ...loginCliente(),
  cmd('assertText', 'css=.perfil-rotulo', 'Cliente'),
  cmd('assertElementNotPresent', MENU_CLIENTES),
  cmd('assertElementPresent', "xpath=//span[contains(@class,'p-panelmenu-item-label') and normalize-space()='Agendar']"),
]);

teste('05 - ADMIN lista os usuarios existentes', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Clientes'),
  cmd('waitForElementVisible', 'css=app-clientes .p-datatable', '10000'),
  cmd('assertElementPresent', "xpath=//*[contains(normalize-space(.),'usuário(s) com perfil CLIENTE')]"),
  cmd('assertElementPresent', "xpath=//td[contains(.,'claudemyr@flexdrive.com')]"),
  cmd('assertElementNotPresent', "xpath=//button[contains(normalize-space(.),'Novo cliente')]"),
]);

teste('06 - ADMIN filtra usuario pelo campo de busca', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Clientes'),
  cmd('waitForElementVisible', 'css=app-clientes .p-datatable', '10000'),
  cmd('type', BUSCA_CLIENTES, 'Claudemyr'),
  cmd('pause', '1000'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'Claudemyr')]", '10000'),
  cmd('pause', '1000'),
  cmd('waitForElementNotPresent', "xpath=//tbody/tr[contains(.,'asdddd')]", '10000'),
]);

teste('07 - ADMIN visualiza detalhes do usuario', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Clientes'),
  cmd('waitForElementVisible', 'css=app-clientes .p-datatable', '10000'),
  cmd('click', 'css=app-clientes tbody tr:first-child td:last-child p-button:nth-of-type(1) button'),
  cmd('waitForElementVisible', 'css=.detalhes', '10000'),
  cmd('assertElementPresent', "xpath=//span[contains(@class,'p-dialog-title') and contains(.,'Detalhes do cliente')]"),
  cmd('assertElementPresent', "xpath=//span[contains(@class,'detalhe-valor') and contains(.,'@')]"),
  cmd('click', "xpath=//button[contains(normalize-space(.),'Fechar')]"),
]);

teste('08 - ADMIN edita usuario sem trocar a senha', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Clientes'),
  cmd('waitForElementVisible', 'css=app-clientes .p-datatable', '10000'),
  cmd('type', BUSCA_CLIENTES, 'Claudemyr'),
  cmd('pause', '1000'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'Claudemyr')]", '10000'),
  cmd('executeScript', "document.querySelector('app-clientes tbody tr:first-child td:last-child p-button:nth-of-type(2) button').click();"),
  cmd('waitForElementVisible', 'id=nomeCliente', '10000'),
  cmd('assertValue', 'id=emailCliente', 'claudemyr@flexdrive.com'),
  cmd('assertValue', 'id=senhaCliente', ''),
  cmd('executeScript', SALVAR),
  cmd('waitForElementVisible', "xpath=//div[contains(@class,'p-toast-detail') and contains(.,'Cliente atualizado com sucesso!')]", '10000'),
]);

teste('09 - Cadastro publico cria usuario e ADMIN exclui', [
  abrirLogin(),
  cmd('executeScript', "return 'selenium' + Date.now() + '@teste.com';", 'emailQA'),
  cmd('executeScript', "return 'Usuario Selenium ' + Date.now();", 'nomeQA'),
  cmd('click', "xpath=//a[contains(normalize-space(.),'Criar conta')]"),
  cmd('waitForElementVisible', 'id=novoNome', '5000'),
  cmd('type', 'id=novoNome', '${nomeQA}'),
  cmd('type', 'id=novoEmail', '${emailQA}'),
  cmd('type', 'id=novaSenha', '123456'),
  cmd('type', 'id=confirmarSenha', '123456'),
  cmd('click', 'css=button.btn-login'),
  cmd('pause', '1000'),
  cmd('assertElementPresent', "xpath=//*[contains(normalize-space(.),'Conta criada com sucesso!')]"),
  ...loginAdmin(),
  ...abrirAba('Clientes'),
  cmd('waitForElementVisible', 'css=app-clientes .p-datatable', '10000'),
  cmd('type', BUSCA_CLIENTES, '${emailQA}'),
  cmd('pause', '1500'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'${emailQA}')]", '10000'),
  cmd('executeScript', "(() => { const tr = [...document.querySelectorAll('app-clientes tbody tr')].find(r => r.textContent.includes('selenium')); if (tr) tr.querySelector('p-button:nth-of-type(3) button').click(); return !!tr; })()"),
  cmd('waitForElementVisible', 'css=.p-confirmdialog', '10000'),
  cmd('executeScript', "document.querySelector('button.p-confirmdialog-accept-button').click();"),
  cmd('waitForElementVisible', "xpath=//div[contains(@class,'p-toast-detail') and contains(.,'removido')]", '10000'),
  cmd('pause', '1500'),
  cmd('waitForElementNotPresent', "xpath=//tbody/tr[contains(.,'${emailQA}')]", '10000'),
]);

teste('10 - Cadastro rejeita SQL injection no e-mail', [
  abrirLogin(),
  cmd('click', "xpath=//a[contains(normalize-space(.),'Criar conta')]"),
  cmd('waitForElementVisible', 'id=novoNome', '5000'),
  cmd('type', 'id=novoNome', 'Maria'),
  cmd('type', 'id=novoEmail', "' OR 1=1 --"),
  cmd('sendKeys', 'id=novoEmail', '${KEY_TAB}'),
  cmd('type', 'id=novaSenha', '123456'),
  cmd('type', 'id=confirmarSenha', '123456'),
  cmd('assertElementPresent', 'css=button.btn-login[disabled]'),
  cmd('assertElementPresent', "xpath=//div[contains(@class,'text-danger') and contains(.,'Informe um e-mail válido.')]")
]);

teste('11 - ADMIN consulta agendamentos e resumo', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Consultar'),
  cmd('waitForElementVisible', 'css=app-consulta .p-datatable', '10000'),
  cmd('assertElementPresent', "xpath=//*[contains(normalize-space(.),'Test drives agendados')]"),
  cmd('assertElementPresent', "xpath=//*[contains(normalize-space(.),'confirmado(s)')]"),
  cmd('assertElementPresent', "xpath=//*[contains(normalize-space(.),'realizado(s)')]"),
  cmd('assertElementPresent', 'id=filtroData'),
  cmd('type', 'css=app-consulta input.search-input', 'Claudemyr'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'Claudemyr')]", '10000'),
]);

// ───────────────────────── Página principal ─────────────────────────

teste('12 - Pagina principal carrega secoes e estoque', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.hero', '15000'),
  cmd('assertElementPresent', 'css=.carousel-inner'),
  cmd('assertElementPresent', 'css=.faixa-diferenciais'),
  cmd('assertElementPresent', "xpath=//h2[contains(normalize-space(.),'Nossos modelos')]"),
  cmd('waitForElementVisible', 'css=.veiculo-card', '15000'),
  cmd('assertElementPresent', "xpath=//h2[contains(normalize-space(.),'Nossos serviços')]"),
  cmd('assertElementPresent', "xpath=//h2[contains(normalize-space(.),'Sobre a NovoCar')]"),
  cmd('assertElementPresent', 'css=app-rodape footer')
]);

teste('13 - Menu superior navega para a secao Modelos', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.hero', '15000'),
  cmd('click', "xpath=//header//a[contains(@class,'nav-link') and normalize-space()='Modelos']"),
  cmd('waitForElementVisible', 'css=#Modelos .secao-titulo', '5000'),
  cmd('assertText', 'css=#Modelos .secao-titulo', 'Nossos modelos')
]);

teste('14 - Carrossel alterna entre imagem e video', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.carousel-inner', '15000'),
  cmd('assertElementPresent', 'css=.carousel-item.active img.hero-imagem'),
  cmd('click', 'css=.carousel-control-next'),
  cmd('pause', '1200'),
  cmd('assertElementPresent', 'css=.carousel-item.active video.hero-video'),
  cmd('click', 'css=.carousel-control-prev'),
  cmd('pause', '1200'),
  cmd('assertElementPresent', 'css=.carousel-item.active img.hero-imagem')
]);

teste('15 - Botao Tenho interesse abre o modal do veiculo', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.veiculo-card', '15000'),
  cmd('executeScript', "document.querySelector('.veiculo-card .veiculo-acoes button').click();"),
  cmd('waitForElementVisible', 'css=#modalInteresse.show', '5000'),
  cmd('assertElementPresent', 'css=#modalInteresse .modal-veiculo-nome'),
  cmd('assertElementPresent', "xpath=//div[@id='modalInteresse']//button[contains(normalize-space(.),'Agendar test drive')]")
]);

teste('16 - Ver detalhes abre a pagina do veiculo', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.veiculo-card', '15000'),
  cmd('executeScript', "document.querySelector('.veiculo-card .veiculo-detalhe-link').click();"),
  cmd('waitForElementVisible', 'css=.pagina-veiculo', '15000'),
  cmd('assertElementPresent', 'css=.painel-modelo'),
  cmd('assertElementPresent', 'css=.preco-valor'),
  cmd('assertElementPresent', "xpath=//nav[contains(@class,'trilha')]//a[contains(.,'Início')]")
]);

teste('17 - Login no cabecalho leva a tela de login', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.hero', '15000'),
  cmd('click', "xpath=//header//a[contains(@class,'iconeLogin') and contains(.,'Login')]"),
  cmd('waitForElementVisible', 'css=.login-card', '10000'),
  cmd('assertText', 'css=.login-card h1', 'Bem-vindo!')
]);

teste('18 - Botao Ver veiculos leva ao estoque', [
  cmd('open', '/'),
  cmd('waitForElementVisible', 'css=.carousel-item.active', '15000'),
  cmd('executeScript', "[...document.querySelectorAll(\"section#carosel .carousel-item.active button\")].find(b => b.textContent.includes('Ver veículos')).click();"),
  cmd('waitForElementVisible', 'css=#Modelos .veiculo-card', '15000'),
  cmd('assertElementPresent', "xpath=//h2[contains(normalize-space(.),'Nossos modelos')]")
]);

// ───────────────────── Cadastro / consulta / agendamento ─────────────────────

teste('19 - Validacao do formulario de cadastro de veiculos', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Veículos'),
  cmd('waitForElementVisible', 'css=app-veiculos .p-datatable', '10000'),
  cmd('executeScript', "[...document.querySelectorAll('button')].find(b => b.textContent.includes('Novo veículo')).click();"),
  cmd('waitForElementVisible', "xpath=//span[contains(@class,'p-dialog-title') and normalize-space()='Cadastrar veículo']", '10000'),
  cmd('assertElementPresent', "xpath=//button[contains(normalize-space(.),'Salvar') and @disabled]"),
  cmd('executeScript', "['marca','modelo'].forEach(id => { const el = document.getElementById(id); el.focus(); el.dispatchEvent(new Event('blur', { bubbles: true })); });"),
  cmd('assertElementPresent', "xpath=//small[contains(normalize-space(.),'Informe a marca.')]"),
  cmd('assertElementPresent', "xpath=//small[contains(normalize-space(.),'Informe o modelo.')]"),
  cmd('assertElementPresent', "xpath=//button[contains(normalize-space(.),'Salvar') and @disabled]")
]);

teste('20 - Consulta de veiculos filtra e abre detalhes', [
  abrirLogin(),
  ...loginAdmin(),
  ...abrirAba('Veículos'),
  cmd('waitForElementVisible', 'css=app-veiculos tbody tr', '10000'),
  cmd('type', 'css=app-veiculos input.search-input', 'KA'),
  cmd('pause', '1500'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'KA')]", '10000'),
  cmd('assertElementPresent', "xpath=//tbody/tr[contains(.,'FORD')]"),
  cmd('executeScript', "document.querySelector('app-veiculos tbody tr').click();"),
  cmd('waitForElementVisible', 'css=.detalhes', '10000'),
  cmd('assertElementPresent', 'css=.detalhes-nome'),
  cmd('assertElementPresent', "xpath=//span[contains(normalize-space(.),'Código #')]"),
  cmd('executeScript', "[...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Fechar').click();")
]);

teste('21 - Comportamento do formulario de agendamento', [
  abrirLogin(),
  ...loginCliente(),
  cmd('waitForElementVisible', 'css=app-agendar form', '10000'),
  cmd('assertElementPresent', "xpath=//h1[contains(normalize-space(.),'Agendar test drive')]"),
  cmd('assertElementPresent', 'id=veiculo'),
  cmd('assertElementPresent', 'id=dataHora'),
  cmd('assertElementPresent', "xpath=//h2[contains(normalize-space(.),'Meus agendamentos')]"),
  cmd('assertElementPresent', "xpath=//button[contains(normalize-space(.),'Agendar test drive') and @disabled]"),
  cmd('type', 'id=dataHora', '01/01/2020 10:00'),
  cmd('executeScript', "document.getElementById('dataHora').dispatchEvent(new Event('blur', { bubbles: true }));"),
  cmd('waitForElementPresent', "xpath=//small[contains(normalize-space(.),'Informe a data e o horário.')]", '5000'),
  cmd('assertElementPresent', "xpath=//button[contains(normalize-space(.),'Agendar test drive') and @disabled]")
]);

teste('22 - ADMIN consulta os logs de auditoria', [
  abrirLogin(),
  ...loginAdmin(),
  cmd('assertElementPresent', MENU_LOGS),
  ...abrirAba('Logs'),
  cmd('waitForElementVisible', 'css=app-logs .p-datatable', '10000'),
  cmd('assertText', 'css=app-logs .table-title .title', 'Logs de auditoria'),
  cmd('assertElementPresent', "xpath=//th[contains(normalize-space(.),'Operação')]"),
  cmd('assertElementPresent', "xpath=//th[contains(normalize-space(.),'Usuário')]"),
  cmd('assertElementPresent', "xpath=//th[contains(normalize-space(.),'Veículo')]"),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'Login')]", '10000'),
  cmd('type', 'css=app-logs input.search-input', 'Login'),
  cmd('pause', '1000'),
  cmd('waitForElementVisible', "xpath=//tbody/tr[contains(.,'Login')]", '10000'),
  cmd('assertElementPresent', "xpath=//button[contains(normalize-space(.),'Limpar filtros')]"),
  cmd('executeScript', "document.querySelector('app-logs tbody tr').click();"),
  cmd('waitForElementVisible', 'css=.detalhe-parametros pre', '10000'),
  cmd('assertElementPresent', "xpath=//span[contains(@class,'p-dialog-title') and contains(.,'Detalhes do log')]"),
  cmd('assertElementPresent', "xpath=//pre[contains(.,'@flexdrive.com')]"),
  cmd('assertElementNotPresent', "xpath=//*[contains(normalize-space(.),'Acesso restrito')]")
]);

const projeto = {
  id: uid(),
  version: '2.0',
  name: 'NovoCar - Regressao',
  url: 'http://localhost:4200/login',
  tests: testes,
  suites: [{
    id: uid(),
    name: 'Suite completa',
    parallel: false,
    tests: testes.map((t) => t.id)
  }],
  urls: ['http://localhost:4200/login'],
  plugins: []
};

const destino = path.join(__dirname, 'novocar.side');
fs.writeFileSync(destino, JSON.stringify(projeto, null, 2) + '\n', 'utf8');
console.log(`${destino} - ${testes.length} testes, ${testes.reduce((n, t) => n + t.commands.length, 0)} comandos`);
