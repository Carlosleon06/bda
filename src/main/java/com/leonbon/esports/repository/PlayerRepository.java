package com.leonbon.esports.repository;

import com.leonbon.esports.model.Player;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.util.List;

public interface PlayerRepository extends MongoRepository<Player, String> {

    Player findByGamertag(String gamertag);

    Player findByEmail(String email);

    List<Player> findByPais(String pais);

    List<Player> findByActivo(boolean activo);

    List<Player> findByGamertagContainingIgnoreCase(String gamertag);

    @Query("{ 'juego_principal.game_id': ObjectId(?0) }")
    List<Player> findByJuegoPrincipalGameId(String gameId);
}
