package com.mitocode.controller;

import com.mitocode.dto.LibroDTO;
import com.mitocode.model.Libro;
import com.mitocode.service.ILibroService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/v1/libros")
@RequiredArgsConstructor
public class LibroController {

    private final ILibroService service;
    private final ModelMapper mapper;

    @GetMapping
    public ResponseEntity<List<LibroDTO>> findAll() throws Exception {
        List<LibroDTO> list = service.findAll().stream().map(this::convertToDto).toList();

        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LibroDTO> findById(@PathVariable Integer id) throws Exception {
        return ResponseEntity.ok(this.convertToDto(service.findById(id)));
    }

    @PostMapping
    public ResponseEntity<Void> save(@Valid @RequestBody LibroDTO dto) throws Exception {
        Libro obj = service.save(this.convertToEntity(dto));
        URI location = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(obj.getIdLibro()).toUri();

        return ResponseEntity.created(location).build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<LibroDTO> update(@PathVariable Integer id, @Valid @RequestBody LibroDTO dto) throws Exception {
        Libro obj = service.update(id, this.convertToEntity(dto));

        return ResponseEntity.ok(this.convertToDto(obj));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) throws Exception {
        service.delete(id);

        return ResponseEntity.noContent().build();
    }

    private Libro convertToEntity(LibroDTO dto) {
        return mapper.map(dto, Libro.class);
    }

    private LibroDTO convertToDto(Libro libro) {
        return mapper.map(libro, LibroDTO.class);
    }
}
