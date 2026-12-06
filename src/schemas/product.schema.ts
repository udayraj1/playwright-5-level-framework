import { z } from 'zod';

export const ProductSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  price: z.string().startsWith('Rs.'),
  brand: z.string(),
  category: z.object({
    usertype: z.object({ usertype: z.string() }),
    category: z.string(),
  }),
});

export const ProductListSchema = z.object({
  responseCode: z.literal(200),
  products: z.array(ProductSchema).min(1),
});