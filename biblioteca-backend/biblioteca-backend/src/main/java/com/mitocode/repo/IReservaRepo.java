package com.mitocode.repo;

import com.mitocode.model.Reserva;

import java.util.List;

public interface IReservaRepo extends IGenericRepo<Reserva, Integer> {

    List<Reserva> findByClienteIdCliente(Integer idCliente);
}
