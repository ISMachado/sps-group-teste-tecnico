# SPS Group - Desafio Técnico (Full-Stack)

Bem-vindo ao meu projeto para o processo seletivo da **SPS Group**. Este repositório contém a solução completa contemplando tanto a **API (Node.js)** quanto o **Frontend (React)** focados na Gestão de Usuários.

O sistema foi entregue cobrindo meticulosamente todos os requisitos obrigatórios, e estendido com diferenciais técnicos aplicados visando as melhores práticas do ecossistema JavaScript moderno.

## 🛠 Diferenciais Adicionados no Projeto
- **Testes Unitários (Jest + Supertest)**: Pipeline pronta cobrindo o Back-end e a renderização (DOM) do Front-end.
- **Swagger UI (OpenAPI)**: Documentação viva gerada automaticamente disponível no endpoint da API na rota `/api-docs`.
- **Validação com Zod**: Schemas robustos bloqueando dados corrompidos nos pacotes.
- **Rate Limit**: API travada defensivamente contra ataques de força-bruta (DDoS limit).
- **UX/UI Refinada**: Sistema *Design System* próprio Dark Mode implementado do Zero via CSS puro. Adição de buscas de dados dinâmicas (Local Filtering) e Micro-interações com *Toasts* de suceso via `react-hot-toast` + toggle `new-password`.

---

## 🚀 Como Executar Localmente

O código está isolado em seus respectivos ambientes. Para rodar a aplicação, você necessitará de dois instantes de Terminal (Nodes):

### 1️⃣ Back-End (API)
Navegue até a pasta do servidor e instale as dependências:
```bash
cd test-sps-server
npm install
npm run dev
```
> A partir daqui, o Servidor da API estará rodando ativo em `http://localhost:3001`
> **Dica:** Acesse a url `http://localhost:3001/api-docs` via Browser para testar todos os endpoints diretamente na interface iterativa do Swagger!


### 2️⃣ Front-End (Interface React)
Em outra janela de terminal (com o servidor da API online no background), navegue até a UI:
```bash
cd test-sps-react
npm install
npm start
```
> A aplicação hospedará dinamicamente o site em `http://localhost:3000` redirecionando suas requests auto.

---

## 🔒 Acessando o Sistema (Credenciais Pré definidas)
Fique à vontade para explorar as camadas de segurança internas através do usuário administrador Mock (Em memória física `fs` via Node):
- **Email:** `admin@spsgroup.com.br`
- **Senha:** `1234`

---

### Executando as Suítes de Testes (QA)
Você pode avaliar a arquitetura e testes de injeção aplicados nas lógicas usando na raiz de cada pasta correspondente:
- Back-End: `npm run test`
- Front-End: `npm run test`
