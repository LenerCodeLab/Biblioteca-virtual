import { inject, Service } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Service()
export class NotificationService {

    private readonly snackBar = inject(MatSnackBar);

    notify(message: string){
        this.snackBar.open(message, 'Cerrar', { duration: 4000 });
    }
}
