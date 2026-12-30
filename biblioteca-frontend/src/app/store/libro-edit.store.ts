import { httpResource } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Libro } from '../model/libro';
import { LibroService } from '../services/libro.service';

@Service({ autoProvided: false })
export class LibroEditStore{

    private readonly libroService = inject(LibroService);

    readonly $id = signal<number | null>(null);

    // Sin id (registro nuevo) no se hace la peticion
    readonly libroResource = httpResource<Libro>(() => this.$id() ? `${this.libroService.resourceUrl}/${this.$id()}` : undefined);
}
