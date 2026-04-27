package com.leonbon.esports.repository;

import com.leonbon.esports.model.Team;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;

public interface TeamRepository extends MongoRepository<Team, String> {

    Team findByNombre(String nombre);

    Team findByTag(String tag);

    List<Team> findByRegion(String region);

    List<Team> findByActivo(boolean activo);

    List<Team> findByNombreContainingIgnoreCase(String nombre);

    @Query("{ 'juegos_activos.game_id': ObjectId(?0) }")
    List<Team> findByJuegosActivosGameId(String gameId);
}
