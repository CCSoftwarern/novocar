# 🚗 NovoCar

Sistema de gerenciamento de veículos desenvolvido com Angular no frontend e Spring Boot no backend.

## 🔐 Login de teste

Utilize as credenciais abaixo para acessar o sistema:

- **E-mail:** teste1@flexdrive.com
- **Senha:** 123456

## 🖥️ Tecnologias e requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- Angular CLI 19
- MySQL ou XAMPP
- Java JDK (compatível com o projeto Spring Boot)
- Maven (caso não esteja utilizando o Maven Wrapper)

## 📦 Backend – Spring Boot

Repositório:

https://github.com/CCSoftwarern/FlexDriveBackEnd.git

### Clonar o projeto

```bash
git clone https://github.com/CCSoftwarern/FlexDriveBackEnd.git
```

Após clonar, abra o projeto na IDE de sua preferência e execute a aplicação Spring Boot.

## 🌐 Frontend – Angular

Repositório:

https://github.com/CCSoftwarern/novocar.git

### Clonar o projeto

```bash
git clone https://github.com/CCSoftwarern/novocar.git
```

### Instalar dependências

Entre na pasta do projeto e execute:

```bash
npm install
```

### Executar em ambiente de desenvolvimento

```bash
ng serve
```

O frontend ficará disponível em:

```text
http://localhost:4200
```

## 🗄️ Banco de dados

O projeto utiliza MySQL.

### Configurações necessárias:

- **Banco de dados:** carros
- **Usuário:** root
- **Senha:** (vazia, sem senha)

Certifique-se de que o MySQL esteja em execução antes de iniciar o backend.

## 🚀 Executar versão de produção (Build)

Caso já exista uma versão compilada do frontend na pasta `dist`, execute:

```bash
cd H:\novocar\novocar
npx serve -s dist/novocar/browser -l 3000
```

O sistema ficará disponível em:

```text
http://localhost:3000
```

## 📚 Documentação da API (Swagger)

A documentação dos endpoints da API pode ser acessada através do Swagger, quando disponibilizado pelo backend.

**URL:** http://localhost:8080/swagger-ui/index.html

## ⚙️ Configuração do servidor Spring Boot

**URL:** A definir.

---

Desenvolvido por **CCSoftware**.

