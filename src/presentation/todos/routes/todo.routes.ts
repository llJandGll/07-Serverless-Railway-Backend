import { Router } from "express";
import { TodosController } from "../controllers/controller";



export class TodoRoutes {

  constructor() {
  }



  static get routes(): Router {
    const router = Router();
    const todosController = new TodosController();  

    router.get('/get-todos', todosController.getTodos);
    router.get('/get-todo-by-id/:id', todosController.getTodoById);
    router.post('/create-todo', todosController.createTodo);
    router.put('/update-todo/:id', todosController.updateTodo);
    router.delete('/delete-todo/:id', todosController.deleteTodo);

    return router;
  }
}