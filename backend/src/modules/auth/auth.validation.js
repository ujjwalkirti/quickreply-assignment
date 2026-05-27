const { z } = require('zod');

const credentialsSchema = z.object({
  email: z
    .string()
    .email('Invalid email')
    .max(254)
    .transform((s) => s.toLowerCase().trim()),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
});

module.exports = {
  signupSchema: credentialsSchema,
  loginSchema: credentialsSchema,
};
