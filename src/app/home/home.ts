import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  destacados = [
    
    {
      nombre: 'Audifonos Lenovo',
      imagen: '/images/audifonos.avif',
      precio: '$130'
    },
    {
      nombre: 'Camara Olympus',
      imagen: '/images/camara.gif',
      precio: '$780'
    },
    {
      nombre: 'Redmi note12',
      imagen: '/images/telefono.jpg',
      precio: '$280'
    },
    
    {
      nombre: 'Iphone 17 ProMax',
      imagen: '/images/iphone.jpg',
      precio: '$1550'
    }
  ];

}