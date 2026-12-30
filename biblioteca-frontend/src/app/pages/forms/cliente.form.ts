import { Service, signal } from '@angular/core';
import { email, form, maxLength, pattern, required } from '@angular/forms/signals';
import { Cliente } from '../../model/cliente';

const emptyCliente = (): Cliente => ({
    idCliente: null,
    nombres: '',
    apellidos: '',
    cedula: '',
    email: ''
});

@Service({ autoProvided: false })
export class ClienteForm{

    readonly $model = signal<Cliente>(emptyCliente());

    readonly $form = form(this.$model, (path) => {
        required(path.nombres, { message: 'Campo obligatorio' });
        maxLength(path.nombres, 70, { message: 'Máximo 70 caracteres' });
        required(path.apellidos, { message: 'Campo obligatorio' });
        maxLength(path.apellidos, 70, { message: 'Máximo 70 caracteres' });
        required(path.cedula, { message: 'Campo obligatorio' });
        pattern(path.cedula, /^\d{10}$/, { message: 'Debe tener 10 dígitos' });
        required(path.email, { message: 'Campo obligatorio' });
        maxLength(path.email, 100, { message: 'Máximo 100 caracteres' });
        email(path.email, { message: 'Email no válido' });
    });

    readonly isInvalid = () => this.$form().invalid();

    patch(cliente: Cliente){
        this.$model.set(cliente);
    }

    value(){
        return this.$model();
    }
}
