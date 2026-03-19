const fs = require("fs");
const path = require("path");

const dataFile = path.resolve(__dirname, "data.json");

function readData() {
  if (!fs.existsSync(dataFile)) {
    // Se não existir, criamos o DB default com o admin e persistimos.
    const admin = [
      { id: 1, name: "admin", email: "admin@spsgroup.com.br", type: "admin", password: "1234" },
    ];
    fs.writeFileSync(dataFile, JSON.stringify(admin, null, 2));
    return admin;
  }
  const raw = fs.readFileSync(dataFile, "utf-8");
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function getAll() {
  const users = readData();
  return users.map(({ password, ...user }) => user);
}

function getById(id) {
  const users = readData();
  return users.find((u) => u.id === Number(id)) || null;
}

function getByEmail(email) {
  const users = readData();
  return users.find((u) => u.email === email) || null;
}

function create({ name, email, type, password }) {
  const users = readData();
  const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: nextId, name, email, type, password };
  users.push(newUser);
  writeData(users);

  const { password: _, ...safe } = newUser;
  return safe;
}

function update(id, { name, email, type, password }) {
  const users = readData();
  const idx = users.findIndex((u) => u.id === Number(id));
  if (idx === -1) return null;

  users[idx] = {
    ...users[idx],
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
    ...(type !== undefined && { type }),
    ...(password !== undefined && { password }),
  };

  writeData(users);
  const { password: _, ...safe } = users[idx];
  return safe;
}

function remove(id) {
  const users = readData();
  const idx = users.findIndex((u) => u.id === Number(id));
  if (idx === -1) return false;
  users.splice(idx, 1);
  writeData(users);
  return true;
}

module.exports = { getAll, getById, getByEmail, create, update, remove };
