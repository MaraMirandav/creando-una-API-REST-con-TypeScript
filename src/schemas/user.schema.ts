import { z } from 'zod';

//Esquema para validar la creación de un nuevo usuario
export const createUserSchema = z.object({
  body: z.object({
    //Validamos que name sea un string y que tenga minimo 3 caracteres
    name: z
      .string({ error: 'El nombre es requerido' })
      .min(3, {error: 'El nombre debe tener al menos 3 caracteres' }),

    //Validamos que email tenga formato de correo electrónico
    email: z
      .email({ error:'El formato del email no es válido' })
  }),
});

//Esquema para validar la actualización de un usuario existente
export const updateUserSchema = z.object({
  //Validamos los parámetros(en este caso ID)
  params: z.object({
    //Validamos que id sea una cadena que pueda convertirse en número
    id: z.string().refine(val => !isNaN(parseInt(val,10)), {
      error: 'El ID debe ser un número',
    }),
  }),

  //Validamos el body de la solicitud (req.body)
  body: z.object({
    name: z
      .string({ error: "El nombre debe ser un string" }) //debe ser string
      .min(3, { error: "El nombre debe tener al menos 3 caracteres" }) // min 3 caracteres
      .optional(), //es opcional

      email: z
      .email({ error: 'El formato del email no es válido'}) //debe tener formato de correo electrónico
      .optional() //es opcional
    }).refine(data => data.name !== undefined && data.email !== undefined, {
      error: "Nombre y email son obligatorios"
    })
  })

//partial() -> convierte todos los campos del objeto en opcionales
//refine() -> agrega una validación personalizada:
  // Verifica que ambos campos estén presentes en el body
  // Si falta uno o ambos, lanza el error personalizado

