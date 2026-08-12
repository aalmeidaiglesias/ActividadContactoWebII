import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nosotros',
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css',
})
export class Nosotros {

  formularioSuscripcion: FormGroup;

  enviado = false;

  constructor(private fb: FormBuilder) {

    this.formularioSuscripcion = this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      correo: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      terminos: [
        false,
        Validators.requiredTrue
      ]

    });

  }

  suscribirse(): void {

    this.enviado = true;

    // Marcar todos los campos como tocados
    this.formularioSuscripcion.markAllAsTouched();

    // Si hay errores, no continuar
    if (this.formularioSuscripcion.invalid) {
      return;
    }

    alert(
      '¡Gracias por suscribirte, ' +
      this.formularioSuscripcion.get('nombre')?.value +
      '!'
    );

    this.formularioSuscripcion.reset({
      nombre: '',
      correo: '',
      terminos: false
    });

    this.enviado = false;
  }

  get nombre() {
    return this.formularioSuscripcion.get('nombre');
  }

  get correo() {
    return this.formularioSuscripcion.get('correo');
  }

  get terminos() {
    return this.formularioSuscripcion.get('terminos');
  }

}