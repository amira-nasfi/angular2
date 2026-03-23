import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>([
    {
      id: 1,
      title: 'Learn Angular 101',
      description: 'Follow workshop steps and build out the task manager',
      priority: 'high',
      dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      completed: false,
      tags: ['workshop']
    }
  ]);

  readonly tasks$ = this.tasksSubject.asObservable();
  readonly pendingTasks$ = this.tasks$.pipe(map(tasks => tasks.filter(task => !task.completed)));
  readonly completedCount$ = this.tasks$.pipe(map(tasks => tasks.filter(task => task.completed).length));

  getTasks(): Task[] {
    return [...this.tasksSubject.getValue()];
  }

  getTaskById(id: number): Task | undefined {
    return this.tasksSubject.getValue().find(task => task.id === id);
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = { ...task, id: Date.now() };
    this.tasksSubject.next([...this.tasksSubject.getValue(), newTask]);
  }

  updateTask(updated: Task): void {
    const tasks = this.tasksSubject.getValue().map(task => (task.id === updated.id ? updated : task));
    this.tasksSubject.next(tasks);
  }

  deleteTask(id: number): void {
    const tasks = this.tasksSubject.getValue().filter(task => task.id !== id);
    this.tasksSubject.next(tasks);
  }
}
