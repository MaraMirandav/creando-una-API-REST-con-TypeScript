import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError";

// Middleware de manejo de errores personalizado para Express
export const errorHandler = (
  err: Error,           // El error que se ha lanzado
  req: Request,         // La solicitud HTTP que causó el error
  res: Response,        // La respuesta HTTP que se enviará al cliente
  next: NextFunction    // Función para pasar al siguiente middleware (no se usa aquí)
) => {
  console.error(err); // Mostramos el error en la consola para debbugging

  // Verificamos si el error es una instancia de AppError (error personalizado)
  if(err instanceof AppError) {
    // Si es AppError, respondemos con el código de estado definido y el mensaje del error
    return res.status(err.statusCode).json({
      status: 'error', // Indicamos que es una respuesta de error
      message: err.message, // Mostramos el mensaje personalizado del error
    });
  }

  // Para errores no controlados:
  // Respondemos con un código 500 (Internal Server Error) y un mensaje genérico
  return res.status(500).json({
    status: 'error',
    message: 'Internal Server Error',
  })
};
