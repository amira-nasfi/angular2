import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskFormComponent {
  taskForm: FormGroup;
  priorities = ['low', 'medium', 'high'];
  editTaskId?: number;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)],
      priority: ['medium', Validators.required],
      dueDate: [null, [Validators.required, this.futureDateValidator]],
      tags: this.fb.array([])
    });

    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (!idParam) {
        return;
      }
      const id = Number(idParam);
      if (Number.isNaN(id)) {
        return;
      }
      const task = this.taskService.getTaskById(id);
      if (!task) {
        return;
      }
      this.editTaskId = id;
      this.taskForm.patchValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate.toISOString().split('T')[0]
      });
      this.tags.clear();
      (task.tags ?? []).forEach(tag => this.tags.push(this.fb.control(tag, [Validators.required, Validators.minLength(2)])));
    });
  }

  get tags(): FormArray {
    return this.taskForm.get('tags') as FormArray;
  }

  addTag(): void {
    this.tags.push(this.fb.control('', [Validators.required, Validators.minLength(2)]));
  }

  removeTag(index: number): void {
    this.tags.removeAt(index);
  }

  futureDateValidator(control: AbstractControl): { [key: string]: unknown } | null {
    const value = control.value;
    if (!value) {
      return null;
    }
    const date = new Date(value);
    const now = new Date();
    if (isNaN(date.getTime())) {
      return { invalidDate: true };
    }
    return date > now ? null : { pastDate: true };
  }

  onSubmit(): void {
    if (!this.taskForm.valid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const taskPayload: Omit<Task, 'id' | 'completed'> & { completed: boolean } = {
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      priority: this.taskForm.value.priority,
      dueDate: new Date(this.taskForm.value.dueDate),
      completed: this.editTaskId ? this.taskService.getTaskById(this.editTaskId)?.completed ?? false : false,
      tags: this.taskForm.value.tags ?? []
    };

    if (this.editTaskId) {
      this.taskService.updateTask({ ...taskPayload, id: this.editTaskId });
    } else {
      this.taskService.addTask({ ...taskPayload });
    }

    this.taskForm.reset({ priority: 'medium' });
    this.editTaskId = undefined;
    this.router.navigate(['/tasks']);
  }
}
