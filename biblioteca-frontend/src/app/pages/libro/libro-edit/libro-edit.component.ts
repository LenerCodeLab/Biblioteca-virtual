import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LibroService } from '../../../services/libro.service';
import { NotificationService } from '../../../services/notification.service';
import { CategoriaStore } from '../../../store/categoria.store';
import { LibroEditStore } from '../../../store/libro-edit.store';
import { LibroStore } from '../../../store/libro.store';
import { LibroForm } from '../../forms/libro.form';

@Component({
  imports: [
    FormField,
    FormRoot,
    MatButtonModule,
    MatCheckboxModule,
    MatInputModule,
    MatSelectModule,
    RouterLink
  ],
  providers: [LibroForm, LibroEditStore, CategoriaStore],
  selector: 'app-libro-edit',
  templateUrl: './libro-edit.component.html',
})
export class LibroEditComponent {

  protected readonly libroForm = inject(LibroForm);
  private readonly libroEditStore = inject(LibroEditStore);
  private readonly libroStore = inject(LibroStore);
  private readonly libroService = inject(LibroService);
  private readonly notificationService = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly $categorias = inject(CategoriaStore).$categorias;

  private readonly $params = toSignal(this.route.params, { initialValue: {} });

  // null: registro nuevo
  protected readonly $id = computed(() => Number(this.$params()['id']) || null);

  constructor() {
    effect(() => this.libroEditStore.$id.set(this.$id()));

    effect(() => {
      if(this.libroEditStore.libroResource.hasValue()){
        this.libroForm.patch(this.libroEditStore.libroResource.value());
      }
    });
  }

  operate(){
    if(this.libroForm.isInvalid()) return;

    const id = this.$id();
    const libro = this.libroForm.value();
    const operation$ = id ? this.libroService.update(id, libro) : this.libroService.save(libro);

    operation$.subscribe(() => {
      this.libroStore.reload();
      this.notificationService.notify('Libro guardado');
      this.router.navigate(['/pages/libro']);
    });
  }
}
