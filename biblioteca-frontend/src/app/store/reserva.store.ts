import { httpResource } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Reserva } from '../model/reserva';
import { ReservaService } from '../services/reserva.service';

@Service({ autoProvided: false })
export class ReservaStore{

    private readonly reservaService = inject(ReservaService);

    // null: todas las reservas
    readonly $idCliente = signal<number | null>(null);

    private readonly reservasResource = httpResource<Reserva[]>(() => {
        const idCliente = this.$idCliente();
        return idCliente ? this.reservaService.clienteUrl(idCliente) : this.reservaService.resourceUrl;
    });

    readonly $reservas = computed(() => this.reservasResource.hasValue() ? this.reservasResource.value() : []);
}
