package com.mitocode.controller;

import com.mitocode.dto.ReservaDTO;
import com.mitocode.model.Reserva;
import com.mitocode.service.IReservaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/v1/reservas")
@RequiredArgsConstructor
public class ReservaController {

    private final IReservaService service;
    private final ModelMapper mapper;

    @GetMapping
    public ResponseEntity<List<ReservaDTO>> findAll() throws Exception {
        List<ReservaDTO> list = service.findAll().stream().map(this::convertToDto).toList();

        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReservaDTO> findById(@PathVariable Integer id) throws Exception {
        return ResponseEntity.ok(this.convertToDto(service.findById(id)));
    }

    @PostMapping
    public ResponseEntity<Void> save(@Valid @RequestBody ReservaDTO dto) throws Exception {
        Reserva obj = service.save(this.convertToEntity(dto));
        URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(obj.getIdReserva()).toUri();

        return ResponseEntity.created(location).build();
    }

    @GetMapping("/cliente/{idCliente}")
    public ResponseEntity<List<ReservaDTO>> findByCliente(@PathVariable Integer idCliente) {
        List<ReservaDTO> list = service.findByCliente(idCliente).stream().map(this::convertToDto).toList();

        return ResponseEntity.ok(list);
    }

    private Reserva convertToEntity(ReservaDTO dto) {
        return mapper.map(dto, Reserva.class);
    }

    private ReservaDTO convertToDto(Reserva reserva) {
        return mapper.map(reserva, ReservaDTO.class);
    }
}
