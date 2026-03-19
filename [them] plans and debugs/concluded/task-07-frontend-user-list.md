# Task 07 – Front-End: Listagem de Usuários

**Status:** planning  
**Prioridade:** Alta  
**Área:** Front-End (React.js)

---

## Objetivo

Criar a tela de **listagem de usuários** que consome a API e exibe todos os usuários cadastrados, com opções de editar e excluir cada um.

---

## Requisitos

- Apenas usuários logados podem ver essa tela (Rota protegida – Task 06)
- Buscar lista de usuários via `GET /users` na API (com token JWT)
- Exibir os dados: nome, email, type
- Cada usuário deve ter botões/ações de **Editar** e **Excluir**
- Atualizar a lista automaticamente após cadastro, edição ou exclusão

---

## Passos

- [ ] Criar componente/página `UserListPage`
- [ ] Fazer requisição `GET /users` ao carregar a página (com token no header)
- [ ] Renderizar a lista de usuários em formato de tabela ou cards
- [ ] Adicionar botão de ação **Editar** em cada item (abre formulário ou modal)
- [ ] Adicionar botão de ação **Excluir** em cada item (com confirmação)
- [ ] Implementar feedback visual de carregamento (loading)
- [ ] Implementar feedback de erro caso a requisição falhe
- [ ] Adicionar botão **Cadastrar novo usuário** que leva ao formulário de criação
- [ ] Testar exibição com usuário admin na lista

---

## Critério de Conclusão

Listagem de usuários funcional exibindo dados da API com opções de editar e excluir visíveis em cada item.
