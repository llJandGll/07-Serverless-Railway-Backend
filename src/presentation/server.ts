//? Node
import path from 'path';
//? Libraries
import express, { Router } from 'express';
import cors from 'cors';

//? Interfaces
import { IServerOptions } from '../domain/interfaces/server.options';

export class Server {
  private app : express.Application = express();
  private readonly port: number;
  private readonly path_file: string;
  private readonly routes: Router;

  constructor(options: IServerOptions) {
    const { port, path_file, router } = options;
    this.port = port;
    this.path_file = path_file || 'public';
    this.routes = router;
  }


  start(): void {
    //* middleware
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(express.json());
    this.app.use(cors());
    
    //* Debug middleware para verificar el body
    // this.app.use((req, res, next) => {
    //   console.log('=== MIDDLEWARE DEBUG ===');
    //   console.log('Method:', req.method);
    //   console.log('URL:', req.url);
    //   console.log('Content-Type:', req.get('Content-Type'));
    //   console.log('Body before parsing:', req.body);
    //   console.log('========================');
    //   next();
    // });

    //* public folder
    this.app.use(express.static(this.path_file));


    //*  routes
    this.app.use( this.routes );

    //*  cualquier ruta no definida (spa)
    this.app.get(/(.*)/, (req, res) => {

      console.log(req.url);

      const indexPath = path.join(__dirname, '../../', this.path_file, 'index.html');
      res.sendFile(indexPath);
    });


    this.app.listen( this.port, () => {
      console.log(`Server is running on port ${this.port}`);
    });
  }
}