# Task 03 – Back-End: Middleware de Autenticação (Rotas Protegidas)

**Status:** planning  
**Prioridade:** Alta  
**Área:** Back-End (Node.js)

---

## Objetivo

Criar e aplicar um middleware de autenticação que proteja **todas as rotas da API**, exigindo um token JWT válido em cada requisição.

---

## Requisitos

- Todas as rotas da API (exceto `/auth/login`) devem exigir token JWT
- Token deve ser enviado no header `Authorization: Bearer <token>`
- Retornar erro `401 Unauthorized` se o token estiver ausente ou inválido
- Retornar erro `403 Forbidden` se o token estiver expirado

---

## Passos

- [ ] Criar middleware `authMiddleware` que valida o JWT
- [ ] Extrair e verificar o token do header `Authorization`
- [ ] Anexar os dados do usuário à requisição (`req.user`) após validação
- [ ] Aplicar o middleware em todas as rotas protegidas
- [ ] Garantir que a rota de login **não** seja protegida
- [ ] Testar requisições sem token (deve retornar 401)
- [ ] Testar requisições com token válido (deve passar)
- [ ] Testar requisições com token expirado/inválido (deve retornar 401/403)

---

## Critério de Conclusão

Middleware funcionando: rotas protegidas bloqueiam acesso sem token válido, rota de login permanece pública.
