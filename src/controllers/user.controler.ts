import e, { Request, Response, NextFunction } from "express";
import * as userService from '../services/user.service';
import { AppError } from '../utils/appError';

//Controlador para obtener todos los datos de los usuarios
export const getUsers = (_req: Request, res: Response, next: NextFunction) => {
  try {
    //Llama al servicio que devuelve todos los usuarios almacenados
    const users = userService.getAllUsers();
    if(!users || users.length == 0) {
      throw new AppError(404, 'Usuarios no encontrados');
    }
  //Responde con código 200 (OK) y devuelve la lista de usarios completa en formato un JSON
  res.status(200).json(users);
  } catch (error) {
    // Pasa el error al siguiente middleware (el errorHandler)
    next(error);
  }
};

//------------------------------------------------------------------------------------------
//Controlador para obtener los datos de un usuario por su ID
export const getUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id,10); //Extraemos el ID del usuario (base 10)
    if(isNaN(id)) {
      throw new AppError(400, 'El ID debe ser un número');
    }
    //Llama al servicio que devuelve el usuario solicitado
    const user = userService.getUsersById(id);

    //Si no encontró al usuario, lanza un error que será capturado por el errorHandler
    if(!user) {
      //Si no lo encuentra, responde con código 404 (NotFound), indicando que el usuario no fue encontrado
      throw new AppError(404, 'Usuario no encontrado')
    }
     //Si lo encuentra, responde con código 200 (OK) y sus datos en formato JSON
    res.status(200).json(user);
  } catch (error) {
    //Pasa el error al siguiente middleware (el errorHandler)
    next(error);
  }
};

//------------------------------------------------------------------------------------------
//Controlador para crear un nuevo usuario
export const createNewUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    //req.body contiene los datos enviados en la solicitud HTTP: Esperamos que inlcuya name y email
    const {name, email} = req.body;

    //Verificamos si ambos datos están
    if(!name || !email) {
      //Si falta alguno, respondemos con código 400 (Bad Request)
      throw new AppError(400, 'Nombre y email son requeridos')
    }
    //Creamos el nuevo usuario a través del servicio
    const newUser = userService.createUser(name, email);

    //Validamos que el usuario haya sido creado correctamente
    if(!newUser) {
      throw new AppError(500, 'No se pudo crear el usuario');
    }

    //Respondemos con codigo 201 (Created) y el usuario creado
    res.status(201).json(newUser);
  } catch (error) {
    // Pasa el error al siguiente middleware (el errorHandler)
    next(error);
  }
};

//------------------------------------------------------------------------------------------
//Controlador para actualizar los datos de un usuario existente
export const updateExistingUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id,10); //Extraemos el ID del usuario
    const { name, email } = req.body; //Extraemos los nuevos datos enviados al servicio

    //Verificamos los datos
    if(isNaN(id)) { //Si el ID no es un número, lanzamos el error codigo 400 (Bad Request)
      throw new AppError(400, 'El ID debe ser un número');
    }

    //Si falta alguno, respondemos con código 400 (Bad Request)
    // if(!name || !email) {
    //   throw new AppError(400, 'Nombre y email son requeridos');
    // }

    //Llamamos al servicio para actualizar el usuario con los nuevos datos
    const updatedUser = userService.updateUser(id, name, email);

    //Si el usuario no fue encontrado
    if(!updatedUser) {
      //Si no lo encuentra, respondemos con código 404 (Not Found)
      throw new AppError(404,'Usuario no encontrado');
    }

    //Respodemos con codigo 200 (OK) y usuario actualizado
    res.status(200).json(updatedUser);

  } catch(error) {
    // Pasa el error al siguiente middleware (el errorHandler)
    next(error);
  }
};

//------------------------------------------------------------------------------------------
//Controlador para eliminar un usuario existente a partir de su ID
export const deleteExistingUser = (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id,10); //Extraemos el ID del usuario

    //Si el ID no es un número, lanzamos el error codigo 400 (Bad Request)
    if(isNaN(id)) {
      throw new AppError(400, 'El ID debe ser un número');
    }

    //Llamamos al servicio para eliminar el usuario
    const success = userService.deleteUsers(id);

    //Verificamos si se eliminó
    if(!success) {
      //Si no lo encuentra, respondemos con error 404 (Not Found)
      throw new AppError(404, 'Usuario no encontrado');
    }
    //Si se eliminó correctamente, respondemos como codigo 204(No Content)
    //send(): sin argumentos simplemente cierra la respuesta sin enviar ningún cuerpo
    res.status(204).send();

    } catch(error) {
    // Pasa el error al siguiente middleware (el errorHandler)
    next(error);
  }
};