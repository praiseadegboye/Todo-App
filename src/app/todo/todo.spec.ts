import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoComponent } from './todo';
import { Todo } from '../todo.model';
import { FormsModule } from '@angular/forms';

describe('TodoComponent', () => {
  let component: TodoComponent;
  let fixture: ComponentFixture<TodoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoComponent, FormsModule] 
    }).compileComponents();

    fixture = TestBed.createComponent(TodoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the TodoComponent', () => {
    expect(component).toBeTruthy();
  });

  it('should add a new todo', () => {
    const newTodo: Todo = {
      id: 1,
      title: 'Test Task',
      completed: false,
      updatedAt: new Date()
    };

    component.todos.push(newTodo);

    expect(component.todos.length).toBe(1);
    expect(component.todos[0].title).toBe('Test Task');
    expect(component.todos[0].updatedAt).toBeTruthy();
  });

  it('should update a todo and update the timestamp', () => {
    const todo: Todo = {
      id: 2,
      title: 'Edit Me',
      completed: false,
      updatedAt: new Date()
    };
    component.todos.push(todo);

    component.editTodo(todo);
    todo.title = 'Updated Task';
    component.saveTodo(todo);

    expect(component.todos[0].title).toBe('Updated Task');
    expect(component.todos[0].updatedAt).toBeTruthy();
  });

  it('should toggle todo completion and update timestamp', () => {
    const todo: Todo = {
      id: 3,
      title: 'Complete Me',
      completed: false,
      updatedAt: new Date()
    };
    component.todos.push(todo);

    component.toggleComplete(todo);

    expect(component.todos[0].completed).toBe(true);
    expect(component.todos[0].updatedAt).toBeTruthy();
  });

  it('should delete a todo', () => {
    const todo: Todo = {
      id: 4,
      title: 'Delete Me',
      completed: false,
      updatedAt: new Date()
    };
    component.todos.push(todo);

    component.deleteTodo(todo.id);

    expect(component.todos.length).toBe(0);
  });

  it('should correctly count pending and completed todos', () => {
    const todo1: Todo = { id: 5, title: 'Pending Task', completed: false, updatedAt: new Date() };
    const todo2: Todo = { id: 6, title: 'Completed Task', completed: true, updatedAt: new Date() };
    component.todos.push(todo1, todo2);

    expect(component.pendingCount).toBe(1);
    expect(component.completedCount).toBe(1);
  });
});
