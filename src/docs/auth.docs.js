const authDocs = {
  "/api/auth/register": {
    post: {
      summary: "Register a new user",
      tags: ["Authentication"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "email", "password"],
              properties: {
                name: {
                  type: "string",
                  example: "Rahul Sharma",
                },
                email: {
                  type: "string",
                  example: "rahul@example.com",
                },
                password: {
                  type: "string",
                  example: "password123",
                },
                role: {
                  type: "string",
                  enum: ["customer", "owner"],
                  example: "customer",
                },
              },
            },
          },
        },
      },
      responses: {
        201: { description: "User registered successfully" },
        400: { description: "Validation error" },
        409: { description: "Email already exists" },
      },
    },
  },

  "/api/auth/login": {
    post: {
      summary: "Login user",
      tags: ["Authentication"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["email", "password"],
              properties: {
                email: {
                  type: "string",
                  example: "rahul@example.com",
                },
                password: {
                  type: "string",
                  example: "password123",
                },
              },
            },
          },
        },
      },
      responses: {
        200: { description: "Login successful" },
        401: { description: "Invalid credentials" },
      },
    },
  },
};

export default authDocs;
