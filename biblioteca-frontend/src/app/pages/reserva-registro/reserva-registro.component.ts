import { Component, computed, inject } from '@angular/core';
import { FormField, FormRoot } from '@angular/forms/signals';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notification.service';
import { ReservaService } from '../../services/reserva.service';
import { ClienteStore } from '../../store/cliente.store';
import { LibroStore } from '../../store/libro.store';
import { ReservaForm } from '../forms/reserva.form';

@Component({
  imports: [FormField, FormRoot, MatButtonModule, MatSelectModule],
  providers: [ReservaForm, ClienteStore, LibroStore],
  selector: 'app-reserva-registro',
  templateUrl: './reserva-registro.component.html',
})
export class ReservaRegistroComponent {

  protected readonly reservaForm = inject(ReservaForm);
  private readonly reservaService = inject(ReservaService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly libroStore = inject(LibroStore);

  protected readonly $clientes = inject(ClienteStore).$clientes;
  protected readonly $libros = computed(() => this.libroStore.$libros().filter(libro => libro.disponible));

  save(){
    if(this.reservaForm.isInvalid()) return;

    this.reservaService.save(this.reservaForm.value()).subscribe(() => {
      this.notificationService.notify('Reserva registrada');
      this.router.navigate(['/pages/reserva']);
    });
  }
}
