package com.leonbon.esports.repository;

import com.leonbon.esports.model.Ranking;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface RankingRepository extends MongoRepository<Ranking, String> {

    List<Ranking> findByGameId(String gameId);

    Ranking findByGameIdAndTemporada(String gameId, String temporada);
}
