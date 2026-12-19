import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListService } from '../../lists/data-access/list.service';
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
  list: { id: '1', label: 'Work', color: '#12c7d4' },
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
      providers: [{ provide: ListService, useValue: { getListOptions: vi.fn() } }],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskForm);
    fixture.componentRef.setInput('task', TASK);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('submits edited fields once the required fields are valid', async () => {
    const saved = vi.fn();
    component.saved.subscribe(saved);
    const host: HTMLElement = fixture.nativeElement;
    const form = host.querySelector('form')!;
    const title = host.querySelector<HTMLInputElement>('#task-title')!;
    const description = host.querySelector<HTMLTextAreaElement>('#task-description')!;

    title.value = '   ';
    title.dispatchEvent(new Event('input', { bubbles: true }));
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(saved).not.toHaveBeenCalled();

    title.value = 'Planning meeting';
    title.dispatchEvent(new Event('input', { bubbles: true }));
    description.value = 'Review notes\nConfirm next steps';
    description.dispatchEvent(new Event('input', { bubbles: true }));
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    await fixture.whenStable();

    expect(saved).toHaveBeenCalledExactlyOnceWith({
      taskId: TASK.id,
      changes: { title: 'Planning meeting', description: 'Review notes\nConfirm next steps' },
    });
  });

  it('emits deletion only after confirmation', async () => {
    const deleted = vi.fn();
    component.deleted.subscribe(deleted);
    const deleteButton = [...fixture.nativeElement.querySelectorAll('button')].find(
      (button: HTMLButtonElement) => button.textContent?.trim() === 'Delete Task',
    ) as HTMLButtonElement;

    deleteButton.click();
    await fixture.whenStable();
    expect(deleted).not.toHaveBeenCalled();

    const dialog = document.querySelector('mat-dialog-container')!;
    const dialogButtons = [...dialog.querySelectorAll('button')];
    dialogButtons.find((button) => button.textContent?.trim() === 'Cancel')!.click();
    await vi.waitFor(() => expect(document.querySelector('mat-dialog-container')).toBeNull());
    expect(deleted).not.toHaveBeenCalled();

    deleteButton.click();
    await vi.waitFor(() => expect(document.querySelector('mat-dialog-container')).not.toBeNull());
    const confirmButton = document.querySelector<HTMLButtonElement>('mat-dialog-container button:last-of-type')!;
    confirmButton.click();
    await vi.waitFor(() => expect(deleted).toHaveBeenCalledExactlyOnceWith(TASK.id));
  });
});
