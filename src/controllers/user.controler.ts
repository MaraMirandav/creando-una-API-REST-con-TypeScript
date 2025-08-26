import e, { Request, Response } from "express";
import * as userService from '../services/user.service';

//Controlador para obtener todos los datos de los usuarios
export const getUsers = (_req: Request, res: Response) => {
  //Llama al servicio que devuelve todos los usuarios almacenados
  const users = userService.getAllUsers();
  //Responde con código 200 (OK) y devuelve la lista de usarios completa en formato un JSON
  res.status(200).json(users);
};

//------------------------------------------------------------------------------------------
//Controlador para obtener los datos de un usuario por su ID
export const getUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id,10); //Extraemos el ID del usuario (base 10)
  //Llama al servicio que devuelve el usuario solicitado
  const user = userService.getUsersById(id);

  //Verificamos si encontró el usuario
  if(user) {
    //Si lo encuentra, responde con código 200 (OK) y sus datos en formato JSON
    res.status(200).json(user);
  }else {
    //Si no lo encuentra, responde con código 404 (NotFound), indicando que el usuario no fue encontrado
    res.status(404).json({message: 'Usuario no encontrado'});
  }
};

//------------------------------------------------------------------------------------------
//Controlador para crear un nuevo usuario
export const createNewUser = (req: Request, res: Response) => {
  //req.body contiene los datos enviados en la solicitud HTTP: Esperamos que inlcuya name y email
  const {name, email} = req.body;

  //Verificamos si ambos datos están
  if(!name || !email) {
    //Si falta alguno, respondemos con código 400 (Bad Request)
    return res.status(400).json({message:'Nombre y email son requeridos' });
  }
  //Creamos el nuevo usuario a través del servicio
  const newUser = userService.createUser(name, email);
  //Respondemos con codigo 201 (Created) y el usuario creado
  res.status(201).json(newUser);
};
//------------------------------------------------------------------------------------------
//Controlador para actualizar los datos de un usuario existente
export const updateExistingUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id,10); //Extraemos el ID del usuario
  //Extraemos los nuevos datos enviados al servicio
  const { name, email } = req.body;

  //Verificamos que ambos datos estén
  if(!name || !email) {
    //Si falta alguno, respondemos con código 400 (Bad Request)
    res.status(400).json({message: 'Nombre y email son requeridos'});
  }

  //Llamamos al servicio para actualizar el usuario con los nuevos datos
  const updatedUser = userService.updateUser(id, name, email);

  //Si el usuario fue encontrado
  if(updatedUser) {
    //Respodemos con codigo 200 (OK) y usuario actualizado
    res.status(200).json(updatedUser);
  }else {
    //Si no lo encuentra, respondemos con código 404 (Not Found)
    res.status(404).json({message: 'Usuario no encontrado'});
  }
};

//------------------------------------------------------------------------------------------
//Controlador para eliminar un usuario existente a partir de su ID
export const deleteExistingUser = (req: Request, res: Response) => {
  const id = parseInt(req.params.id,10); //Extraemos el ID del usuario
  //Llamamos al servicio para eliminar el usuario
  const success = userService.deleteUsers(id);

  //Verificamos si se eliminó
  if(success) {
    //Si se eliminó correctamente, respondemos como codigo 204(No Content)
    //send(): sin argumentos simplemente cierra la respuesta sin enviar ningún cuerpo
    res.status(204).send();
  }else {
    //Si no lo encuentra, respondemos con error 404 (Not Found)
    res.status(404).json({message: 'Usuario no encontrado'})
  }
};