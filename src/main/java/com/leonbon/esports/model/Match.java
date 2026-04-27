package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;
import java.util.Map;

@Document(collection = "matches")
public class Match {

    @Id
    private String id;

    @Field("torneo_id")
    private String torneoId;

    @Field("torneo_nombre")
    private String torneoNombre;

    @Field("game_id")
    private String gameId;

    @Field("juego")
    private String juego;

    @Field("categoria_juego")
    private String categoriaJuego;

    @Field("sub_genero_juego")
    private String subGeneroJuego;

    @Field("ronda")
    private String ronda;

    @Field("numero_ronda")
    private int numeroRonda;

    @Field("formato")
    private String formato;

    @Field("fecha_programada")
    private Date fechaProgramada;

    @Field("fecha_inicio_real")
    private Date fechaInicioReal;

    @Field("fecha_fin")
    private Date fechaFin;

    @Field("estado")
    private String estado;

    @Field("equipo_local")
    private Map<String, Object> equipoLocal;

    @Field("equipo_visitante")
    private Map<String, Object> equipoVisitante;

    @Field("ganador")
    private Map<String, Object> ganador;

    @Field("subdivisiones")
    private List<Map<String, Object>> subdivisiones;

    @Field("veto_mapas")
    private List<Map<String, Object>> vetoMapas;

    @Field("stream_url")
    private String streamUrl;

    public Match() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTorneoId() {
        return torneoId;
    }

    public void setTorneoId(String torneoId) {
        this.torneoId = torneoId;
    }

    public String getTorneoNombre() {
        return torneoNombre;
    }

    public void setTorneoNombre(String torneoNombre) {
        this.torneoNombre = torneoNombre;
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

    public String getRonda() {
        return ronda;
    }

    public void setRonda(String ronda) {
        this.ronda = ronda;
    }

    public int getNumeroRonda() {
        return numeroRonda;
    }

    public void setNumeroRonda(int numeroRonda) {
        this.numeroRonda = numeroRonda;
    }

    public String getFormato() {
        return formato;
    }

    public void setFormato(String formato) {
        this.formato = formato;
    }

    public Date getFechaProgramada() {
        return fechaProgramada;
    }

    public void setFechaProgramada(Date fechaProgramada) {
        this.fechaProgramada = fechaProgramada;
    }

    public Date getFechaInicioReal() {
        return fechaInicioReal;
    }

    public void setFechaInicioReal(Date fechaInicioReal) {
        this.fechaInicioReal = fechaInicioReal;
    }

    public Date getFechaFin() {
        return fechaFin;
    }

    public void setFechaFin(Date fechaFin) {
        this.fechaFin = fechaFin;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Map<String, Object> getEquipoLocal() {
        return equipoLocal;
    }

    public void setEquipoLocal(Map<String, Object> equipoLocal) {
        this.equipoLocal = equipoLocal;
    }

    public Map<String, Object> getEquipoVisitante() {
        return equipoVisitante;
    }

    public void setEquipoVisitante(Map<String, Object> equipoVisitante) {
        this.equipoVisitante = equipoVisitante;
    }

    public Map<String, Object> getGanador() {
        return ganador;
    }

    public void setGanador(Map<String, Object> ganador) {
        this.ganador = ganador;
    }

    public List<Map<String, Object>> getSubdivisiones() {
        return subdivisiones;
    }

    public void setSubdivisiones(List<Map<String, Object>> subdivisiones) {
        this.subdivisiones = subdivisiones;
    }

    public List<Map<String, Object>> getVetoMapas() {
        return vetoMapas;
    }

    public void setVetoMapas(List<Map<String, Object>> vetoMapas) {
        this.vetoMapas = vetoMapas;
    }

    public String getStreamUrl() {
        return streamUrl;
    }

    public void setStreamUrl(String streamUrl) {
        this.streamUrl = streamUrl;
    }
}
