const User = require('../user/user.model');
const ApiError = require('../../utils/ApiError');
const { hashPassword, verifyPassword } = require('../../utils/password');
const { signToken } = require('../../utils/jwt');

async function signup({ email, password }) {
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'An account with this email already exists');
  const passwordHash = await hashPassword(password);
  const user = await User.create({ email, passwordHash });
  const token = signToken({ sub: user._id.toString() });
  return { token, user: user.toSafeJSON() };
}

async function login({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, 'Invalid email or password');
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) throw new ApiError(401, 'Invalid email or password');
  const token = signToken({ sub: user._id.toString() });
  return { token, user: user.toSafeJSON() };
}

async function getById(id) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user.toSafeJSON();
}

module.exports = { signup, login, getById };
