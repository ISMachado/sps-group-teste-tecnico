const db = require("../database/users");
const { z } = require("zod");

const createUserSchema = z.object({
  name: z.string().min(2, "Nome deve ter no mínimo 2 caracteres."),
  email: z.string().email("Formato de e-mail inválido."),
  type: z.enum(["admin", "user"], { errorMap: () => ({ message: "O tipo de usuário deve ser 'admin' ou 'user'." }) }),
  password: z.string().min(4, "A senha deve ter no mínimo 4 caracteres."),
});

/**
 * GET /users
 * Retorna todos os usuários (sem senha).
 */
function list(req, res) {
  const users = db.getAll();
  return res.status(200).json(users);
}

/**
 * POST /users
 * Cadastra um novo usuário.
 * Bloqueia e-mails duplicados e valida via Zod.
 */
function create(req, res) {
  const validation = createUserSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({ error: validation.error.errors[0].message });
  }

  const { name, email, type, password } = validation.data;

  const existing = db.getByEmail(email);
  if (existing) {
    return res
      .status(409)
      .json({ error: "Já existe um usuário com este e-mail." });
  }

  const user = db.create({ name, email, type, password });
  return res.status(201).json(user);
}

/**
 * PUT /users/:id
 * Atualiza os dados de um usuário existente.
 */
function update(req, res) {
  const { id } = req.params;
  const { name, email, type, password } = req.body;

  const existing = db.getById(id);
  if (!existing) {
    return res.status(404).json({ error: "Usuário não encontrado." });
  }

  // Se o e-mail está sendo alterado, verificar duplicidade
  if (email && email !== existing.email) {
    const emailInUse = db.getByEmail(email);
    if (emailInUse) {
      return res
        .status(409)
        .json({ error: "Já existe um usuário com este e-mail." });
    }
  }

  const updated = db.update(id, { name, email, type, password });
  return res.status(200).json(updated);
}

/**
 * DELETE /users/:id
 * Remove um usuário pelo ID.
 */
function remove(req, res) {
  const { id } = req.params;

  const existing = db.getById(id);
  if (!existing) {
    return res.status(404).json({ error: "Usuário não encontrado." });
  }

  db.remove(id);
  return res.status(200).json({ message: "Usuário removido com sucesso." });
}

module.exports = { list, create, update, remove };
