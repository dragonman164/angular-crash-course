import { Component } from '@angular/core';
import { Todo } from '../../Todos';
import { CommonModule } from '@angular/common';
import { TodoItem } from '../todo-item/todo-item';
import { AddTodo } from "../add-todo/add-todo";

@Component({
  selector: 'app-todos',
  imports: [CommonModule, TodoItem, AddTodo],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
    todos: Todo[];
    localItem : string | null;
    constructor () {
      this.localItem = localStorage.getItem("todos");
      if(this.localItem === null ){
        this.todos = [];
      }
      else{
        this.todos = JSON.parse(this.localItem)
      }


    }


    deleteTodo(todo:Todo){
      console.log("Delete todo works.", todo);
      const index = this.todos.indexOf(todo);
      this.todos.splice(index, 1);
      localStorage.setItem("todos",JSON.stringify(this.todos))
    }
    addTodo(todo:Todo){
      console.log(todo);
      this.todos.push(todo);
      localStorage.setItem("todos",JSON.stringify(this.todos))

    }
    toggleTodo(todo:Todo){
      console.log(todo);
      console.log("Toggle todo works.", todo);
      const index = this.todos.indexOf(todo);
      this.todos[index].active = !this.todos[index].active;
      localStorage.setItem("todos",JSON.stringify(this.todos));

    }
}
