# Task 08 – Front-End: Cadastro e Edição de Usuário

**Status:** planning  
**Prioridade:** Alta  
**Área:** Front-End (React.js)

---

## Objetivo

Implementar os formulários de **cadastro** e **edição** de usuários, consumindo as rotas da API com autenticação JWT.

---

## Campos do Formulário

| Campo    | Tipo   | Obrigatório |
|----------|--------|-------------|
| nome     | text   | Sim         |
| email    | email  | Sim         |
| type     | text/select | Sim   |
| password | password | Sim (apenas no cadastro) |

---

## Requisitos

- Formulário de **cadastro**: `POST /users` com todos os campos
- Formulário de **edição**: `PUT /users/:id` (pode omitir senha ou exigir nova)
- Bloquear submissão se e-mail já estiver em uso (exibir mensagem de erro da API)
- Redirecionar ou atualizar a lista após operação bem-sucedida
- Validação básica no front (campos obrigatórios não vazios, formato de e-mail)

---

## Passos

### Cadastro
- [ ] Criar componente/página ou modal `CreateUserForm`
- [ ] Implementar validação dos campos no front
- [ ] Fazer requisição `POST /users` (com token no header)
- [ ] Exibir erro de e-mail duplicado retornado pela API
- [ ] Após cadastro com sucesso, voltar para a listagem e atualizar a lista

### Edição
- [ ] Criar componente/página ou modal `EditUserForm`
- [ ] Pré-popular o formulário com dados atuais do usuário selecionado
- [ ] Fazer requisição `PUT /users/:id` (com token no header)
- [ ] Após edição com sucesso, voltar para a listagem e atualizar a lista

---

## Critério de Conclusão

Formulários de cadastro e edição funcionando com validação, comunicação com a API e feedbacks de sucesso/erro.
