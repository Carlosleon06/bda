package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;
import java.util.Map;

@Document(collection = "rankings")
public class Ranking {

    @Id
    private String id;

    @Field("game_id")
    private String gameId;

    @Field("juego")
    private String juego;

    @Field("categoria_juego")
    private String categoriaJuego;

    @Field("sub_genero_juego")
    private String subGeneroJuego;

    @Field("temporada")
    private String temporada;

    @Field("fecha_actualizacion")
    private Date fechaActualizacion;

    @Field("ranking_equipos")
    private List<Map<String, Object>> rankingEquipos;

    @Field("ranking_jugadores")
    private List<Map<String, Object>> rankingJugadores;

    public Ranking() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getGameId() {
        return gameId;
    }

    public void setGameId(String gameId) {
        this.gameId = gameId;
    }

    public String getJuego() {
        return juego;
    }

    public void setJuego(String juego) {
        this.juego = juego;
    }

    public String getCategoriaJuego() {
        return categoriaJuego;
    }

    public void setCategoriaJuego(String categoriaJuego) {
        this.categoriaJuego = categoriaJuego;
    }

    public String getSubGeneroJuego() {
        return subGeneroJuego;
    }

    public void setSubGeneroJuego(String subGeneroJuego) {
        this.subGeneroJuego = subGeneroJuego;
    }

    public String getTemporada() {
        return temporada;
    }

    public void setTemporada(String temporada) {
        this.temporada = temporada;
    }

    public Date getFechaActualizacion() {
        return fechaActualizacion;
    }

    public void setFechaActualizacion(Date fechaActualizacion) {
        this.fechaActualizacion = fechaActualizacion;
    }

    public List<Map<String, Object>> getRankingEquipos() {
        return rankingEquipos;
    }

    public void setRankingEquipos(List<Map<String, Object>> rankingEquipos) {
        this.rankingEquipos = rankingEquipos;
    }

    public List<Map<String, Object>> getRankingJugadores() {
        return rankingJugadores;
    }

    public void setRankingJugadores(List<Map<String, Object>> rankingJugadores) {
        this.rankingJugadores = rankingJugadores;
    }
}
