const { hashPassword } = require('../utils/password');
const userService = require('../services/user.service');

async function index(req, res) {
  try {
    const users = await userService.listUsers();
    return res.json(users);
  } catch (error) {
    return res.status(500).json({
      message: 'No se pudieron listar los usuarios',
    });
  }
}

async function store(req, res) {
  try {
    const { name, username, email, password, role, is_active = true } = req.body;

    if (!name || !username || !password || !role) {
      return res.status(422).json({
        message: 'name, username, password y role son obligatorios',
      });
    }

    if (!['admin', 'editor'].includes(role)) {
      return res.status(422).json({
        message: 'role debe ser admin o editor',
      });
    }

    const existingUser = await userService.findByUsername(username);

    if (existingUser) {
      return res.status(409).json({
        message: 'El nombre de usuario ya existe',
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await userService.createUser({
      name,
      username,
      email,
      password: hashedPassword,
      role,
      is_active,
    });

    return res.status(201).json({
      message: 'Usuario creado correctamente',
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'No se pudo crear el usuario',
    });
  }
}

module.exports = {
  index,
  store,
};