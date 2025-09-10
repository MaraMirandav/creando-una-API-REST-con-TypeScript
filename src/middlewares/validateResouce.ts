import { Request, Response, NextFunction } from "express";
import { ZodError, ZodObject } from "zod";
// Esto representa cualquier esquema creado con Zod (como createUserSchema / UpdateUserSchema)

// Función validate que recibe un esquema de Zod como argumento
export const validate = (schema: ZodObject) =>
// Función middleware que Express ejecuta cuando llega una petición
  (req: Request, res: Response, next: NextFunction) => {
  try {
    // Usamos el esquema para validar los datos de la petición
    schema.parse({
      body: req.body,       // Validamos el cuerpo (nombre y email)
      query: req.query,     // Validamos los parámetros de consulta
      params: req.params,   // Validamos los parámetros de la URL
    });
    // Si todo está bien, pasamos al siguiente middleware o controlador
    next();
  } catch(e: any) {
    // Si hay un error de validación, respondemos con código 400 (Bad Request) y enviamos los errores
    if (e instanceof ZodError){
      let messages = JSON.parse(e.message)
      return res.status(400).json(messages);
      //messages.map((err:ZodError) => err.message) |-> esto recorre el array "messages" y rescata solo los mensajes (otra solución posible)
    }
  }
};

//schema.parse() -> compara los datos reales con el esquema definido. Si los datos no cumplen con las reglas del esquema, lanza un ZodError.