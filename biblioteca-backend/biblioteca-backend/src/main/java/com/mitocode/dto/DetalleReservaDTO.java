package com.mitocode.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DetalleReservaDTO {

    private Integer idDetalleReserva;

    @NotNull
    private Integer idLibro;

    // Solo lectura
    private String tituloLibro;
}
