# Checklist da Aplicação — NovoCar

**Data:** 05/12/2026  
**Front-end:** Angular 19 + PrimeNG 19 (`H:\novocar\novocar`)  
**Back-end:** Spring Boot 3.5 + MySQL (`H:\FlexDriveBackEnd`)  
**Legenda:** `[x]` implementado/validado · `[ ]` verificação manual pendente

---

## 1. Ambiente e execução

- [x] Front-end configurado para `http://localhost:4200`
- [x] Back-end configurado para `http://localhost:8080`
- [x] MySQL configurado em `application-dev.properties`
- [x] CORS liberado para o front-end
- [x] Upload de imagens em `uploads/`
- [x] Build de produção do Angular (`ng build`)
- [x] Projeto Selenium IDE importável (`testes-selenium/novocar.side`)
- [x] Dump do banco para outra máquina (`banco/novocar.sql`)
- [x] Backup das imagens de veículos (`banco/uploads.zip`)
- [x] Guia de instalação em outra máquina (`COMO_RODAR_EM_OUTRA_MAQUINA.md`)
- [ ] Validar execução em máquina limpa (sem cache/node_modules)
- [ ] Validar em Firefox/Edge além do Chrome

---

## 2. Autenticação e segurança

- [x] Login exclusivamente por e-mail
- [x] E-mail obrigatório, válido e com limite de 254 caracteres
- [x] E-mail rejeitado quando contém espaços
- [x] Senha com mínimo de 6 caracteres
- [x] Senha armazenada com BCrypt
- [x] Token JWT com perfil do usuário
- [x] Erro de login genérico: “E-mail ou senha inválidos.”
- [x] Rate limit de login: 5 falhas em 15 minutos
- [x] Retorno HTTP `429` após excesso de tentativas
- [x] SQL injection bloqueada na validação de e-mail
- [x] Rota `/main` protegida por `authGuard`
- [x] Menu e abas restritos por perfil
- [x] Backend protege endpoints administrativos com `hasRole("ADMIN")`
- [x] Logout remove token e perfil do `localStorage`
- [ ] Revisar expiração/renovação do token em sessões longas
- [ ] Validar mensagens de erro sem vazamento de dados internos

---

## 3. Área pública

- [x] Página inicial com hero/carrossel
- [x] Segundo slide com vídeo `carroacelerrando.mp4`
- [x] Vídeo com `muted`, `loop` e `playsinline`
- [x] Play/pause/reset sincronizados com a troca de slide
- [x] Seção “Nossos modelos” com veículos do backend
- [x] Seção “Nossos serviços”
- [x] Seção “Sobre a NovoCar”
- [x] Modal “Tenho interesse” no veículo
- [x] Botão “Ver detalhes” abre a página do veículo
- [x] Navegação do cabeçalho para login
- [x] Botão “Ver veículos” leva ao estoque
- [ ] Verificar carregamento das imagens em produção
- [ ] Verificar textos alternativos das imagens

---

## 4. Cadastro e login

- [x] Tela de login com validação visual
- [x] Botão “Entrar” desabilitado com formulário inválido
- [x] Cadastro público de usuário
- [x] Cadastro com nome, e-mail e senha
- [x] Redirecionamento para a área correta após login
- [x] ADMIN acessa o painel administrativo
- [x] CLIENTE acessa apenas o agendamento
- [ ] Validar recuperação de senha (não implementada)
- [ ] Validar confirmação de e-mail (não implementada)

---

## 5. Área do CLIENTE

- [x] CLIENTE visualiza apenas a aba “Agendar”
- [x] CLIENTE não vê a aba “Clientes”
- [x] CLIENTE agenda test drive para si
- [x] Seleção de veículo disponível
- [x] Seleção de data e hora
- [x] Data/hora precisa ter pelo menos 30 minutos de antecedência
- [x] Campo de observação
- [x] Listagem “Meus agendamentos”
- [x] Cancelamento do próprio agendamento
- [x] Status exibidos como Pendente, Confirmado, Realizado e Cancelado
- [ ] Validar comportamento em caso de dois agendamentos no mesmo horário
- [ ] Validar mensagens quando não há veículos disponíveis

---

## 6. Área do ADMIN — Clientes

- [x] Aba “Clientes” visível somente para ADMIN
- [x] Listagem de usuários com perfil CLIENTE
- [x] Busca por nome/e-mail
- [x] Visualização de detalhes
- [x] Edição de nome/e-mail
- [x] Alteração opcional de senha
- [x] Confirmação de senha
- [x] Exclusão de cliente com confirmação
- [x] Exclusão remove agendamentos vinculados
- [x] Sem cadastro de novo cliente pela aba administrativa
- [x] Ações dos botões não disparam o clique da linha
- [ ] Validar exclusão de cliente com histórico de logs
- [ ] Validar paginação com grande volume de usuários

---

## 7. Área do ADMIN — Veículos

- [x] Aba “Veículos” para ADMIN
- [x] Cadastro de veículo
- [x] Edição de veículo
- [x] Exclusão de veículo
- [x] Consulta/listagem de veículos
- [x] Upload de imagem principal
- [x] Pré-visualização da imagem
- [x] Campos obrigatórios validados
- [x] Situação: Disponível, Vendido e Reservado
- [x] Combustível: Gasolina, Etanol, Flex, Diesel, Híbrido e Elétrico
- [x] Transmissão: Manual, Automática, Automatizada e CVT
- [x] Busca e detalhes do veículo
- [ ] Validar limite/tamanho de imagem no front
- [ ] Validar remoção de imagem antiga ao trocar a foto

---

