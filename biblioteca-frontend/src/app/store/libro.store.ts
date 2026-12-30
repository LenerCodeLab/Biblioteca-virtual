import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Libro } from '../model/libro';
import { LibroService } from '../services/libro.service';

@Service({ autoProvided: false })
export class LibroStore{

    private readonly libroService = inject(LibroService);

    private readonly librosResource = httpResource<Libro[]>(() => this.libroService.resourceUrl);

    readonly $libros = computed(() => this.librosResource.hasValue() ? this.librosResource.value() : []);

    reload(){
        this.librosResource.reload();
    }
}
