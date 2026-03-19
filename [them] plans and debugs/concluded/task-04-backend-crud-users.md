# Task 04 – Back-End: CRUD de Usuários

**Status:** planning  
**Prioridade:** Alta  
**Área:** Back-End (Node.js)

---

## Objetivo

Implementar as rotas CRUD completas para gerenciamento de usuários: cadastro, listagem, edição e exclusão.

---

## Campos do Usuário

```json
{
  "email": "string (único)",
  "nome": "string",
  "type": "string",
  "password": "string"
}
```

---

## Rotas a Implementar

| Método | Rota             | Descrição                     |
|--------|-----------------|-------------------------------|
| GET    | `/users`        | Listar todos os usuários       |
| POST   | `/users`        | Cadastrar novo usuário         |
| PUT    | `/users/:id`    | Editar dados de um usuário     |
| DELETE | `/users/:id`    | Excluir um usuário             |

> Todas as rotas devem estar **protegidas** pelo middleware JWT (Task 03).

---

## Regras de Negócio

- **Bloquear e-mails duplicados**: ao cadastrar, verificar se o e-mail já existe no banco
- Retornar erro `409 Conflict` ao tentar cadastrar e-mail já existente
- Retornar erro `404 Not Found` para operações em usuário inexistente
- **Não** expor o campo `password` nas respostas de listagem/edição

---

## Passos

- [ ] Criar rota `GET /users` – retorna lista de todos os usuários (sem senha)
- [ ] Criar rota `POST /users` – valida campos obrigatórios, verifica e-mail duplicado, cria usuário
- [ ] Criar rota `PUT /users/:id` – valida existência do usuário, atualiza os dados
- [ ] Criar rota `DELETE /users/:id` – valida existência do usuário, remove do banco fake
- [ ] Implementar validação de campos obrigatórios em todas as rotas
- [ ] Testar CRUD completo via Insomnia/Postman com token válido
- [ ] Verificar bloqueio de e-mail duplicado no cadastro

---

## Critério de Conclusão

Todas as 4 operações (Create, Read, Update, Delete) funcionando corretamente com validações de negócio aplicadas.
