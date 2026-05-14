import User from '../models/user.model.js';

const findUserByEmail = (email) => User.findOne({ email }).select('+password');

const createUser = (data) => User.create(data);

export { findUserByEmail, createUser };
