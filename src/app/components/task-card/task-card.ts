import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrls: ['./task-card.scss']
})
export class TaskCardComponent {
  @Input() task!: Task;

  @Output() statusChanged = new EventEmitter<Task>();

  markComplete() {
    this.statusChanged.emit({
      ...this.task,
      completed: true
    });
  }
}