import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MatButtonModule, RouterLink],
  selector: 'app-not-404',
  template: `
    <section class="not-404">
      <h1>Página no encontrada</h1>
      <a mat-flat-button routerLink="/">Ir al inicio</a>
    </section>
  `,
  styles: `.not-404 { padding: 16px; }`,
})
export class Not404Component {}
