import { Router } from 'express';
import * as userController from '../controllers/user.controler';

//Creamos una instancia de router
const router = Router();

//Con la instancia de router, definimos las rutas (endpoints) y las conectamos con las funciones del controlador

//Obtener todos los usuarios -> GET
router.get('/', userController.getUsers);

//Obtener un usuario a partir de su ID -> GET
router.get('/:id', userController.getUser);

//Crear un nuevo usuario -> POST
router.post('/', userController.createNewUser);

//Actualizar los datos de un usuario existente -> PUT
router.put('/:id', userController.updateExistingUser);

//Eliminar un usuario a partir de su ID -> DELETE
router.delete('/:id', userController.deleteExistingUser);

//Exportamos el router para usarlo en la app principal: default es para exportar una sola cosa principal de este archivo
export default router;