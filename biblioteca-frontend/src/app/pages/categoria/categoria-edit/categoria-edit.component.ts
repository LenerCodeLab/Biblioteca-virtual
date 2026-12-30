import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoriaService } from '../../../services/categoria.service';
import { NotificationService } from '../../../services/notification.service';
import { CategoriaEditStore } from '../../../store/categoria-edit.store';
import { CategoriaStore } from '../../../store/categoria.store';
import { CategoriaForm } from '../../forms/categoria.form';

@Component({
  imports: [
    FormField,
    FormRoot,
    MatButtonModule,
    MatCheckboxModule,
    MatInputModule,
    RouterLink
  ],
  providers: [CategoriaForm, CategoriaEditStore],
  selector: 'app-categoria-edit',
  templateUrl: './categoria-edit.component.html',
})
export class CategoriaEditComponent {

  protected readonly categoriaForm = inject(CategoriaForm);
  private readonly categoriaEditStore = inject(CategoriaEditStore);
  private readonly categoriaStore = inject(CategoriaStore);
  private readonly categoriaService = inject(CategoriaService);
  private readonly notificationService = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly $params = toSignal(this.route.params, { initialValue: {} });

  // null: registro nuevo
  protected readonly $id = computed(() => Number(this.$params()['id']) || null);

  constructor() {
    effect(() => this.categoriaEditStore.$id.set(this.$id()));

    effect(() => {
      if(this.categoriaEditStore.categoriaResource.hasValue()){
        this.categoriaForm.patch(this.categoriaEditStore.categoriaResource.value());
      }
    });
  }

  operate(){
    if(this.categoriaForm.isInvalid()) return;

    const id = this.$id();
    const categoria = this.categoriaForm.value();
    const operation$ = id ? this.categoriaService.update(id, categoria) : this.categoriaService.save(categoria);

    operation$.subscribe(() => {
      this.categoriaStore.reload();
      this.notificationService.notify('Categoría guardada');
      this.router.navigate(['/pages/categoria']);
    });
  }
}
