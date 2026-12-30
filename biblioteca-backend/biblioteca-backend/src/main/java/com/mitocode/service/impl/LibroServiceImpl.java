package com.mitocode.service.impl;

import com.mitocode.model.Libro;
import com.mitocode.repo.ILibroRepo;
import com.mitocode.repo.IGenericRepo;
import com.mitocode.service.ILibroService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LibroServiceImpl extends CRUDImpl<Libro, Integer> implements ILibroService {

    private final ILibroRepo repo;

    @Override
    protected IGenericRepo<Libro, Integer> getRepo() {
        return repo;
    }
}
