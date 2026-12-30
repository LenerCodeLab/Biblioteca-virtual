import { Service, signal } from '@angular/core';
import { form, minLength, required } from '@angular/forms/signals';
import { Reserva } from '../../model/reserva';

@Service({ autoProvided: false })
export class ReservaForm{

    readonly $model = signal<{ idCliente: number, idLibros: number[] }>({ idCliente: null, idLibros: [] });

    readonly $form = form(this.$model, (path) => {
        required(path.idCliente, { message: 'Selecciona un cliente' });
        minLength(path.idLibros, 1, { message: 'Selecciona al menos un libro' });
    });

    readonly isInvalid = () => this.$form().invalid();

    value(): Reserva {
        const { idCliente, idLibros } = this.$model();
        return { idCliente, detalleReserva: idLibros.map(idLibro => ({ idLibro })) };
    }
}
