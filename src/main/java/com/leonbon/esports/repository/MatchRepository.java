package com.leonbon.esports.repository;

import com.leonbon.esports.model.Match;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface MatchRepository extends MongoRepository<Match, String> {

    List<Match> findByTorneoId(String torneoId);

    List<Match> findByEstado(String estado);

    List<Match> findByGameId(String gameId);
}
