# Task 02 – Back-End: Rota de Autenticação JWT

**Status:** planning  
**Prioridade:** Alta  
**Área:** Back-End (Node.js)

---

## Objetivo

Criar a rota de autenticação que recebe email e senha, valida contra o banco fake de usuários e retorna um token JWT válido.

---

## Requisitos

- Utilizar o banco fake de usuários já existente no repositório
- O usuário admin pré-configurado deve funcionar:
  ```json
  {
    "name": "admin",
    "email": "admin@spsgroup.com.br",
    "type": "admin",
    "password": "1234"
  }
  ```
- A rota deve gerar e retornar um **token JWT** ao autenticar com sucesso
- Retornar erro apropriado para credenciais inválidas

---

## Passos

- [ ] Entender como o banco fake está estruturado no repositório
- [ ] Instalar `jsonwebtoken` (ou verificar se já está no projeto)
- [ ] Criar rota `POST /auth/login` (ou equivalente conforme padrão do projeto)
- [ ] Implementar validação de email + senha
- [ ] Gerar token JWT com payload mínimo (id, email, type)
- [ ] Definir `JWT_SECRET` nas variáveis de ambiente
- [ ] Testar rota com usuário admin via Insomnia/Postman/curl
- [ ] Testar com credenciais inválidas (deve retornar erro 401)

---

## Critério de Conclusão

Rota de login funcional retornando JWT válido para credenciais corretas e erro para credenciais inválidas.
