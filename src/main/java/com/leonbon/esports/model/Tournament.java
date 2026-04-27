package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.List;
import java.util.Map;

@Document(collection = "tournaments")
public class Tournament {

    @Id
    private String id;

    @Field("nombre")
    private String nombre;

    @Field("game_id")
    private String gameId;

    @Field("juego")
    private String juego;

    @Field("categoria_juego")
    private String categoriaJuego;

    @Field("sub_genero_juego")
    private String subGeneroJuego;

    @Field("descripcion")
    private String descripcion;

    @Field("organizador")
    private Map<String, Object> organizador;

    @Field("formato_torneo")
    private String formatoTorneo;

    @Field("formato_partidas")
    private String formatoPartidas;

    @Field("max_equipos")
    private int maxEquipos;

    @Field("min_equipos")
    private int minEquipos;

    @Field("estado")
    private String estado;

    @Field("fechas")
    private Map<String, Object> fechas;

    @Field("premio_total")
    private double premioTotal;

    @Field("moneda")
    private String moneda;

    @Field("distribucion_premios")
    private List<Map<String, Object>> distribucionPremios;

    @Field("reglas")
    private Map<String, Object> reglas;

    @Field("requisitos_elegibilidad")
    private Map<String, Object> requisitosElegibilidad;

    @Field("equipos_inscritos")
    private List<Map<String, Object>> equiposInscritos;

    @Field("bracket")
    private Map<String, Object> bracket;

    @Field("clasificacion_final")
    private List<Map<String, Object>> clasificacionFinal;

    @Field("sponsors")
    private List<Map<String, Object>> sponsors;

    @Field("streams")
    private List<Map<String, Object>> streams;

    public Tournament() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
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

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public Map<String, Object> getOrganizador() {
        return organizador;
    }

    public void setOrganizador(Map<String, Object> organizador) {
        this.organizador = organizador;
    }

    public String getFormatoTorneo() {
        return formatoTorneo;
    }

    public void setFormatoTorneo(String formatoTorneo) {
        this.formatoTorneo = formatoTorneo;
    }

    public String getFormatoPartidas() {
        return formatoPartidas;
    }

    public void setFormatoPartidas(String formatoPartidas) {
        this.formatoPartidas = formatoPartidas;
    }

    public int getMaxEquipos() {
        return maxEquipos;
    }

    public void setMaxEquipos(int maxEquipos) {
        this.maxEquipos = maxEquipos;
    }

    public int getMinEquipos() {
        return minEquipos;
    }

    public void setMinEquipos(int minEquipos) {
        this.minEquipos = minEquipos;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public Map<String, Object> getFechas() {
        return fechas;
    }

    public void setFechas(Map<String, Object> fechas) {
        this.fechas = fechas;
    }

    public double getPremioTotal() {
        return premioTotal;
    }

    public void setPremioTotal(double premioTotal) {
        this.premioTotal = premioTotal;
    }

    public String getMoneda() {
        return moneda;
    }

    public void setMoneda(String moneda) {
        this.moneda = moneda;
    }

    public List<Map<String, Object>> getDistribucionPremios() {
        return distribucionPremios;
    }

    public void setDistribucionPremios(List<Map<String, Object>> distribucionPremios) {
        this.distribucionPremios = distribucionPremios;
    }

    public Map<String, Object> getReglas() {
        return reglas;
    }

    public void setReglas(Map<String, Object> reglas) {
        this.reglas = reglas;
    }

    public Map<String, Object> getRequisitosElegibilidad() {
        return requisitosElegibilidad;
    }

    public void setRequisitosElegibilidad(Map<String, Object> requisitosElegibilidad) {
        this.requisitosElegibilidad = requisitosElegibilidad;
    }

    public List<Map<String, Object>> getEquiposInscritos() {
        return equiposInscritos;
    }

    public void setEquiposInscritos(List<Map<String, Object>> equiposInscritos) {
        this.equiposInscritos = equiposInscritos;
    }

    public Map<String, Object> getBracket() {
        return bracket;
    }

    public void setBracket(Map<String, Object> bracket) {
        this.bracket = bracket;
    }

    public List<Map<String, Object>> getClasificacionFinal() {
        return clasificacionFinal;
    }

    public void setClasificacionFinal(List<Map<String, Object>> clasificacionFinal) {
        this.clasificacionFinal = clasificacionFinal;
    }

    public List<Map<String, Object>> getSponsors() {
        return sponsors;
    }

    public void setSponsors(List<Map<String, Object>> sponsors) {
        this.sponsors = sponsors;
    }

    public List<Map<String, Object>> getStreams() {
        return streams;
    }

    public void setStreams(List<Map<String, Object>> streams) {
        this.streams = streams;
    }
}
