import { envs } from './config/envs';

//* Presentation
import { AppRoutes } from './presentation/app.routes';
import { Server } from './presentation/server';


//* IIFFE
(async () => {
  main();
})();

//* Main Function
function main(): void {
  const server = new Server({
    port: envs.port,
    path_file: envs.path_file,
    router: AppRoutes.routes
  })
  server.start();
}