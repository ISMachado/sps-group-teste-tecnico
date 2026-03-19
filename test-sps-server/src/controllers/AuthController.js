const jwt = require("jsonwebtoken");
const db = require("../database/users");
const { z } = require("zod");

// Criação do Schema formalizado e profissional para o login (Zod)
const loginSchema = z.object({
  email: z.string().email("Formato de e-mail inválido, tente outro padrão."),
  password: z.string().min(4, "A senha deve ter no mínimo 4 caracteres."),
});

function login(req, res) {
  const validation = loginSchema.safeParse(req.body);
  
  if (!validation.success) {
    return res.status(400).json({ error: validation.error.errors[0].message });
  }

  const { email, password } = validation.data;

  const user = db.getByEmail(email);

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Credenciais inválidas." });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name, type: user.type },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );

  return res.status(200).json({
    token,
    user: { id: user.id, name: user.name, email: user.email, type: user.type },
  });
}

module.exports = { login };
