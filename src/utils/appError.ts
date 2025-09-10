//Clase de Error personalizada:
// Esta clase extiende la clase nativa Error de JavaScript

export class AppError extends Error {
  // Propiedad pública que almacena el código de estado HTTP (por ejemplo, 404, 500)
  public statusCode: number;

  // Constructor que recibe:
  // - statusCode: el código HTTP asociado al error
  // - message: descripción del error
  // - stack (opcional): información sobre el origen del error (pila de ejecución)
  constructor(statusCode: number, message: string, stack = '') {
    // Llamamos al constructor de la clase Error para establecer el mensaje del error
    super(message);
    this.statusCode = statusCode;

    // La propiedad 'stack' contiene la traza del error: funciones y archivos que se ejecutaron antes del fallo. Ayuda a rastrear el origen del error.

    // Si se proporciona una traza de error personalizado, la usamos
    if(stack) {
      this.stack = stack;
    }else {
      // Si no se proporciona, capturamos automáticamente la traza de error
      // Esto ayuda a saber dónde ocurrió el error en el código
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
