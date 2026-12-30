import { Routes } from '@angular/router';
import { CategoriaComponent } from './categoria/categoria.component';
import { CategoriaEditComponent } from './categoria/categoria-edit/categoria-edit.component';
import { ClienteComponent } from './cliente/cliente.component';
import { ClienteEditComponent } from './cliente/cliente-edit/cliente-edit.component';
import { LibroComponent } from './libro/libro.component';
import { LibroEditComponent } from './libro/libro-edit/libro-edit.component';
import { ReservaComponent } from './reserva/reserva.component';
import { ReservaRegistroComponent } from './reserva-registro/reserva-registro.component';

export const pagesRoutes: Routes = [
    { path: 'categoria', component: CategoriaComponent, children: [
        { path: 'new', component: CategoriaEditComponent },
        { path: 'edit/:id', component: CategoriaEditComponent },
    ]},

    { path: 'libro', component: LibroComponent, children: [
        { path: 'new', component: LibroEditComponent },
        { path: 'edit/:id', component: LibroEditComponent },
    ]},

    { path: 'cliente', component: ClienteComponent, children: [
        { path: 'new', component: ClienteEditComponent },
        { path: 'edit/:id', component: ClienteEditComponent },
    ]},

    { path: 'reserva', component: ReservaComponent },
    { path: 'reserva-registro', component: ReservaRegistroComponent },
];
