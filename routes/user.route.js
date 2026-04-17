import express from 'express';
import { User } from '../models/user.model.js';
import { getUsers, getUser, createUser, updateUser, deleteUser } from '../controllers/user.controller.js'

const UserRoute = express.Router();

UserRoute.get('/', getUsers)
UserRoute.get('/:id', getUser)

UserRoute.post('/', createUser)

UserRoute.put('/:id', updateUser)

UserRoute.delete('/:id', deleteUser)

export default UserRoute;