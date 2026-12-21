import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';
import { NgxsmkInputDirective } from '../input/input';
import { NgxsmkFormField } from './form-field';

@Component({ standalone: true, imports: [NgxsmkFormField, NgxsmkInputDirective], template: `<ngxsmk-form-field [hint]="hint()" [error]="error()"><input ngxsmkInput id="field" /></ngxsmk-form-field>` })
class HostComponent { readonly hint = signal('Hint'); readonly error = signal(''); }

it('updates the projected input accessibility state', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const input: HTMLInputElement = fixture.nativeElement.querySelector('input[ngxsmkInput]');
    expect(input.getAttribute('aria-describedby')).toBe('field-msg');
    fixture.componentInstance.error.set('Error');
    fixture.detectChanges();
    expect(input.getAttribute('aria-invalid')).toBe('true');
    fixture.componentInstance.error.set('');
    fixture.componentInstance.hint.set('');
    fixture.detectChanges();
    expect(input.getAttribute('aria-describedby')).toBeNull();
    expect(input.getAttribute('aria-invalid')).not.toBe('true');

});