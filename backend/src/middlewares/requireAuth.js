const ApiError = require('../utils/ApiError');
const { verifyToken } = require('../utils/jwt');

function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');
    if (scheme !== 'Bearer' || !token) {
      throw new ApiError(401, 'Missing or malformed Authorization header');
    }
    const payload = verifyToken(token);
    if (!payload.sub) throw new ApiError(401, 'Invalid token payload');
    req.userId = payload.sub;
    next();
  } catch (err) {
    if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
      next(new ApiError(401, 'Invalid or expired token'));
    } else {
      next(err);
    }
  }
}

module.exports = requireAuth;
