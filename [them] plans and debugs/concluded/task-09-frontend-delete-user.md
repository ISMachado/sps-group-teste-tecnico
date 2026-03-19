# Task 09 – Front-End: Excluir Usuário

**Status:** planning  
**Prioridade:** Média  
**Área:** Front-End (React.js)

---

## Objetivo

Implementar a funcionalidade de **exclusão de usuário** na interface, com confirmação do usuário antes de executar a ação e atualização da lista após o delete.

---

## Requisitos

- Botão de excluir disponível na listagem (Task 07)
- Exibir confirmação antes de deletar (alert, modal ou dialog)
- Chamar `DELETE /users/:id` com token JWT
- Atualizar a lista de usuários após exclusão bem-sucedida
- Exibir mensagem de erro se a exclusão falhar

---

## Passos

- [ ] Adicionar lógica de exclusão ao componente de listagem
- [ ] Exibir diálogo de confirmação: _"Tem certeza que deseja excluir este usuário?"_
- [ ] Fazer requisição `DELETE /users/:id` (com token no header)
- [ ] Remover o usuário da lista exibida após sucesso (sem necessidade de recarregar a página)
- [ ] Exibir feedback de erro se a API retornar erro
- [ ] Testar exclusão de usuário existente
- [ ] Testar exclusão com token inválido (deve redirecionar para login)

---

## Critério de Conclusão

Exclusão de usuários funcionando com confirmação, chamada à API e atualização da listagem.
