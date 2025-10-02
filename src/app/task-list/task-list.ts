import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ul class="list-group mb-3">
      <li *ngFor="let task of taskService.getTasks()"
          class="list-group-item d-flex align-items-center">
        
        <input type="checkbox"
               class="form-check-input me-2"
               [checked]="task.completed"
               (change)="taskService.toggleTask(task.id)" />
        
        <span [class.text-decoration-line-through]="task.completed"
              class="flex-grow-1">
          {{ task.title }}
        </span>
      </li>
    </ul>
  `
})
export class TaskListComponent {
  constructor(public taskService: TaskService) {}
}
