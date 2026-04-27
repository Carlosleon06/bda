package com.leonbon.esports.service;

import com.leonbon.esports.model.Player;
import com.leonbon.esports.repository.PlayerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    public List<Player> findAll() {
        return playerRepository.findAll();
    }

    public Optional<Player> findById(String id) {
        return playerRepository.findById(id);
    }

    public Player save(Player player) {
        return playerRepository.save(player);
    }

    public void deleteById(String id) {
        playerRepository.deleteById(id);
    }

    public Player findByGamertag(String gamertag) {
        return playerRepository.findByGamertag(gamertag);
    }

    public Player findByEmail(String email) {
        return playerRepository.findByEmail(email);
    }

    public List<Player> findByPais(String pais) {
        return playerRepository.findByPais(pais);
    }

    public List<Player> findByActivo(boolean activo) {
        return playerRepository.findByActivo(activo);
    }

    public List<Player> searchByGamertag(String gamertag) {
        if (gamertag == null || gamertag.isBlank()) {
            return List.of();
        }
        return playerRepository.findByGamertagContainingIgnoreCase(gamertag.trim());
    }

    public List<Player> findByGameId(String gameId) {
        return playerRepository.findByJuegoPrincipalGameId(gameId);
    }
}
