import { httpResource } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Cliente } from '../model/cliente';
import { ClienteService } from '../services/cliente.service';

@Service({ autoProvided: false })
export class ClienteEditStore{

    private readonly clienteService = inject(ClienteService);

    readonly $id = signal<number | null>(null);

    // Sin id (registro nuevo) no se hace la peticion
    readonly clienteResource = httpResource<Cliente>(() => this.$id() ? `${this.clienteService.resourceUrl}/${this.$id()}` : undefined);
}
