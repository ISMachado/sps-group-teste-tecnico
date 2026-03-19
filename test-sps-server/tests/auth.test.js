const express = require('express');
const request = require('supertest');
const routes = require('../src/routes');

// Setup temporário da API para rodar os testes sem precisar levantar a Porta do node Server.
const app = express();
app.use(express.json());
app.use(routes);

describe('Suite de Testes da API de Autenticação e Usuários', () => {

  it('[Segurança] GET /users não deve listar usuários sem o JWT bearer token (Espera 401)', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toEqual(401);
    expect(res.body.error).toBeDefined();
  });

  it('[Validação Zod] POST /auth/login deve barrar payloads inválidos (Espera 400)', async () => {
    const res = await request(app)
        .post('/auth/login')
        .send({ email: "test_failure_zod", password: "1" }); 
    
    expect(res.statusCode).toEqual(400);
  });

});
