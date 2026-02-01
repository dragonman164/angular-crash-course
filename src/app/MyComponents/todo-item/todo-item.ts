import { Component,EventEmitter,Input, Output } from '@angular/core';
import { Todo } from '../../Todos';
import { NgClass } from '@angular/common';


@Component({
  selector: 'app-todo-item',
  imports: [NgClass],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
    @Input() todo!:Todo;
    @Input() i!:number;
    @Output() todoDelete: EventEmitter<Todo> = new EventEmitter();
    @Output() todoCheckBox: EventEmitter<Todo> = new EventEmitter();

    constructor() {}

    onClick(todo : Todo){
      this.todoDelete.emit(todo);
      console.log("On Click has been triggereed.")
    }
    onCheckBoxClick(todo: Todo){
      this.todoCheckBox.emit(todo);
    }
}
