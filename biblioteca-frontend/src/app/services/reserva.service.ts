import { Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { Reserva } from '../model/reserva';
import { GenericService } from './generic.service';

@Service()
export class ReservaService extends GenericService<Reserva>{

    protected override url: string = `${environment.HOST}/v1/reservas`;

    clienteUrl(idCliente: number){
        return `${this.url}/cliente/${idCliente}`;
    }
}
