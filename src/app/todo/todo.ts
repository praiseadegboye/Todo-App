import { Component } from '@angular/core';
import { Todo } from '../todo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.html',
  styleUrls: ['./todo.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class TodoComponent {
  todos: Todo[] = [];
  newTodo = '';
  editingTodoId: number | null = null;

  constructor() {
    const saved = localStorage.getItem('todos');
    this.todos = saved ? JSON.parse(saved).map((t: any) => ({
      ...t,
      updatedAt: new Date(t.updatedAt) 
    })) : [];
  }

  saveToStorage() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  addTodo() {
    if (!this.newTodo.trim()) return;

    this.todos.push({
      id: Date.now(),
      title: this.newTodo,
      completed: false,
      updatedAt: new Date()
    });

    this.newTodo = '';
    this.saveToStorage();
  }

  editTodo(todo: Todo) {
    this.editingTodoId = todo.id;
  }

  saveTodo(todo: Todo) {
    todo.updatedAt = new Date();
    this.editingTodoId = null;
    this.saveToStorage();
  }

  toggleComplete(todo: Todo) {
    todo.completed = !todo.completed;
    todo.updatedAt = new Date();
    this.saveToStorage();
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveToStorage();
  }

  get pendingCount() {
    return this.todos.filter(t => !t.completed).length;
  }

  get completedCount() {
    return this.todos.filter(t => t.completed).length;
  }
}
