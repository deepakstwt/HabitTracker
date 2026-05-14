import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized — no token provided',
    });
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized — invalid or expired token',
    });
  }

  const user = await User.findById(decoded.userId);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized — user no longer exists',
    });
  }

  req.user = user;
  next();
});

export { protect };
