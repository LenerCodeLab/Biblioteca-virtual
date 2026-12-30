import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../services/cliente.service';
import { NotificationService } from '../../../services/notification.service';
import { ClienteEditStore } from '../../../store/cliente-edit.store';
import { ClienteStore } from '../../../store/cliente.store';
import { ClienteForm } from '../../forms/cliente.form';

@Component({
  imports: [
    FormField,
    FormRoot,
    MatButtonModule,
    MatInputModule,
    RouterLink
  ],
  providers: [ClienteForm, ClienteEditStore],
  selector: 'app-cliente-edit',
  templateUrl: './cliente-edit.component.html',
})
export class ClienteEditComponent {

  protected readonly clienteForm = inject(ClienteForm);
  private readonly clienteEditStore = inject(ClienteEditStore);
  private readonly clienteStore = inject(ClienteStore);
  private readonly clienteService = inject(ClienteService);
  private readonly notificationService = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly $params = toSignal(this.route.params, { initialValue: {} });

  // null: registro nuevo
  protected readonly $id = computed(() => Number(this.$params()['id']) || null);

  constructor() {
    effect(() => this.clienteEditStore.$id.set(this.$id()));

    effect(() => {
      if(this.clienteEditStore.clienteResource.hasValue()){
        this.clienteForm.patch(this.clienteEditStore.clienteResource.value());
      }
    });
  }

  operate(){
    if(this.clienteForm.isInvalid()) return;

    const id = this.$id();
    const cliente = this.clienteForm.value();
    const operation$ = id ? this.clienteService.update(id, cliente) : this.clienteService.save(cliente);

    operation$.subscribe(() => {
      this.clienteStore.reload();
      this.notificationService.notify('Cliente guardado');
      this.router.navigate(['/pages/cliente']);
    });
  }
}
