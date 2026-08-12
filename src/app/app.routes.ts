import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Nosotros } from './nosotros/nosotros';
import { Productos } from './productos/productos';
import { Contactos } from './contactos/contactos';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'nosotros', component: Nosotros },
    { path: 'productos', component: Productos },
    { path: 'contactos', component: Contactos },
    { path: '**', component: Home },

];
