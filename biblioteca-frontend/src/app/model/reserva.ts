import { DetalleReserva } from './detalle-reserva';

export class Reserva{
    idReserva?: number;
    fechaReserva?: string;
    idCliente: number;
    nombresCliente?: string;
    apellidosCliente?: string;
    detalleReserva: DetalleReserva[];
}
