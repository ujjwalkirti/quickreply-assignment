const userService = require('./user.service');

async function create(req, res) {
  const user = await userService.createUser(req.body);
  res.status(201).json({ success: true, data: user });
}

async function list(req, res) {
  const users = await userService.listUsers();
  res.json({ success: true, data: users });
}

async function getOne(req, res) {
  const user = await userService.getUserById(req.params.id);
  res.json({ success: true, data: user });
}

async function update(req, res) {
  const user = await userService.updateUser(req.params.id, req.body);
  res.json({ success: true, data: user });
}

async function remove(req, res) {
  await userService.deleteUser(req.params.id);
  res.status(204).send();
}

module.exports = { create, list, getOne, update, remove };
