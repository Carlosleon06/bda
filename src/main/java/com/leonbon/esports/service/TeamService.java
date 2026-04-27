package com.leonbon.esports.service;

import com.leonbon.esports.model.Team;
import com.leonbon.esports.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeamService {

    @Autowired
    private TeamRepository teamRepository;

    public List<Team> findAll() {
        return teamRepository.findAll();
    }

    public Optional<Team> findById(String id) {
        return teamRepository.findById(id);
    }

    public Team save(Team team) {
        return teamRepository.save(team);
    }

    public void deleteById(String id) {
        teamRepository.deleteById(id);
    }

    public Team findByNombre(String nombre) {
        return teamRepository.findByNombre(nombre);
    }

    public Team findByTag(String tag) {
        return teamRepository.findByTag(tag);
    }

    public List<Team> findByRegion(String region) {
        return teamRepository.findByRegion(region);
    }

    public List<Team> findByActivo(boolean activo) {
        return teamRepository.findByActivo(activo);
    }

    public List<Team> searchByNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            return List.of();
        }
        return teamRepository.findByNombreContainingIgnoreCase(nombre.trim());
    }

    public List<Team> findByGameId(String gameId) {
        return teamRepository.findByJuegosActivosGameId(gameId);
    }
}
