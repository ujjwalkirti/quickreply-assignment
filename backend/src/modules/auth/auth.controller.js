const ApiError = require('../../utils/ApiError');
const authService = require('./auth.service');
const { signupSchema, loginSchema } = require('./auth.validation');

function parse(schema, body) {
  const result = schema.safeParse(body);
  if (!result.success) {
    throw new ApiError(400, 'Validation failed', result.error.flatten());
  }
  return result.data;
}

async function signup(req, res) {
  const data = parse(signupSchema, req.body);
  const result = await authService.signup(data);
  res.status(201).json({ success: true, data: result });
}

async function login(req, res) {
  const data = parse(loginSchema, req.body);
  const result = await authService.login(data);
  res.json({ success: true, data: result });
}

async function me(req, res) {
  const user = await authService.getById(req.userId);
  res.json({ success: true, data: user });
}

module.exports = { signup, login, me };
