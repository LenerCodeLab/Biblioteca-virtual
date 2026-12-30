import { Component, effect, inject, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RouterLink, RouterOutlet } from '@angular/router';
import { filter, switchMap } from 'rxjs';
import { Categoria } from '../../model/categoria';
import { CategoriaService } from '../../services/categoria.service';
import { NotificationService } from '../../services/notification.service';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { CategoriaStore } from '../../store/categoria.store';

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
  providers: [CategoriaStore],
  selector: 'app-categoria',
  templateUrl: './categoria.component.html',
})
export class CategoriaComponent {

  private readonly categoriaService = inject(CategoriaService);
  private readonly categoriaStore = inject(CategoriaStore);
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);

  protected readonly dataSource = new MatTableDataSource<Categoria>();
  protected readonly displayedColumns = ['nombre', 'descripcion', 'estado', 'acciones'];
  protected readonly $sort = viewChild(MatSort);

  constructor() {
    effect(() => {
      this.dataSource.data = this.categoriaStore.$categorias();
      this.dataSource.sort = this.$sort();
    });
  }

  applyFilter(e: Event){
    this.dataSource.filter = (e.target as HTMLInputElement).value.trim().toLowerCase();
  }

  delete(idCategoria: number){
    this.dialog.open(ConfirmDialogComponent).afterClosed().pipe(
      filter(confirmed => confirmed === true),
      switchMap(() => this.categoriaService.delete(idCategoria))
    ).subscribe(() => {
      this.categoriaStore.reload();
      this.notificationService.notify('Categoría eliminada');
    });
  }
}
