import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../Todos';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  title!: string;
  desc! : string;
  @Output() todoAdd: EventEmitter<Todo> = new EventEmitter();

  constructor(){

  }
  onSubmit(){
    const todo = new Todo(
      8, 
      this.title,
      this.desc,
      true
    )
    this.todoAdd.emit(todo);

  }

}
