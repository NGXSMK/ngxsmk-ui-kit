import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { NgxsmkSegmentedControl } from './segmented-control';

describe('Segmented control keyboard navigation', () => {
  it('starts on the first enabled option and wraps past disabled options', () => {
    const fixture = TestBed.createComponent(NgxsmkSegmentedControl);
    fixture.componentRef.setInput('id', 'filter:period');
    fixture.componentRef.setInput('options', [
      { value: 'day', label: 'Day', disabled: true },
      { value: 'week', label: 'Week' },
      { value: 'month', label: 'Month' },
    ]);
    fixture.detectChanges();
    const buttons: NodeListOf<HTMLButtonElement> = fixture.nativeElement.querySelectorAll('button');
    const stops = () => Array.from(buttons, (button) => button.tabIndex);
    expect(stops()).toEqual([-1, 0, -1]);
    fixture.componentInstance.writeValue('day');
    fixture.detectChanges();
    expect(stops()).toEqual([-1, 0, -1]);
    buttons[1].focus();
    buttons[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('month');
    expect(document.activeElement).toBe(buttons[2]);
    expect(stops()).toEqual([-1, -1, 0]);
  });
});
