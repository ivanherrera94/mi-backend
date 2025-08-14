// userService.js - Lógica de negocio (equivalente a @Service en Spring Boot)
import User from '../models/userModel.js';

export const getAllUsers = () => User.findAll();
export const createUser = (data) => User.create(data);
export const getUserById = (id) => User.findByPk(id);
export const updateUser = (id, data) => User.update(data, { where: { id } });
export const deleteUser = (id) => User.destroy({ where: { id } });
