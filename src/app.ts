import express, {Application, Request, Response} from 'express';
import infoHealth from './infoHealth.json'
import userRouter from './routes/user.routes';
import { errorHandler } from './middlewares/errorHandler';

//Creamos una instancia de la aplicación Express
const app: Application = express();

// Middleware que permite a Express entender datos en formato JSON enviados en el cuerpo de las peticiones
app.use(express.json());

// Ruta de prueba para verificar que el servidor está funcionando correctamente
app.get('/health', (req: Request, res: Response) =>{
  // Devuelve el contenido del archivo infoHealth.json con código 200 (OK)
  res.status(200).json(infoHealth);
});

// Asociamos las rutas de usuarios al prefijo /api/users
app.use('/api/users', userRouter)

//Middleware de manejo de errores:
app.use(errorHandler);

// Exportamos la instancia de la aplicación para usarla en el archivo principal
export default app;