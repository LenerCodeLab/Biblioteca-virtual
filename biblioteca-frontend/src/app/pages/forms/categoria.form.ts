import { Service, signal } from '@angular/core';
import { form, maxLength, required } from '@angular/forms/signals';
import { Categoria } from '../../model/categoria';

const emptyCategoria = (): Categoria => ({
    idCategoria: null,
    nombre: '',
    descripcion: '',
    estado: true
});

@Service({ autoProvided: false })
export class CategoriaForm{

    readonly $model = signal<Categoria>(emptyCategoria());

    readonly $form = form(this.$model, (path) => {
        required(path.nombre, { message: 'Campo obligatorio' });
        maxLength(path.nombre, 50, { message: 'Máximo 50 caracteres' });
        required(path.descripcion, { message: 'Campo obligatorio' });
        maxLength(path.descripcion, 150, { message: 'Máximo 150 caracteres' });
    });

    readonly isInvalid = () => this.$form().invalid();

    patch(categoria: Categoria){
        this.$model.set(categoria);
    }

    value(){
        return this.$model();
    }
}
