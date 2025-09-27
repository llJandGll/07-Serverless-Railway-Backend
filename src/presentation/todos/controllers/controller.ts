import type { Request, Response } from "express";
import { prisma } from "../../../data/postgres";
import { CreateTodoDto, UpdateTodoDto } from "../../../domain/dtos";




export class TodosController {

  //* Inyectar el repositorio
  constructor() {
    
  }

  public getTodos = async (req : Request, res : Response) => {
    try{

      const allTodos = await prisma.todo.findMany();

      return res.json(allTodos);

    }
    catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public getTodoById = async (req : Request, res : Response) => {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: 'Id is required' });
      if (isNaN(parseInt(id))) return res.status(400).json({ message: 'Id must be a number' });

      const todo = await prisma.todo.findUnique({
        where: {
          id: parseInt(id)
        }
      });
      if (!todo) return res.status(404).json({ message: `Todo ${ id } not found` });
      return res.json(todo);


    } catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
  }


  public createTodo = async (req : Request, res : Response) => {



    try {
      const [ error, todoDto ] = CreateTodoDto.create( req.body );
      if ( error ) return res.status(400).json({ message: error });
      if (!todoDto) return res.status(400).json({ message: 'Todo is required' });

      const todo = await prisma.todo.create({
        data: {
          title: todoDto.title,
          text: todoDto.text,
          completedAt: todoDto.completedAt
        }
      });

      console.log("todo created", todo);
      return res.json(todo);
    }
    catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public updateTodo = async (req : Request, res : Response) => {

    
    try {
      const id = parseInt(req.params.id || "0");
      const [ error, updateTodoDto ] = UpdateTodoDto.create( { id, ...req.body } );

      if ( error ) return res.status(400).json({ message: error });

      const todoBeforeUpdate = await prisma.todo.findUnique({
        where: { id },
      });

      if (!todoBeforeUpdate) return res.status(404).json({ message: `Todo ${ id } not found` });

      const todo = await prisma.todo.update({
        where: { id },
        data: updateTodoDto!.values
      });

      return res.json(todo);
    }
    catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
      
  }

  public deleteTodo = async (req : Request, res : Response) => {
    const { id } = req.params

    if (!id) return res.status(400).json({ message: 'Id is required' });
    if (isNaN(parseInt(id))) return res.status(400).json({ message: 'Id must be a number' });

    const todoBeforeDelete = await prisma.todo.findUnique({
      where: {
        id: parseInt(id)
      }
    });

    const todoToDelete = await prisma.todo.delete({
      where: {
        id: parseInt(id)
      }
    });
    console.log("todoToDelete", todoToDelete);
    if (!todoToDelete) return res.status(404).json({ message: `Todo ${ id } not found` });
    return res.status(200).json({ todoBeforeDelete, message: `Todo ${ id } deleted`, todoToDelete });
  }

}