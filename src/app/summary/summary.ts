import { Component } from '@angular/core';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-summary',
  standalone: true,
  template: `
    <div class="alert alert-info text-center">
      <strong>Total Tasks:</strong> {{ taskService.getTotalTasks() }}
    </div>
  `
})
export class SummaryComponent {
  constructor(public taskService: TaskService) {}
}
