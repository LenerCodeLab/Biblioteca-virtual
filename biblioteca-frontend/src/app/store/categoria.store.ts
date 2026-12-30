import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Categoria } from '../model/categoria';
import { CategoriaService } from '../services/categoria.service';

@Service({ autoProvided: false })
export class CategoriaStore{

    private readonly categoriaService = inject(CategoriaService);

    private readonly categoriasResource = httpResource<Categoria[]>(() => this.categoriaService.resourceUrl);

    readonly $categorias = computed(() => this.categoriasResource.hasValue() ? this.categoriasResource.value() : []);

    reload(){
        this.categoriasResource.reload();
    }
}
