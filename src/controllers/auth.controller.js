import { asyncHandler } from '../utils/asyncHandler.js';
import { findUserByEmail, createUser } from '../services/auth.service.js';

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({
      success: false,
      message: 'Email is already registered',
    });
  }

  const user = await createUser({ name, email, password });
  const token = user.generateAccessToken();

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: {
      user: { _id: user._id, name: user.name, email: user.email },
      token,
    },
  });
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  const token = user.generateAccessToken();

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      user: { _id: user._id, name: user.name, email: user.email },
      token,
    },
  });
});

export { registerUser, loginUser };
