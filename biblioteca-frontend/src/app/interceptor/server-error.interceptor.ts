import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

// Muestra el mensaje de error que envia el backend (CustomErrorTemplate)
export const serverErrorInterceptor: HttpInterceptorFn = (req, next) => {
    const notificationService = inject(NotificationService);

    return next(req).pipe(
        catchError((err: HttpErrorResponse) => {
            notificationService.notify(err.error?.message ?? 'No se pudo conectar con el servidor');
            return throwError(() => err);
        })
    );
};
