package com.mitocode.service.impl;

import com.mitocode.model.Categoria;
import com.mitocode.repo.ICategoriaRepo;
import com.mitocode.repo.IGenericRepo;
import com.mitocode.service.ICategoriaService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CategoriaServiceImpl extends CRUDImpl<Categoria, Integer> implements ICategoriaService {

    private final ICategoriaRepo repo;

    @Override
    protected IGenericRepo<Categoria, Integer> getRepo() {
        return repo;
    }
}
