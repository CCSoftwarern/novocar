# Como rodar o NovoCar em outra máquina

Guia para instalar e executar o front-end, o back-end e o banco em outro computador Windows.

---

## 1. O que instalar na outra máquina

| Programa | Versão recomendada | Para quê |
|---|---|---|
| Node.js | 20 LTS ou superior | Rodar o Angular |
| npm | junto com o Node | Instalar dependências |
| JDK | 17 ou superior | Rodar o Spring Boot |
| MySQL/MariaDB | 8.x ou MariaDB 10.4+ | Banco de dados |
| Google Chrome | atual | Testes Selenium |

Opcional:

- Git, para clonar os repositórios.
- Maven não precisa ser instalado: o back-end já tem `mvnw.cmd`.

---

## 2. Copiar os projetos

Copie as duas pastas para a outra máquina, mantendo a estrutura:

```text
H:\
├── novocar\
│   ├── novocar\          ← front-end Angular
│   ├── banco\            ← dump do banco e uploads
│   ├── testes-selenium\
│   └── CHECKLIST_APLICACAO.md
└── FlexDriveBackEnd\     ← back-end Spring Boot
```

Se os caminhos forem diferentes, ajuste os comandos abaixo.

---

## 3. Banco de dados

### 3.1 Iniciar o MySQL

Se estiver usando XAMPP:

```powershell
C:\xampp\mysql_start.bat
```

Ou inicie o serviço do MySQL pelo painel do XAMPP.

### 3.2 Criar o usuário da aplicação

O back-end usa por padrão:

```text
Banco: claudemyr
Usuário: aluno
Senha: 12345
```

No MySQL como `root`:

```powershell
C:\xampp\mysql\bin\mysql.exe -u root -e "CREATE USER IF NOT EXISTS 'aluno'@'localhost' IDENTIFIED BY '12345'; GRANT ALL PRIVILEGES ON claudemyr.* TO 'aluno'@'localhost'; FLUSH PRIVILEGES;"
```

Se o `root` tiver senha, use `-p` e digite a senha.

### 3.3 Importar o banco

O dump pronto está em:

```text
H:\novocar\banco\novocar.sql
```

Importe com:

```powershell
C:\xampp\mysql\bin\mysql.exe -u root < H:\novocar\banco\novocar.sql
```

O dump já cria o banco `claudemyr`, as tabelas e os dados de teste.

### 3.4 Restaurar as imagens dos veículos

Extraia o conteúdo de:

```text
H:\novocar\banco\uploads.zip
```

Para:

```text
H:\FlexDriveBackEnd\uploads\
```

Sem isso, os veículos cadastrados podem aparecer sem imagem.

---

## 4. Back-end

### 4.1 Conferir a configuração do banco

Arquivo:

```text
H:\FlexDriveBackEnd\src\main\resources\application-dev.properties
```

Configuração atual:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/claudemyr?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=America/Sao_Paulo&characterEncoding=UTF-8
spring.datasource.username=aluno
spring.datasource.password=12345
```

Se na outra máquina o usuário/senha forem diferentes, altere aqui.

### 4.2 Rodar o back-end

```powershell
cd H:\FlexDriveBackEnd
.\mvnw.cmd spring-boot:run
```

Ou gere o `.war` e execute:

```powershell
cd H:\FlexDriveBackEnd
.\mvnw.cmd package -DskipTests
java -jar target\LojaCarro-0.0.1-SNAPSHOT.war
```

O back-end sobe em:

```text
http://localhost:8080
```

Teste rápido:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:8080/auth/login -ContentType application/json -Body '{"email":"teste1@flexdrive.com","senha":"123456"}'
```

---

## 5. Front-end

### 5.1 Instalar dependências

```powershell
cd H:\novocar\novocar
npm install
```

### 5.2 Conferir a URL da API

Arquivos:

```text
src\environments\environment.ts
src\environments\environment.development.ts
```

Configuração atual:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'
};
```

Se o back-end estiver em outra máquina ou outra porta, altere `apiUrl`.

### 5.3 Rodar o front-end

```powershell
cd H:\novocar\novocar
npm start
```

Acesse:

```text
http://localhost:4200
```

---

## 6. Usuários de teste

Senha de todos: `123456`

| E-mail | Perfil |
|---|---|
| `teste1@flexdrive.com` | ADMIN |
| `claudemyr@flexdrive.com` | CLIENTE |
| `asdddd@flexdrive.com` | CLIENTE |
| `admin@flexdrive.com` | ADMIN — senha `admin123` |

---

## 7. Ordem correta para iniciar

1. MySQL
2. Back-end (`8080`)
3. Front-end (`4200`)
4. Abrir `http://localhost:4200`

---

## 8. Testes Selenium na outra máquina

Pré-requisitos:

- Front e back rodando.
- Google Chrome instalado.
- Node.js instalado.

Instale o runner:

```powershell
npm install -g selenium-side-runner
```

Crie um arquivo `.side.yml` na pasta `testes-selenium`:

```yaml
capabilities:
  browserName: chrome
  "goog:chromeOptions":
    args:
      - --headless=new
      - --no-sandbox
      - --window-size=1920,1080
```

Execute:

```powershell
cd H:\novocar\testes-selenium
npx selenium-side-runner -T 240000 -t 25000 novocar.side
```

Também é possível abrir o Selenium IDE no Chrome e importar `novocar.side`.

---

## 9. Rodar o front em rede local (opcional)

Para acessar o front de outro computador/celular na mesma rede:

```powershell
cd H:\novocar\novocar
npx ng serve --host 0.0.0.0 --port 4200
```

No back-end, ajuste a URL da API nos arquivos de environment para o IP da máquina:

```ts
apiUrl: 'http://192.168.0.10:8080'
```

E libere esse IP no CORS do back-end:

```text
H:\FlexDriveBackEnd\src\main\java\br\org\edu\ifrn\LojaCarro\security\SecurityConfig.java
```

Adicione a origem, por exemplo:

```java
"http://192.168.0.10:4200"
```

Depois reinicie o back-end.

---

## 10. Problemas comuns

| Problema | Causa provável | Solução |
|---|---|---|
| `Port 8080 already in use` | Outro processo usando a porta | Encerrar o processo ou trocar a porta |
| `Port 4200 already in use` | Outro `ng serve` rodando | Encerrar o outro processo |
| `Access denied for user 'aluno'` | Usuário não criado | Executar o `CREATE USER` do passo 3.2 |
| `Unknown database 'claudemyr'` | Dump não importado | Importar `banco\novocar.sql` |
| Imagens quebradas | Pasta `uploads` ausente | Extrair `banco\uploads.zip` em `FlexDriveBackEnd\uploads` |
| Erro de CORS | Origem não liberada | Ajustar `SecurityConfig.java` |
| `ng` não reconhecido | Dependências não instaladas | Rodar `npm install` |
| Java incompatível | JDK antigo | Instalar JDK 17 ou superior |

---

## 11. Checklist rápido de outra máquina

- [ ] Node.js instalado
- [ ] JDK 17+ instalado
- [ ] MySQL/MariaDB rodando
- [ ] Usuário `aluno` criado
- [ ] Dump `novocar.sql` importado
- [ ] Pasta `uploads` restaurada
- [ ] Back-end rodando em `8080`
- [ ] Front-end rodando em `4200`
- [ ] Login ADMIN funcionando
- [ ] Aba Logs abrindo
- [ ] Veículos com imagens
- [ ] Teste de agendamento funcionando
