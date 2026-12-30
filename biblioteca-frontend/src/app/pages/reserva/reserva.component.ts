import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { ClienteStore } from '../../store/cliente.store';
import { ReservaStore } from '../../store/reserva.store';

@Component({
  imports: [DatePipe, MatSelectModule, MatTableModule],
  providers: [ReservaStore, ClienteStore],
  selector: 'app-reserva',
  templateUrl: './reserva.component.html',
})
export class ReservaComponent {

  protected readonly reservaStore = inject(ReservaStore);
  protected readonly $clientes = inject(ClienteStore).$clientes;
  protected readonly displayedColumns = ['fecha', 'cliente', 'libros'];
}
