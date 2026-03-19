# Task 06 – Front-End: Rotas Protegidas (Acesso Restrito)

**Status:** planning  
**Prioridade:** Alta  
**Área:** Front-End (React.js)

---

## Objetivo

Implementar a proteção de rotas no front-end para que **apenas usuários autenticados** consigam acessar as páginas internas. Usuários não logados devem ser redirecionados para o Login.

---

## Requisitos

- Verificar presença do token JWT antes de renderizar rotas protegidas
- Redirecionar para `/login` se o token não existir
- Ao fazer logout, limpar o token e redirecionar para `/login`
- O token deve ser enviado no header `Authorization: Bearer <token>` em todas as requisições autenticadas

---

## Passos

- [ ] Criar componente `PrivateRoute` (ou `ProtectedRoute`) que verifica o token
- [ ] Configurar o React Router para usar `PrivateRoute` nas rotas protegidas
- [ ] Implementar função de logout (limpa token do localStorage e redireciona)
- [ ] Adicionar botão/opção de logout na interface
- [ ] Configurar interceptor/cliente HTTP (axios ou fetch) para enviar token automaticamente em todas as requisições
- [ ] Testar acesso às rotas protegidas sem login (deve redirecionar para `/login`)
- [ ] Testar que após login o acesso às rotas protegidas funciona
- [ ] Testar que logout redireciona para `/login`

---

## Critério de Conclusão

Rotas protegidas funcionando: usuários não autenticados são redirecionados para login e o token é enviado automaticamente nas requisições.
