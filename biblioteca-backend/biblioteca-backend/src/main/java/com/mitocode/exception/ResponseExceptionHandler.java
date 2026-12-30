package com.mitocode.exception;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.orm.ObjectRetrievalFailureException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import java.time.LocalDateTime;
import java.util.stream.Collectors;

@RestControllerAdvice
public class ResponseExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<CustomErrorTemplate> handleDefaultExceptions(Exception ex, WebRequest request) {
        return this.buildError(HttpStatus.INTERNAL_SERVER_ERROR, ex.getMessage(), request);
    }

    // Id inexistente, relación a un id inexistente o URL inexistente
    @ExceptionHandler({ModelNotFoundException.class, ObjectRetrievalFailureException.class, NoResourceFoundException.class})
    public ResponseEntity<CustomErrorTemplate> handleNotFoundExceptions(Exception ex, WebRequest request) {
        return this.buildError(HttpStatus.NOT_FOUND, ex.getMessage(), request);
    }

    @ExceptionHandler(LibroNoDisponibleException.class)
    public ResponseEntity<CustomErrorTemplate> handleLibroNoDisponibleException(LibroNoDisponibleException ex, WebRequest request) {
        return this.buildError(HttpStatus.CONFLICT, ex.getMessage(), request);
    }

    // Errores de @Valid
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<CustomErrorTemplate> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex, WebRequest request) {
        String message = ex.getBindingResult().getFieldErrors().stream()
                .map(e -> e.getField() + ": " + e.getDefaultMessage())
                .collect(Collectors.joining(", "));

        return this.buildError(HttpStatus.BAD_REQUEST, message, request);
    }

    // JSON mal formado o id de la URL que no es un número
    @ExceptionHandler({HttpMessageNotReadableException.class, MethodArgumentTypeMismatchException.class})
    public ResponseEntity<CustomErrorTemplate> handleBadRequestExceptions(Exception ex, WebRequest request) {
        return this.buildError(HttpStatus.BAD_REQUEST, "La solicitud no es válida", request);
    }

    // Llave foránea en uso o inexistente, o valor único repetido (cédula, ISBN)
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<CustomErrorTemplate> handleDataIntegrityViolationException(DataIntegrityViolationException ex, WebRequest request) {
        return this.buildError(HttpStatus.CONFLICT, "El registro está en uso, tiene un dato repetido o usa una relación que no existe", request);
    }

    private ResponseEntity<CustomErrorTemplate> buildError(HttpStatus status, String message, WebRequest request) {
        return ResponseEntity.status(status).body(new CustomErrorTemplate(LocalDateTime.now(), message, request.getDescription(false)));
    }
}
