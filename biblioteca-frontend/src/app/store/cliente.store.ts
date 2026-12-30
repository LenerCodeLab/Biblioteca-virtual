import { httpResource } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { Cliente } from '../model/cliente';
import { ClienteService } from '../services/cliente.service';

@Service({ autoProvided: false })
export class ClienteStore{

    private readonly clienteService = inject(ClienteService);

    private readonly clientesResource = httpResource<Cliente[]>(() => this.clienteService.resourceUrl);

    readonly $clientes = computed(() => this.clientesResource.hasValue() ? this.clientesResource.value() : []);

    reload(){
        this.clientesResource.reload();
    }
}
