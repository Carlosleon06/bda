package com.leonbon.esports.repository;

import com.leonbon.esports.model.Game;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface GameRepository extends MongoRepository<Game, String> {

    List<Game> findByCategoria(String categoria);

    List<Game> findByCategoriaAndSubGenero(String categoria, String subGenero);

    List<Game> findByActivo(boolean activo);

    Game findByNombre(String nombre);

    List<Game> findByNombreContainingIgnoreCase(String nombre);
}
