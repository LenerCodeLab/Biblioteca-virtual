package com.mitocode.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ReservaDTO {

    private Integer idReserva;

    // Solo lectura: la asigna el servidor al registrar
    private LocalDateTime fechaReserva;

    @NotNull
    private Integer idCliente;

    // Solo lectura
    private String nombresCliente;
    private String apellidosCliente;

    @NotEmpty
    @Valid
    private List<DetalleReservaDTO> detalleReserva;
}
