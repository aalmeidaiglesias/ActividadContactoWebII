import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    categoria: string;
    descripcion: string;
    imagen: String;
}

@Component({
    selector: 'app-productos',
    imports: [FormsModule],
    templateUrl: './productos.html',
    styleUrl: './productos.css',
})
export class Productos {
    productos: Producto[] = [
        {
            id: 1,
            nombre: 'Laptop',
            precio: 800,
            categoria: 'Electrónica',
            descripcion: 'Laptop para trabajo y estudio',
            imagen: '/images/laptop1.webp',
        },
        {
            id: 2,
            nombre: 'Mouse',
            precio: 25,
            categoria: 'Accesorios',
            descripcion: 'Mouse inalámbrico',
            imagen: '/images/mause.webp',
        },
        {
            id: 3,
            nombre: 'Teclado',
            precio: 40,
            categoria: 'Accesorios',
            descripcion: 'Teclado mecánico',
            imagen: '/images/teclado.webp',
        },
        {
            id: 4,
            nombre: 'Audifonos Lenovo',
            precio: 130,
            categoria: 'Accesorios',
            descripcion: 'Audifonos Inalambricos',
            imagen: '/images/audifonos.avif',
        },

        {
            id: 5,
            nombre: 'Camara Olympus',
            precio: 780,
            categoria: 'Tecnologia',
            descripcion: 'Camara Fotografica ultima tecnologia',
            imagen: '/images/camara.gif',
        },
        {
            id: 6,
            nombre: 'Redmi note12',
            precio: 280,
            categoria: 'Tecnologia',
            descripcion: '$Redmi note 12 ultima tecnologia',
            imagen: '/images/telefono.jpg',
        },

        {
            id: 7,
            nombre: 'Iphone 17 ProMax',
            precio: 1550,
            categoria: 'Tecnologia',
            descripcion: 'Iphone 17 pro max ultima tecnologia',
            imagen: '/images/iphone.jpg',
            
        }
    ];



}
