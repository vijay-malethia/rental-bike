const userDocs = {
  "/api/users/profile": {
    get: {
      summary: "Get logged-in user profile",
      tags: ["Users"],
      security: [{ bearerAuth: [] }],
      responses: {
        200: { description: "Profile fetched successfully" },
        401: { description: "Unauthorized" },
      },
    },
  },
};

export default userDocs;
