# Testes Selenium IDE — NovoCar

Projeto Selenium IDE importável (`novocar.side`) com **22 testes de regressão** para o NovoCar.
Não há gravação de tela: o entregável é apenas o projeto `.side` e seu gerador.

## Pré-requisitos

- Front-end Angular em `http://localhost:4200` (`npm start` em `novocar/`).
- Back-end Spring Boot em `http://localhost:8080` (MySQL configurado em `application-dev.properties`; por padrão `claudemyr`, usuário `aluno`).
- Usuários de teste (senha `123456`):
  - `teste1@flexdrive.com` — ADMIN
  - `claudemyr@flexdrive.com` — CLIENTE
  - `asdddd@flexdrive.com` — CLIENTE (usado apenas como referência no teste 06)
- Veículo cadastrado: `FORD KA` (usado no teste 20).

## Importar no Selenium IDE

1. Abra o Selenium IDE (extensão do Chrome/Firefox).
2. `File → Open...` e selecione `novocar.side`.
3. A suíte **Suite completa** com os 22 testes aparecerá. A URL base é
   `http://localhost:4200/login`.
4. Clique em **Run all tests in suite**.

## Executar pela linha de comando (opcional)

```powershell
npm install -g selenium-side-runner
npx selenium-side-runner -T 240000 -t 25000 "H:\novocar\testes-selenium\novocar.side"
```

Para Chrome headless, crie um `.side.yml` no diretório de execução:

```yaml
capabilities:
  browserName: chrome
  "goog:chromeOptions":
    args: [--headless=new, --no-sandbox, --window-size=1920,1080]
```

## Testes incluídos

| # | Teste | Cobertura |
|---|---|---|
| 01 | Login ADMIN por e-mail | autenticação e perfil |
| 02 | Login com credenciais inválidas | mensagem de erro |
| 03 | E-mail inválido bloqueia o botão Entrar | validação do login |
| 04 | CLIENTE não vê a aba Clientes | controle de acesso |
| 05 | ADMIN lista os usuários existentes | CRUD ADMIN — leitura |
| 06 | ADMIN filtra usuário pelo campo de busca | filtro da tabela |
| 07 | ADMIN visualiza detalhes do usuário | diálogo de detalhes |
| 08 | ADMIN edita usuário sem trocar a senha | edição com senha opcional |
| 09 | Cadastro público cria usuário e ADMIN exclui | cadastro + exclusão (limpa o próprio usuário ao final) |
| 10 | Cadastro rejeita SQL injection no e-mail | segurança |
| 11 | ADMIN consulta agendamentos e resumo | consulta ADMIN |
| 12 | Página principal carrega seções e estoque | home |
| 13 | Menu superior navega para a seção Modelos | navegação |
| 14 | Carrossel alterna entre imagem e vídeo | home com vídeo |
| 15 | Botão Tenho interesse abre o modal do veículo | home → modal |
| 16 | Ver detalhes abre a página do veículo | navegação para detalhe |
| 17 | Login no cabeçalho leva à tela de login | navegação |
| 18 | Botão Ver veículos leva ao estoque | navegação |
| 19 | Validação do formulário de cadastro de veículos | campos obrigatórios e botão desabilitado |
| 20 | Consulta de veículos filtra e abre detalhes | serviço de consulta de veículos |
| 21 | Comportamento do formulário de agendamento | campos, botão e validação de data |
| 22 | ADMIN consulta os logs de auditoria | aba Logs, colunas, busca, detalhes e limpeza de filtros |

## Gerar novamente o `.side`

O arquivo é gerado por `gerar-side.js` (não editar `novocar.side` diretamente):

```powershell
cd H:\novocar\testes-selenium
node gerar-side.js
```

Se o teste 09 for interrompido, remova os usuários residueis:

```sql
DELETE FROM usuario WHERE email LIKE 'selenium%';
```

## Validação

Execução real com `selenium-side-runner` + Chrome 158 headless em 05/12/2026:
**22 testes, 22 aprovados, 0 falhas**.

Os testes Angular (`ng test`, 42/42), os testes do backend (59/59) e o build (`ng build`) também passaram.
