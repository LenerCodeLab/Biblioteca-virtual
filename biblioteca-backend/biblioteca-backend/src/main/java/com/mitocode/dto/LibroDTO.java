package com.mitocode.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LibroDTO {

    private Integer idLibro;

    @NotBlank
    @Size(max = 150)
    private String titulo;

    @NotBlank
    @Size(max = 100)
    private String autor;

    @NotNull
    @Pattern(regexp = "\\d{13}", message = "debe tener 13 dígitos")
    private String isbn;

    @NotNull
    private Boolean disponible;

    @NotNull
    private Integer idCategoria;

    // Solo lectura
    private String nombreCategoria;
}
