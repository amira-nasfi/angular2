import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TaskCardComponent } from '../task-card/task-card';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TaskCardComponent],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskListComponent {
  private taskService = inject(TaskService);

  tasks$ = this.taskService.tasks$;
  pendingCount$ = this.taskService.pendingTasks$;
  completedCount$ = this.taskService.completedCount$;

  onStatusChange(task: Task): void {
    this.taskService.updateTask({ ...task, completed: !task.completed });
  }

  onDelete(task: Task): void {
    this.taskService.deleteTask(task.id);
  }

  trackById(_: number, task: Task): number {
    return task.id;
  }
}
