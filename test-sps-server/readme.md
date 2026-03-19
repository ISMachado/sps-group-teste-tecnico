# Teste Técnico SPS Group - API / Back-End (Node.js)

Esta é a API RESTful desenvolvida em Node.js e Express para o teste técnico da SPS Group. Ela gerencia o CRUD e a Autenticação de Usuários, com dados mockados em memória. 

---

## 🚀 Funcionalidades da API

- **Autenticação JWT** (`POST /auth/login`): Rota pública de login.
- **Middleware de Segurança**: Retorno de erros precisos (401 e 403) nas chamadas desprotegidas.
- **Toda API protegida** por JWT.
- **CRUD e Operações seguras**: Bloqueio de e-mail duplicado, verificação ativa etc.

## 💾 Instalação e Execução

### 1️⃣ Instale as dependências
```bash
npm install
```

### 2️⃣ Variáveis de Ambiente
O projeto já carrega um `.env` mínimo por padrão com a Porta `3001` e um `JWT_SECRET`. Se não existir, crie na raiz do repositório um arquivo `.env` com:
```env
PORT=3001
JWT_SECRET=super_senha_ultra_secreta_spsgroup
```

### 3️⃣ Execução
Para rodar a API de forma contínua em ambiente de desenvolvimento, rode:
```bash
npm run dev
```

A API estará rodando em `http://localhost:3001`!

---

## 🔒 Credenciais de Acesso de Teste (Usuário Admin)

Ao ligar a API, esse usuário é automaticamente injetado "mockado":

- **Email**: `admin@spsgroup.com.br`
- **Senha**: `1234`

Você pode ver os logs ou testar as rotas no Postman / Insomnia via **Bearer Token Auth**.

---

## 🛣️ Resumo das Rotas

- `POST /auth/login` → Efetua o login `(email, password)`. Devolve o `{token, user}`. Pública. 
- `GET /users` → Retorna a lista dos usuários cadastrados. **JWT Requerido.**
- `POST /users` → Cadastra. Campos: `name, email, type, password`. Bloqueia E-mail duplicado. **JWT Requerido.**
- `PUT /users/:id` → Edita o usuário passando seu id. Protegido. **JWT Requerido.**
- `DELETE /users/:id` → Remove um usuário do DB via id. **JWT Requerido.**
