import { Component, effect, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterOutlet } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { Libro } from '../../model/libro';
import { LibroService } from '../../services/libro.service';
import { NotificationService } from '../../services/notification.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { LibroStore } from '../../store/libro.store';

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
  providers: [LibroStore],
  selector: 'app-libro',
  templateUrl: './libro.component.html',
})
export class LibroComponent {

  private readonly libroService = inject(LibroService);
  private readonly libroStore = inject(LibroStore);
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);

  protected readonly dataSource = new MatTableDataSource<Libro>();
  protected readonly displayedColumns = ['titulo', 'autor', 'isbn', 'nombreCategoria', 'disponible', 'acciones'];
  protected readonly $sort = viewChild(MatSort);

  constructor() {
    effect(() => {
      this.dataSource.data = this.libroStore.$libros();
      this.dataSource.sort = this.$sort();
    });
  }

  applyFilter(e: Event){
    this.dataSource.filter = (e.target as HTMLInputElement).value.trim().toLowerCase();
  }

  delete(idLibro: number){
    this.dialog.open(ConfirmDialogComponent).afterClosed().pipe(
      filter(confirmed => confirmed === true),
      switchMap(() => this.libroService.delete(idLibro))
    ).subscribe(() => {
      this.libroStore.reload();
      this.notificationService.notify('Libro eliminado');
    });
  }
}
