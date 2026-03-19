const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SPS Group API",
      version: "1.0.0",
      description: "API robusta de Gerenciamento e Autenticação - Teste SPS Group",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3001}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes.js"], // Ler os blocos de comentários YAML nas rotas
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
  // Configuro a URL para /api-docs para ler o JS construído acima
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;
