import { Service, signal } from '@angular/core';
import { form, maxLength, pattern, required } from '@angular/forms/signals';
import { Libro } from '../../model/libro';

const emptyLibro = (): Libro => ({
    idLibro: null,
    titulo: '',
    autor: '',
    isbn: '',
    disponible: true,
    idCategoria: null
});

@Service({ autoProvided: false })
export class LibroForm{

    readonly $model = signal<Libro>(emptyLibro());

    readonly $form = form(this.$model, (path) => {
        required(path.titulo, { message: 'Campo obligatorio' });
        maxLength(path.titulo, 150, { message: 'Máximo 150 caracteres' });
        required(path.autor, { message: 'Campo obligatorio' });
        maxLength(path.autor, 100, { message: 'Máximo 100 caracteres' });
        required(path.isbn, { message: 'Campo obligatorio' });
        pattern(path.isbn, /^\d{13}$/, { message: 'Debe tener 13 dígitos' });
        required(path.idCategoria, { message: 'Campo obligatorio' });
    });

    readonly isInvalid = () => this.$form().invalid();

    patch(libro: Libro){
        this.$model.set(libro);
    }

    value(){
        return this.$model();
    }
}
