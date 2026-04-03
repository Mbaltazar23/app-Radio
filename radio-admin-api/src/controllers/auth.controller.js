const { comparePassword } = require('../utils/password');
const { signToken } = require('../utils/jwt');
const { findByUsername } = require('../services/user.service');

async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(422).json({
        message: 'Usuario y contraseña son obligatorios',
      });
    }

    const user = await findByUsername(username);

    if (!user || !user.is_active) {
      return res.status(401).json({
        message: 'Las credenciales son incorrectas',
      });
    }

    const isValidPassword = await comparePassword(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({
        message: 'Las credenciales son incorrectas',
      });
    }

    const token = signToken({
      id: user.id,
      username: user.username,
      role: user.role,
    });

    return res.json({
      message: 'Login correcto',
      token,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        role: user.role,
        is_active: !!user.is_active,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error interno del servidor',
    });
  }
}

async function me(req, res) {
  return res.json(req.user);
}

async function logout(req, res) {
  return res.json({
    message: 'Sesión cerrada correctamente',
  });
}

module.exports = {
  login,
  me,
  logout,
};