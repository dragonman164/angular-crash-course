import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { Todos } from './MyComponents/todos/todos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = signal('cwh-todo-list');
  constructor(){
    // setTimeout(()=>{
    //   this.title.set('CodeWithHarry - Todo List');
    // },2000)
  }
  
}
