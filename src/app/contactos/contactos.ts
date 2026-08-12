import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contactos',
  imports: [FormsModule],
  templateUrl: './contactos.html',
  styleUrl: './contactos.css',
})
export class Contactos {
  nombre: string = '';
  correo: string = '';
  asunto: string = '';
  mensaje: string = '';

  enviarMensaje(): void {

    if (
      !this.nombre ||
      !this.correo ||
      !this.asunto ||
      !this.mensaje
    ) {
      alert('Por favor completa todos los campos.');
      return;
    }

    alert(
      'Gracias ' +
      this.nombre +
      '. Tu mensaje ha sido enviado correctamente.'
    );

    this.nombre = '';
    this.correo = '';
    this.asunto = '';
    this.mensaje = '';
  }
}

