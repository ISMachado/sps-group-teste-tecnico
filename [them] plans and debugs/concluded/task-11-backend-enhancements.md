# Task 11 – Melhorias do Back-End (Nível Sênior)

**Status:** planning  
**Prioridade:** Alta  
**Área:** Back-End (Node.js)

---

## Objetivo

Elevar o nível da API do teste técnico aplicando padrões de maturidade de software, como documentação viva, validação de entrada, rate limit e persistência em arquivo.

---

## Requisitos e Ferramentas

- **Persistência Local (File System):** O `database/users.js` deve ler e salvar no arquivo `data.json` em vez de apenas manter em memória volátil.
- **Zod (Schema Validation):** Validar se o e-mail inserido é válido, se a senha tem pelo menos 4 caracteres etc., respondendo erro `400 Bad Request` limpo.
- **Express Rate Limit:** Proteger a rota `POST /auth/login` contra força bruta.
- **Swagger UI:** Criar o endpoint `/api-docs` para navegação interativa na API usando `swagger-jsdoc` e `swagger-ui-express`.

---

## Passos

- [ ] Instalar pacotes: `express-rate-limit`, `zod`, `swagger-ui-express`, `swagger-jsdoc`
- [ ] Refatorar `users.js` para iterar via módulo `fs` salvando em `.data.json`
- [ ] Criar arquivo `src/docs/swagger.js` com definições de OpenAPI
- [ ] Atualizar `index.js` incluindo o Swagger e o Rate Limiter no `/auth`
- [ ] Atualizar `UserController` e `AuthController` para passar os requests pelos schemas do Zod
- [ ] Atualizar o `test-sps-server/README.md` com menção ao Swagger Docs disponíveis

---

## Critério de Conclusão

API persistindo dados, imune à força bruta, respostas 400 fortemente avaliadas e com `/api-docs` funcionando belissimamente.
