package com.leonbon.esports.repository;

import com.leonbon.esports.model.Tournament;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface TournamentRepository extends MongoRepository<Tournament, String> {

    List<Tournament> findByEstado(String estado);

    List<Tournament> findByGameId(String gameId);

    List<Tournament> findByGameIdAndEstado(String gameId, String estado);

    List<Tournament> findByNombreContainingIgnoreCase(String nombre);
}
