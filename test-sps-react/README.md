# Teste Técnico SPS Group - Portal / Front-End (React.js)

Essa é a interface Front-End do sistema de gerenciamento de usuários construída em React (Create React App + React Router), de acordo com as especificações exigidas pelo teste da SPS.

Ela se conecta à API e implementa Autenticação JWT e proteção explícita das rotas (PrivateRoute). E claro, a interface traz um Design Premium customizado (Cores e Temas Dark Mode limpos) com CSS puro!

---

## 🎨 O que o Front-End faz?

- Uma página restrita e moderna de login. O sistema redireciona caso já tenha sessão (*SignIn*).
- Listagem dinâmica de Usuários, com tabela clean formatada e *Badges* (tags e componentes visuais).
- Criação e Edição unificadas num fluxo robusto e coeso de layout, mantendo o controle total da integridade (não deixa excluir o admin errado ou se perder em navegação).
- Modal customizado de remoção. Não usamos os "Alerts" padrões do navegador feiosos!
- Integração de um Axios Global para injetar todo "Bearer Token" automaticamente em qualquer requisição.

## 💾 Instalação e Execução

### 1️⃣ Instale as dependências
```bash
npm install
```

### 2️⃣ Variáveis de Ambiente
Temos uma chave pública para ligar a URL raiz do seu Back-end. Por favor, cheque se na raiz existe o seu `.env`:
```env
REACT_APP_SERVER_URL=http://localhost:3001
```

*(PS: Lembre-se, inicie o `test-sps-server` na aba ao lado (via pacote do repo Back-End), pois este React vai depender que ele esteja online para funcionar!).*

### 3️⃣ Inicie e veja a magia
```bash
npm start
```
Se o seu navegador não abrir de imediato, e caso a porta padrão `3000` esteja liberada, nós entraremos em [http://localhost:3000](http://localhost:3000).

---

## 🔒 Credenciais Iniciais de Administrador
Logo na tela inicial de Login, utilize essa conta padrão da API Node:
- **Email**: `admin@spsgroup.com.br`
- **Senha**: `1234`
