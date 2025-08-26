import { User } from '../models/user.models';

//Simulamos una base de datos en memoria
let users: User[] = [
  {id: 1, name: "Mara", email: 'mara@mail.com'},
  {id: 2, name: "Jimmy", email: 'jimmy@mail.com'},
];

//Contador para asignar ID a los nuevos usuarios
let nextId = 3;

//Retorna todos los usuarios almacenados en el array users
export const getAllUsers = (): User[] => {
  return users;
};

//Función para buscar a un usuario por su ID
export const getUsersById = (id: number): User | undefined => {
  //find -> recorre el array uno por uno hasta encontrar el primer elemento que cumpla la condición
  return users.find(user => user.id === id);
}

//Función para crear un nuevo usuario
export const createUser = (name: string, email: string): User => {
  //Creamos un nuevo usuario
  const newUser: User = {
    id: nextId++,
    name,
    email,
  };
  users.push(newUser); //agregamos el nuevo usuario al array users
  return newUser;
};

//Función para modificar un usuario existente
export const updateUser = (id: number, name: string, email: string): User | null => {
  const userIndex = users.findIndex(user => user.id === id); //Usamos el id para buscar el usuario.
  if(userIndex === -1) {
    return null; //Usuario no encontrado
  }
  users[userIndex] = {id, name, email}; // Reemplaza el usuario con los nuevos datos
  return users[userIndex];
};

//Función para eliminar un usuario por su ID
export const deleteUsers = (id: number): boolean => {
  const initialLength = users.length;
  //filter(): crea un nuevo array excluyendo al usuario con el ID indicado
  users = users.filter(user => user.id !== id);
  return users.length < initialLength //Retorna true si se elimi
}

