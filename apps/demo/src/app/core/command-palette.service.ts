import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CommandPaletteService {
  readonly openRequest = signal(0);
  readonly isOpen = signal(false);

  open(): void {
    this.isOpen.set(true);
    this.openRequest.update((n) => n + 1);
  }

  close(): void {
    this.isOpen.set(false);
  }

  toggle(): void {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }
}
