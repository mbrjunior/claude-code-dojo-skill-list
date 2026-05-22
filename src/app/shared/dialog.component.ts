// src/app/shared/dialog.component.ts
import { Component, ElementRef, effect, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-dialog',
  standalone: true,
  template: `
    <dialog
      #dialogEl
      class="m-auto max-h-[90vh] max-w-[90vw] rounded-lg border border-gray-200 p-0 shadow-xl backdrop:bg-gray-900/50"
      (close)="closed.emit()"
    >
      <div class="w-[min(32rem,90vw)] p-5">
        <ng-content />
      </div>
    </dialog>
  `,
})
export class DialogComponent {
  readonly open = input.required<boolean>();
  readonly closed = output<void>();

  private readonly dialogEl = viewChild.required<ElementRef<HTMLDialogElement>>('dialogEl');

  constructor() {
    effect(() => {
      const el = this.dialogEl().nativeElement;
      if (this.open()) {
        if (!el.open) el.showModal();
      } else {
        if (el.open) el.close();
      }
    });
  }
}
