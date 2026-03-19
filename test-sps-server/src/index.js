require("dotenv").config();

const express = require("express");
const routes = require("./routes");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const setupSwagger = require("./docs/swagger");

const app = express();

// Proteger a API inteira limitando requests para evitar Spams e DDoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 200, // limite de 200 requisições por IP a cada 15m
  message: { error: "Muitas requisições originadas deste IP, por favor aguarde uns instantes." },
});

// Middlewares globais
app.use(cors());
app.use(express.json());
app.use(limiter);

// Injetar página do Swagger UI
setupSwagger(app);

// Rotas da regra de negócios
app.use(routes);

const porta = process.env.PORT || 3001;

app.listen(porta, () => {
  console.log(`Server is running on http://localhost:${porta}`);
  console.log(`📑 API Docs [Swagger]: http://localhost:${porta}/api-docs`);
});
