import { Component, effect, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterOutlet } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { Cliente } from '../../model/cliente';
import { ClienteService } from '../../services/cliente.service';
import { NotificationService } from '../../services/notification.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { ClienteStore } from '../../store/cliente.store';

@Component({
  imports: [
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSortModule,
    MatTableModule,
    RouterLink,
    RouterOutlet
  ],
  providers: [ClienteStore],
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',
})
export class ClienteComponent {

  private readonly clienteService = inject(ClienteService);
  private readonly clienteStore = inject(ClienteStore);
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);

  protected readonly dataSource = new MatTableDataSource<Cliente>();
  protected readonly displayedColumns = ['nombres', 'apellidos', 'cedula', 'email', 'acciones'];
  protected readonly $sort = viewChild(MatSort);

  constructor() {
    effect(() => {
      this.dataSource.data = this.clienteStore.$clientes();
      this.dataSource.sort = this.$sort();
    });
  }

  applyFilter(e: Event){
    this.dataSource.filter = (e.target as HTMLInputElement).value.trim().toLowerCase();
  }

  delete(idCliente: number){
    this.dialog.open(ConfirmDialogComponent).afterClosed().pipe(
      filter(confirmed => confirmed === true),
      switchMap(() => this.clienteService.delete(idCliente))
    ).subscribe(() => {
      this.clienteStore.reload();
      this.notificationService.notify('Cliente eliminado');
    });
  }
}
