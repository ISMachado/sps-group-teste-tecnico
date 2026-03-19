const { Router } = require("express");
const authMiddleware = require("./middlewares/auth");
const AuthController = require("./controllers/AuthController");
const UserController = require("./controllers/UserController");

const routes = Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Realiza o login na API e devolve o JWT.
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@spsgroup.com.br
 *               password:
 *                 type: string
 *                 example: 1234
 *     responses:
 *       200:
 *         description: Retorna o token encodado e os dados em state.
 *       400:
 *         description: Validação do Payload falhou (Zod).
 *       401:
 *         description: Credenciais inválidas.
 */
routes.post("/auth/login", AuthController.login);

// ======= ROTAS PROTEGIDAS =======
routes.use(authMiddleware);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Retorna a lista de usuários da aplicação sem senhas.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sucesso.
 */
routes.get("/users", UserController.list);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Cria um novo usuário checando duplicação de emails.
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               type:
 *                 type: string
 *                 example: user
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuário Criado.
 *       400:
 *         description: Validação Zod Falhou.
 *       409:
 *         description: E-mail em uso.
 */
routes.post("/users", UserController.create);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Atualiza dados do usuário por ID (senha é opcional).
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Atualizado com sucesso.
 */
routes.put("/users/:id", UserController.update);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Exclui temporariamente ou definitivamente o usuário.
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Excluído.
 */
routes.delete("/users/:id", UserController.remove);

module.exports = routes;
