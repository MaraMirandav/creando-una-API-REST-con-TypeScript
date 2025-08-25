import express, {Application, Request, Response} from 'express';

//Creamos una instancia de la aplicación Express
const app: Application = express();

//Middleware para parsear JSON en el cuerpo de las peticiones (paso intermedio)
app.use(express.json());

//Ruta de ejemplo para probar que todo funciona
app.get('/health', (req: Request, res: Response) =>{
  res.status(200).json({status: 'UP'});
});

export default app;