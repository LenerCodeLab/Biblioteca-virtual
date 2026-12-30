import { httpResource } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Categoria } from '../model/categoria';
import { CategoriaService } from '../services/categoria.service';

@Service({ autoProvided: false })
export class CategoriaEditStore{

    private readonly categoriaService = inject(CategoriaService);

    readonly $id = signal<number | null>(null);

    // Sin id (registro nuevo) no se hace la peticion
    readonly categoriaResource = httpResource<Categoria>(() => this.$id() ? `${this.categoriaService.resourceUrl}/${this.$id()}` : undefined);
}
