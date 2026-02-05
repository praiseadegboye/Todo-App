import { Component, signal } from '@angular/core';
import { TodoComponent } from './todo/todo';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [TodoComponent],
})
export class App {
  protected readonly title = signal('todo-app');
}
