package com.mitocode.config;

import com.mitocode.dto.DetalleReservaDTO;
import com.mitocode.dto.LibroDTO;
import com.mitocode.dto.ReservaDTO;
import com.mitocode.model.DetalleReserva;
import com.mitocode.model.Libro;
import com.mitocode.model.Reserva;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class MapperConfig {

    @Bean
    public ModelMapper mapper() {
        ModelMapper mapper = new ModelMapper();
        // Solo se copian los campos con el mismo nombre; las relaciones se indican abajo
        mapper.getConfiguration().setMatchingStrategy(MatchingStrategies.STRICT);

        //ESCRITURA POST PUT
        mapper.createTypeMap(LibroDTO.class, Libro.class)
                .addMappings(m -> m.<Integer>map(LibroDTO::getIdCategoria, (dest, v) -> dest.getCategoria().setIdCategoria(v)));
        mapper.createTypeMap(ReservaDTO.class, Reserva.class)
                .addMappings(m -> m.<Integer>map(ReservaDTO::getIdCliente, (dest, v) -> dest.getCliente().setIdCliente(v)));
        mapper.createTypeMap(DetalleReservaDTO.class, DetalleReserva.class)
                .addMappings(m -> m.<Integer>map(DetalleReservaDTO::getIdLibro, (dest, v) -> dest.getLibro().setIdLibro(v)));

        //LECTURA GET
        mapper.createTypeMap(Libro.class, LibroDTO.class)
                .addMapping(src -> src.getCategoria().getIdCategoria(), LibroDTO::setIdCategoria)
                .addMapping(src -> src.getCategoria().getNombre(), LibroDTO::setNombreCategoria);
        mapper.createTypeMap(Reserva.class, ReservaDTO.class)
                .addMapping(src -> src.getCliente().getIdCliente(), ReservaDTO::setIdCliente)
                .addMapping(src -> src.getCliente().getNombres(), ReservaDTO::setNombresCliente)
                .addMapping(src -> src.getCliente().getApellidos(), ReservaDTO::setApellidosCliente);
        mapper.createTypeMap(DetalleReserva.class, DetalleReservaDTO.class)
                .addMapping(src -> src.getLibro().getIdLibro(), DetalleReservaDTO::setIdLibro)
                .addMapping(src -> src.getLibro().getTitulo(), DetalleReservaDTO::setTituloLibro);

        return mapper;
    }
}
