import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskCardComponent } from './task-card';
import { Task } from '../../models/task.model';

describe('TaskCard', () => {
  let component: TaskCardComponent;
  let fixture: ComponentFixture<TaskCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardComponent);
    component = fixture.componentInstance;
    component.task = {
      id: 1,
      title: 'Test',
      description: 'Test',
      priority: 'medium',
      dueDate: new Date(Date.now() + 86400000),
      completed: false,
      tags: []
    } as Task;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
