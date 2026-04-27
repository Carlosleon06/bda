package com.leonbon.esports.service;

import com.leonbon.esports.model.Tournament;
import com.leonbon.esports.repository.TournamentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class TournamentService {

    @Autowired
    private TournamentRepository tournamentRepository;

    public List<Tournament> findAll() {
        return tournamentRepository.findAll();
    }

    public Optional<Tournament> findById(String id) {
        return tournamentRepository.findById(id);
    }

    public Tournament save(Tournament tournament) {
        return tournamentRepository.save(tournament);
    }

    public void deleteById(String id) {
        tournamentRepository.deleteById(id);
    }

    public List<Tournament> findByEstado(String estado) {
        return tournamentRepository.findByEstado(estado);
    }

    public List<Tournament> findByGameId(String gameId) {
        return tournamentRepository.findByGameId(gameId);
    }

    public List<Tournament> findByGameIdAndEstado(String gameId, String estado) {
        return tournamentRepository.findByGameIdAndEstado(gameId, estado);
    }

    public List<Tournament> searchByNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            return List.of();
        }
        return tournamentRepository.findByNombreContainingIgnoreCase(nombre.trim());
    }

    public boolean enrollTeam(String tournamentId, String teamId, String teamName) {
        Optional<Tournament> opt = findById(tournamentId);
        if (opt.isEmpty()) return false;

        Tournament tournament = opt.get();
        if (!"inscripciones_abiertas".equals(tournament.getEstado())) return false;

        List<Map<String, Object>> inscritos = tournament.getEquiposInscritos();
        if (inscritos == null) inscritos = new ArrayList<>();

        if (inscritos.size() >= tournament.getMaxEquipos()) return false;

        boolean alreadyEnrolled = inscritos.stream()
                .anyMatch(e -> teamId.equals(e.get("equipo_id")));
        if (alreadyEnrolled) return false;

        Map<String, Object> entry = new HashMap<>();
        entry.put("equipo_id", teamId);
        entry.put("nombre", teamName);
        entry.put("seed", inscritos.size() + 1);
        entry.put("estado", "confirmado");
        inscritos.add(entry);

        tournament.setEquiposInscritos(inscritos);
        tournamentRepository.save(tournament);
        return true;
    }
}
