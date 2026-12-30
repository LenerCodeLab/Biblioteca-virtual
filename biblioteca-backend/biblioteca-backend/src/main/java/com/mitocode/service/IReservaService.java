package com.mitocode.service;

import com.mitocode.model.Reserva;

import java.util.List;

public interface IReservaService extends ICRUD<Reserva, Integer> {

    List<Reserva> findByCliente(Integer idCliente);
}
