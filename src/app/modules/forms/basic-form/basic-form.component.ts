import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AngularSvgIconModule, SvgIconComponent } from 'angular-svg-icon';

@Component({
  selector: 'app-basic-form',
  imports: [AngularSvgIconModule, ReactiveFormsModule],
  templateUrl: './basic-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class BasicFormComponent {

  tiposDocumento = [
    { label: 'Cédula de Ciudadanía', value: 'CC' },
    { label: 'Tarjeta de Identidad', value: 'TI' },
    { label: 'Cédula de Extranjería', value: 'CE' }
  ];

  generos = [
    { label: 'Masculino', value: 'M' },
    { label: 'Femenino', value: 'F' },
    { label: 'Otro', value: 'O' }
  ];

  private fb = inject(FormBuilder);

  personaForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    tipoDocumento: ['CC', Validators.required],
    numeroDocumento: ['', Validators.required],
    genero: ['M', Validators.required]
  });

  onSubmit() {
    if (this.personaForm.valid) {
      console.log('Formulario enviado:', this.personaForm.value);
    }
  }

}