## 8. Área do ADMIN — Test drives

- [x] ADMIN agenda para qualquer cliente
- [x] ADMIN escolhe o cliente no formulário
- [x] ADMIN visualiza todos os agendamentos
- [x] Filtro por data
- [x] Filtro por veículo
- [x] Busca por cliente/veículo/observação/status
- [x] Resumo por situação
- [x] Confirmar agendamento
- [x] Marcar como Realizado
- [x] Cancelar agendamento
- [x] Rótulo “Encerrado” para itens sem ação
- [x] Status `CONCLUIDO` exibido como “Realizado”
- [ ] Validar regra de transição de status no backend
- [ ] Validar conflito de horário/veículo

---

## 9. Área do ADMIN — Logs de auditoria

- [x] Aba “Administração → Logs” visível somente para ADMIN
- [x] Consulta em `GET /log`
- [x] Logs gravados diretamente na tabela `log`
- [x] Publicação opcional no RabbitMQ
- [x] Registro de login
- [x] Registro de cadastro de usuário
- [x] Registro de atualização/exclusão de usuário
- [x] Registro de cadastro/atualização/exclusão de veículo
- [x] Registro de upload de imagem
- [x] Registro de criação/alteração/cancelamento de agendamento
- [x] Tabela com data/hora, usuário, operação, veículo e detalhes
- [x] Busca textual
- [x] Filtro por operação
- [x] Filtro por período
- [x] Botão “Atualizar”
- [x] Botão “Limpar filtros”
- [x] Contagem de registros
- [x] Diálogo com parâmetros formatados em JSON
- [x] Estado vazio explicativo
- [x] Endpoint protegido por `hasRole("ADMIN")`
- [ ] Definir política de retenção/limpeza de logs
- [ ] Validar paginação com muitos registros

---

## 10. Backend e API

- [x] `POST /auth/login`
- [x] `POST /auth/register`
- [x] CRUD de veículos
- [x] Upload de imagem de veículo
- [x] Endpoints de agendamento
- [x] Endpoints administrativos de usuários
- [x] `GET /log`
- [x] `POST /log` para integração externa
- [x] DTOs de resposta sem expor senha
- [x] Tratamento global de exceções com `{ erro }`
- [x] Validação de campos obrigatórios
- [x] Ordenação de logs do mais recente para o mais antigo
- [x] Enriquecimento de logs com nome do usuário e veículo
- [ ] Documentar todos os endpoints no Swagger
- [ ] Validar versionamento da API

---

## 11. Banco de dados

- [x] Tabela `usuario`
- [x] E-mail único e obrigatório
- [x] Tabela `carro`
- [x] Tabela `agendamento`
- [x] Tabela `log`
- [x] Chave estrangeira de agendamento para usuário/veículo
- [x] Exclusão de usuário remove agendamentos vinculados
- [x] `ddl-auto=update` no ambiente de desenvolvimento
- [ ] Criar script de migração para produção
- [ ] Criar rotina de backup
- [ ] Revisar índices para consultas de logs e agendamentos

---

## 12. Testes automatizados

- [x] Angular com Karma + Jasmine: **42/42 testes**
- [x] Backend com JUnit/Mockito: **59/59 testes**
- [x] Selenium IDE: **22/22 testes**
- [x] Teste de login ADMIN
- [x] Teste de login inválido
- [x] Teste de e-mail inválido
- [x] Teste de bloqueio de acesso do CLIENTE
- [x] Testes de listagem, busca, detalhes e edição de clientes
- [x] Teste de cadastro público e exclusão
- [x] Teste de SQL injection no e-mail
- [x] Teste de consulta de agendamentos
- [x] Testes da home, carrossel, vídeo e navegação
- [x] Teste de validação de cadastro de veículos
- [x] Teste de consulta de veículos
- [x] Teste do formulário de agendamento
- [x] Teste da aba de logs do ADMIN
- [ ] Adicionar teste de upload de imagem
- [ ] Adicionar teste de exclusão de veículo
- [ ] Adicionar teste de cancelamento de agendamento pelo CLIENTE

---

## 13. Qualidade e usabilidade

- [x] Layout com PrimeNG
- [x] Mensagens de sucesso/erro com Toast
- [x] Confirmação antes de exclusões
- [x] Estados de carregamento nas tabelas
- [x] Estado vazio nas tabelas
- [x] Tooltips nos botões de ação
- [x] Navegação por abas no painel
- [ ] Validar responsividade em celular/tablet
- [ ] Validar acessibilidade por teclado
- [ ] Validar contraste de cores
- [ ] Revisar textos e ortografia

---

## 14. Entrega e documentação

- [x] `README.md` do projeto Selenium
- [x] Instruções de importação do `.side`
- [x] Tabela com os 22 testes Selenium
- [x] Comandos de execução dos testes
- [x] Resultado da última execução registrado
- [x] Gerador `gerar-side.js`
- [ ] Criar manual do usuário ADMIN
- [ ] Criar manual do usuário CLIENTE
- [ ] Documentar variáveis de ambiente
- [ ] Documentar processo de deploy

---

## 15. Critérios de aceite finais

- [x] Login funciona por e-mail
- [x] Perfis ADMIN e CLIENTE respeitam as permissões
- [x] CLIENTE agenda apenas para si
- [x] ADMIN gerencia clientes, veículos, agendamentos e logs
- [x] Status dos agendamentos são exibidos corretamente
- [x] Logs de auditoria são consultáveis no painel ADMIN
- [x] Testes automatizados passando
- [x] Build do front-end passando
- [ ] Homologação final com usuário real
- [ ] Aprovação do cliente/professor
