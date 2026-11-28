const { z } = require('zod');

const createProductSchema = z.object({
  name: z.string().min(2),
  price: z.number().positive(),
  stock: z.number().int().min(0),
});

module.exports = { createProductSchema };
