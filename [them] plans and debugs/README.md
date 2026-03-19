# [them] plans and debugs – SPS Group Teste Técnico

Organização das tasks do teste técnico para a vaga de Desenvolvedor(a) na SPS Group.

---

## Estrutura de Pastas

```
[them] plans and debugs/
├── planning/       → Tasks ainda não iniciadas (backlog)
├── progress/       → Tasks em andamento no momento
└── concluded/      → Tasks finalizadas e entregues
```

---

## Visão Geral das Tasks

| # | Task | Área | Prioridade | Status |
|---|------|------|------------|--------|
| 01 | Setup dos Repositórios | Setup | Alta | planning |
| 02 | Back-End: Rota de Autenticação JWT | Back-End | Alta | planning |
| 03 | Back-End: Middleware de Autenticação | Back-End | Alta | planning |
| 04 | Back-End: CRUD de Usuários | Back-End | Alta | planning |
| 05 | Front-End: Página de Login | Front-End | Alta | planning |
| 06 | Front-End: Rotas Protegidas | Front-End | Alta | planning |
| 07 | Front-End: Listagem de Usuários | Front-End | Alta | planning |
| 08 | Front-End: Cadastro e Edição de Usuário | Front-End | Alta | concluded |
| 09 | Front-End: Excluir Usuário | Front-End | Média | concluded |
| 10 | Entrega: README e Repositório Público | Entrega | Alta | concluded |
| 11 | Back-End Enhancements (Segurança e Swagger) | Back-End | Alta | planning |
| 12 | Front-End Enhancements (UX, Toasts, Filtro) | Front-End | Alta | planning |
| 13 | Testes Unitários de Integração | QA | Média | planning |

---

## Repositórios Base

- **Front-End (React.js):** https://github.com/SPS-Group/test-sps-react
- **Back-End (Node.js):** https://github.com/SPS-Group/test-sps-server

## Credenciais Admin (pré-configuradas)

```json
{
  "name": "admin",
  "email": "admin@spsgroup.com.br",
  "type": "admin",
  "password": "1234"
}
```

---

## Ordem Sugerida de Execução

```
Task 01 → Task 02 → Task 03 → Task 04   (Back-End primeiro)
                ↓
Task 05 → Task 06 → Task 07 → Task 08 → Task 09  (Front-End)
                ↓
                Task 10 (Entrega)
```
