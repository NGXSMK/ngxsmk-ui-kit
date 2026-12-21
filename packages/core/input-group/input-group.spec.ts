import { TestBed } from '@angular/core/testing';
import { expect, it, vi } from 'vitest';
import { NgxsmkInputGroup } from './input-group';

it('synchronizes input group state through effects', () => {
    const errors = vi.spyOn(console, 'error');
    const fixture = TestBed.createComponent(NgxsmkInputGroup);
    fixture.componentRef.setInput('label', 'Name');
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input');
    expect(input).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Name');
    input.value = 'Ada';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(fixture.componentInstance.value()).toBe('Ada');
    fixture.componentRef.setInput('label', 'Updated');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Updated');
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
    fixture.destroy();

});