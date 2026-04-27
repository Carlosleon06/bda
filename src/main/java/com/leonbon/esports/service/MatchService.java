package com.leonbon.esports.service;

import com.leonbon.esports.model.Match;
import com.leonbon.esports.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MatchService {

    @Autowired
    private MatchRepository matchRepository;

    public List<Match> findAll() {
        return matchRepository.findAll();
    }

    public Optional<Match> findById(String id) {
        return matchRepository.findById(id);
    }

    public Match save(Match match) {
        return matchRepository.save(match);
    }

    public void deleteById(String id) {
        matchRepository.deleteById(id);
    }

    public List<Match> findByTorneoId(String torneoId) {
        return matchRepository.findByTorneoId(torneoId);
    }

    public List<Match> findByEstado(String estado) {
        return matchRepository.findByEstado(estado);
    }

    public List<Match> findByGameId(String gameId) {
        return matchRepository.findByGameId(gameId);
    }
}
