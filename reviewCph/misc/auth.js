"use strict";
const dotenv = require('dotenv');
dotenv.config();

function hashAuth(req, res, next) {
  const username = req.headers['x-admin-username'];
  const hash = req.headers['x-admin-hash'];

  if (!username || !hash) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  if (username !== process.env.ADMIN_USERNAME || hash !== process.env.ADMIN_PASSWORD_HASH) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  req.user = { username };
  next();
}

module.exports = hashAuth;
