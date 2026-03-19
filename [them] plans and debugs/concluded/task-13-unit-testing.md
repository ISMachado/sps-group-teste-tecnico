# Task 13 – Testes Unitários e Qualidade de Software

**Status:** planning  
**Prioridade:** Moderada  
**Área:** QA / Testes

---

## Objetivo

Comprovar a confiança e legibilidade do código com implementação técnica de Casos de Uso com ferramentas de mercado padrão.

---

## Requisitos e Ferramentas

- **Back-End (Jest + Supertest):** Criar 1 a 2 testes testando diretamente os Controllers (`AuthController` e listagem `/users` sem JWT).
- **Front-End (React Testing Lib + Jest):** Validar a renderização da Página de Login.
    
*(O projeto front em CRA já vem com test, bastando adaptar `App.test.js`).*

---

## Passos

- [ ] Instalar `jest` (se já não estiver nativo no Express Backend), `supertest` no devDeps.
- [ ] Implementar `tests/auth.test.js` ou equivalente para checar status_code 401 sem token e 200 com login Correto.
- [ ] Adicionar um scrip `"test"` no `package.json` do server.
- [ ] Implementar o front `SignIn.test.js` focado em checar presença dos campos `E-mail` e `Senha` usando TDD simples de visual.
- [ ] Rodar testes em ambas as pipelines.
- [ ] Atualizar `README.md` em ambos apontando seus respectivos comandos de test.

---

## Critério de Conclusão

`npm run test` passando limpamente nos dois diretórios com alta relevância funcional.
