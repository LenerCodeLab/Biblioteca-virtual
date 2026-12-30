package com.mitocode.service.impl;

import com.mitocode.exception.LibroNoDisponibleException;
import com.mitocode.model.DetalleReserva;
import com.mitocode.model.Libro;
import com.mitocode.model.Reserva;
import com.mitocode.repo.IGenericRepo;
import com.mitocode.repo.IReservaRepo;
import com.mitocode.service.IClienteService;
import com.mitocode.service.ILibroService;
import com.mitocode.service.IReservaService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReservaServiceImpl extends CRUDImpl<Reserva, Integer> implements IReservaService {

    private final IReservaRepo repo;
    private final IClienteService clienteService;
    private final ILibroService libroService;

    @Override
    protected IGenericRepo<Reserva, Integer> getRepo() {
        return repo;
    }

    // Reserva, detalles y libros se guardan juntos: si algo falla, no se guarda nada
    @Transactional(rollbackFor = Exception.class)
    @Override
    public Reserva save(Reserva reserva) throws Exception {
        reserva.setFechaReserva(LocalDateTime.now());
        reserva.setCliente(clienteService.findById(reserva.getCliente().getIdCliente()));

        for (DetalleReserva detalle : reserva.getDetalleReserva()) {
            Libro libro = libroService.findById(detalle.getLibro().getIdLibro());
            if (!libro.getDisponible()) {
                throw new LibroNoDisponibleException("El libro no está disponible: " + libro.getTitulo());
            }
            libro.setDisponible(false);
            detalle.setLibro(libro);
            detalle.setReserva(reserva);
        }

        return repo.save(reserva);
    }

    @Override
    public List<Reserva> findByCliente(Integer idCliente) {
        return repo.findByClienteIdCliente(idCliente);
    }
}
