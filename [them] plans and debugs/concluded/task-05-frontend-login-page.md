# Task 05 – Front-End: Página de Login

**Status:** planning  
**Prioridade:** Alta  
**Área:** Front-End (React.js)

---

## Objetivo

Criar a página de **Login (signIn)** que conecta com a API de autenticação e armazena o token JWT para uso nas demais telas.

---

## Requisitos

- Formulário com campos: **email** e **senha**
- Ao submeter, fazer requisição `POST` para o endpoint de login da API
- Armazenar o token JWT retornado (localStorage ou sessionStorage)
- Redirecionar para a página principal após login bem-sucedido
- Exibir mensagem de erro para credenciais inválidas
- Usuário já logado não deve ver a página de login (redirecionar para home)

---

## Passos

- [ ] Verificar estrutura do projeto React existente (rotas, componentes já criados)
- [ ] Criar componente `LoginPage` (ou adaptar o existente)
- [ ] Implementar formulário de login com validação básica (campos não vazios)
- [ ] Criar serviço/função para chamar `POST /auth/login` na API
- [ ] Salvar token JWT no localStorage após login bem-sucedido
- [ ] Implementar redirecionamento para lista de usuários após login
- [ ] Exibir feedback de erro quando credenciais estiverem incorretas
- [ ] Criar contexto ou estado global de autenticação (AuthContext ou similar)
- [ ] Testar login com usuário admin (`admin@spsgroup.com.br` / `1234`)
- [ ] Testar com credenciais inválidas (deve mostrar erro)

---

## Critério de Conclusão

Página de login funcional: faz autenticação na API, salva token e redireciona corretamente.
