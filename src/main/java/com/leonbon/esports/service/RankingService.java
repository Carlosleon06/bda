package com.leonbon.esports.service;

import com.leonbon.esports.model.Ranking;
import com.leonbon.esports.repository.RankingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RankingService {

    @Autowired
    private RankingRepository rankingRepository;

    public List<Ranking> findAll() {
        return rankingRepository.findAll();
    }

    public Optional<Ranking> findById(String id) {
        return rankingRepository.findById(id);
    }

    public Ranking save(Ranking ranking) {
        return rankingRepository.save(ranking);
    }

    public void deleteById(String id) {
        rankingRepository.deleteById(id);
    }

    public List<Ranking> findByGameId(String gameId) {
        return rankingRepository.findByGameId(gameId);
    }

    public Ranking findByGameIdAndTemporada(String gameId, String temporada) {
        return rankingRepository.findByGameIdAndTemporada(gameId, temporada);
    }
}
