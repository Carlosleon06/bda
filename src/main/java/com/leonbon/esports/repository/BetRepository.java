package com.leonbon.esports.repository;

import com.leonbon.esports.model.Bet;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface BetRepository extends MongoRepository<Bet, String> {

    List<Bet> findByUsuarioId(String usuarioId);

    List<Bet> findByPartidaId(String partidaId);

    List<Bet> findByEstado(String estado);

    List<Bet> findByUsuarioIdAndEstado(String usuarioId, String estado);
}
