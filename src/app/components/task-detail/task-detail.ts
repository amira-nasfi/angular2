import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './task-detail.html',
  styleUrls: ['./task-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);

  task?: Task;

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));
      if (Number.isNaN(id)) {
        this.router.navigate(['/tasks']);
        return;
      }
      const found = this.taskService.getTaskById(id);
      if (!found) {
        this.router.navigate(['/tasks']);
        return;
      }
      this.task = found;
    });
  }

  toggleComplete(): void {
    if (!this.task) {
      return;
    }
    this.taskService.updateTask({ ...this.task, completed: !this.task.completed });
    this.task = this.taskService.getTaskById(this.task.id);
  }

  deleteTask(): void {
    if (!this.task) {
      return;
    }
    this.taskService.deleteTask(this.task.id);
    this.router.navigate(['/tasks']);
  }

  goEdit(): void {
    if (!this.task) {
      return;
    }
    this.router.navigate(['/tasks', this.task.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }
}
