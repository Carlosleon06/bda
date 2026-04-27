package com.leonbon.esports.service;

import com.leonbon.esports.model.Game;
import com.leonbon.esports.repository.GameRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class GameService {

    @Autowired
    private GameRepository gameRepository;

    public List<Game> findAll() {
        return gameRepository.findAll();
    }

    public Optional<Game> findById(String id) {
        return gameRepository.findById(id);
    }

    public Game save(Game game) {
        return gameRepository.save(game);
    }

    public void deleteById(String id) {
        gameRepository.deleteById(id);
    }

    public List<Game> findByCategoria(String categoria) {
        return gameRepository.findByCategoria(categoria);
    }

    public List<Game> findByCategoriaAndSubGenero(String categoria, String subGenero) {
        return gameRepository.findByCategoriaAndSubGenero(categoria, subGenero);
    }

    public List<Game> findByActivo(boolean activo) {
        return gameRepository.findByActivo(activo);
    }

    public Game findByNombre(String nombre) {
        return gameRepository.findByNombre(nombre);
    }

    public List<Game> searchByNombre(String nombre) {
        if (nombre == null || nombre.isBlank()) {
            return List.of();
        }
        return gameRepository.findByNombreContainingIgnoreCase(nombre.trim());
    }
}
