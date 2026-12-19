import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { TaskDetail } from '../models/task.model';
import { TaskForm } from './task-form';

const TASK: TaskDetail = {
  id: 'team-meeting',
  title: 'Team meeting',
  isCompleted: false,
  createdAt: '2022-03-06T09:00:00Z',
  description: '',
  dueDate: '2022-03-07',
  favorite: false,
  list: { id: 'work', label: 'Work', color: '#12c7d4' },
  tags: [{ id: 'tag-1', label: 'Tag 1' }],
  subtasks: [
    {
      id: 'prepare-agenda',
      title: 'Prepare agenda',
      isCompleted: false,
      createdAt: '2022-03-06T09:00:00Z',
    },
  ],
};

describe('TaskForm', () => {
  let component: TaskForm;
  let fixture: ComponentFixture<TaskForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskForm],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskForm);
    fixture.componentRef.setInput('task', TASK);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
