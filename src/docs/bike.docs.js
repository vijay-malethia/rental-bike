const bikeDocs = {
  "/api/bikes": {
    post: {
      tags: ["Bikes"],
      summary: "Create a new bike",
      description:
        "Allows an authenticated owner to create a bike listing with up to 5 images.",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              required: [
                "name",
                "brand",
                "model",
                "category",
                "pricePerDay",
                "location",
                "images",
              ],
              properties: {
                name: {
                  type: "string",
                  example: "Royal Enfield Classic 350",
                },
                brand: {
                  type: "string",
                  example: "Royal Enfield",
                },
                model: {
                  type: "string",
                  example: "Classic 350",
                },
                category: {
                  type: "string",
                  enum: ["scooter", "motorcycle", "electric"],
                  example: "motorcycle",
                },
                description: {
                  type: "string",
                  example: "Well-maintained bike for rental",
                },
                pricePerHour: {
                  type: "number",
                  example: 100,
                },
                pricePerDay: {
                  type: "number",
                  example: 800,
                },
                location: {
                  type: "string",
                  description: "JSON string containing city, state and country",
                  example:
                    '{"city":"Sangrur","state":"Punjab","country":"India"}',
                },
                images: {
                  type: "array",
                  description:
                    "Upload up to 5 JPEG, PNG or WEBP images (5 MB each).",
                  items: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "Bike created successfully",
        },
        400: {
          description: "Validation error or invalid image upload",
        },
        401: {
          description: "Unauthorized",
        },
        403: {
          description: "Only owners can create bikes",
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/api/bikes": {
    get: {
      tags: ["Bikes"],
      summary: "Get all bikes",
      description:
        "Retrieve all active bikes with optional search, category, city filters and pagination.",
      parameters: [
        {
          in: "query",
          name: "search",
          schema: { type: "string" },
          description: "Search bikes by name, brand or model.",
          example: "Royal Enfield",
        },
        {
          in: "query",
          name: "category",
          schema: {
            type: "string",
            enum: ["scooter", "motorcycle", "electric"],
          },
          description: "Filter bikes by category.",
          example: "motorcycle",
        },
        {
          in: "query",
          name: "city",
          schema: { type: "string" },
          description: "Filter bikes by city.",
          example: "Sangrur",
        },
        {
          in: "query",
          name: "page",
          schema: {
            type: "integer",
            minimum: 1,
            default: 1,
          },
          description: "Page number.",
        },
        {
          in: "query",
          name: "limit",
          schema: {
            type: "integer",
            minimum: 1,
            maximum: 50,
            default: 10,
          },
          description: "Number of bikes per page.",
        },
      ],
      responses: {
        200: {
          description: "Bikes fetched successfully",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  success: {
                    type: "boolean",
                    example: true,
                  },
                  message: {
                    type: "string",
                    example: "Bikes fetched successfully",
                  },
                  data: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        _id: { type: "string" },
                        name: { type: "string" },
                        brand: { type: "string" },
                        model: { type: "string" },
                        category: { type: "string" },
                        pricePerDay: { type: "number" },
                        location: {
                          type: "object",
                          properties: {
                            city: { type: "string" },
                            state: { type: "string" },
                            country: { type: "string" },
                          },
                        },
                        images: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              url: { type: "string" },
                              publicId: { type: "string" },
                            },
                          },
                        },
                        owner: {
                          type: "object",
                          properties: {
                            _id: { type: "string" },
                            name: { type: "string" },
                          },
                        },
                      },
                    },
                  },
                  pagination: {
                    type: "object",
                    properties: {
                      totalBikes: { type: "integer" },
                      currentPage: { type: "integer" },
                      totalPages: { type: "integer" },
                      pageSize: { type: "integer" },
                    },
                  },
                },
              },
            },
          },
        },
        500: {
          description: "Internal server error",
        },
      },
    },
  },

  "/api/bikes/{id}": {
    get: {
      summary: "Get bike details",
      tags: ["Bikes"],
      parameters: [
        {
          in: "path",
          name: "id",
          required: true,
          schema: { type: "string" },
        },
      ],
      responses: {
        200: { description: "Bike details fetched successfully" },
        400: { description: "Invalid bike ID" },
        404: { description: "Bike not found" },
      },
    },

    patch: {
      tags: ["Bikes"],
      summary: "Update bike details",
      description:
        "Allows an authenticated owner to update bike details and optionally replace existing images. If no images are uploaded, existing images remain unchanged.",
      security: [{ bearerAuth: [] }],

      parameters: [
        {
          in: "path",
          name: "id",
          required: true,
          schema: {
            type: "string",
          },
          description: "Bike ID",
        },
      ],

      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: {
              type: "object",
              properties: {
                name: {
                  type: "string",
                  example: "Royal Enfield Classic 350",
                },
                brand: {
                  type: "string",
                  example: "Royal Enfield",
                },
                model: {
                  type: "string",
                  example: "Classic 350",
                },
                category: {
                  type: "string",
                  enum: ["scooter", "motorcycle", "electric"],
                  example: "motorcycle",
                },
                description: {
                  type: "string",
                  example: "Updated bike description",
                },
                pricePerHour: {
                  type: "number",
                  example: 100,
                },
                pricePerDay: {
                  type: "number",
                  example: 900,
                },
                location: {
                  type: "string",
                  description: "JSON string containing city, state and country",
                  example:
                    '{"city":"Sangrur","state":"Punjab","country":"India"}',
                },
                images: {
                  type: "array",
                  description:
                    "Optional. Upload up to 5 JPEG, PNG or WEBP images (5 MB each). Uploading new images replaces existing images.",
                  items: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
      },

      responses: {
        200: {
          description: "Bike updated successfully",
        },
        400: {
          description: "Invalid bike ID or validation error",
        },
        401: {
          description: "Unauthorized",
        },
        403: {
          description: "Only owners can update bikes",
        },
        404: {
          description: "Bike not found or owner mismatch",
        },
        500: {
          description: "Internal server error",
        },
      },
    },

    delete: {
      summary: "Deactivate a bike",
      tags: ["Bikes"],
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          in: "path",
          name: "id",
          required: true,
          schema: { type: "string" },
        },
      ],
      responses: {
        200: { description: "Bike deactivated successfully" },
        401: { description: "Unauthorized" },
        404: { description: "Bike not found or not owned by you" },
      },
    },
  },

  "/api/bikes/my-bikes": {
    get: {
      summary: "Get bikes belonging to logged-in owner",
      tags: ["Bikes"],
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          in: "query",
          name: "page",
          schema: { type: "integer", default: 1 },
        },
        {
          in: "query",
          name: "limit",
          schema: { type: "integer", default: 10 },
        },
        {
          in: "query",
          name: "isActive",
          schema: { type: "boolean" },
          description: "Filter bikes by active status",
        },
      ],
      responses: {
        200: { description: "Owner bikes fetched successfully" },
        401: { description: "Unauthorized" },
        403: { description: "Owner access required" },
      },
    },
  },
};

export default bikeDocs;
