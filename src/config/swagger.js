import swaggerJsdoc from "swagger-jsdoc";
import authDocs from "../docs/auth.docs.js";
import userDocs from "../docs/user.docs.js";
import bikeDocs from "../docs/bike.docs.js";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Bike Rental Platform API",
      version: "1.0.0",
      description: "API documentation for the Bike Rental Platform",
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server",
      },
    ],

    tags: [{ name: "Authentication" }, { name: "Users" }, { name: "Bikes" }],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },

    paths: {
      ...authDocs,
      ...userDocs,
      ...bikeDocs,
    },
  },

  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
