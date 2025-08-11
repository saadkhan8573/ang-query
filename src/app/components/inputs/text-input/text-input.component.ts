// input.component.ts
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';
import { FormValidationService } from '../../../services/form/form-service.service';
import { ErrorMessageComponent } from '../error-message';

@Component({
  selector: 'app-text-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ErrorMessageComponent],
  templateUrl: `./text-input.component.html`,
  styleUrl: './text-input.component.css',
})
export class TextInputComponent {
  @Input({ required: true }) formGroup!: FormGroup;
  @Input({ required: true }) controlName!: string;
  @Input() label: string = '';
  @Input() type: string = 'text';
  @Input() id: string = '';
  @Input() placeholder: string = '';
  @Input() hasError: boolean = false;

  public validationService = inject(FormValidationService); // Public for template access

  onBlur() {
    const control = this.formGroup.get(this.controlName);
    control?.markAsTouched();
    this.validationService.validateField(
      (this.formGroup as any).schema,
      this.controlName,
      control?.value
    );
    this.validationService.updateDisplayErrors(this.controlName);
  }
}
