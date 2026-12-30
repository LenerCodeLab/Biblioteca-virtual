package com.mitocode.dto;

import jakarta.validation.constraints.Email;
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
public class ClienteDTO {

    private Integer idCliente;

    @NotBlank
    @Size(max = 70)
    private String nombres;

    @NotBlank
    @Size(max = 70)
    private String apellidos;

    @NotNull
    @Pattern(regexp = "\\d{10}", message = "debe tener 10 dígitos")
    private String cedula;

    @NotBlank
    @Email
    @Size(max = 100)
    private String email;
}
