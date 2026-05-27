const User = require('./user.model');
const ApiError = require('../../utils/ApiError');

async function createUser(data) {
  const existing = await User.findOne({ email: data.email });
  if (existing) {
    throw new ApiError(409, 'User with this email already exists');
  }
  return User.create(data);
}

async function listUsers() {
  return User.find().sort({ createdAt: -1 });
}

async function getUserById(id) {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

async function updateUser(id, data) {
  const user = await User.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

async function deleteUser(id) {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser,
};
