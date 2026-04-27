package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.List;
import java.util.Map;

@Document(collection = "games")
public class Game {

    @Id
    private String id;

    @Field("nombre")
    private String nombre;

    @Field("categoria")
    private String categoria;

    @Field("sub_genero")
    private String subGenero;

    @Field("desarrollador")
    private String desarrollador;

    @Field("plataformas")
    private List<String> plataformas;

    @Field("icono_url")
    private String iconoUrl;

    @Field("jugadores_por_equipo")
    private int jugadoresPorEquipo;

    @Field("terminologia")
    private Map<String, String> terminologia;

    @Field("tiene_veto_mapas")
    private boolean tieneVetoMapas;

    @Field("mapas_disponibles")
    private List<String> mapasDisponibles;

    @Field("roles_disponibles")
    private List<String> rolesDisponibles;

    @Field("stats_jugador_definidas")
    private List<Map<String, Object>> statsJugadorDefinidas;

    @Field("stats_equipo_definidas")
    private List<Map<String, Object>> statsEquipoDefinidas;

    @Field("activo")
    private boolean activo;

    public Game() {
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

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getSubGenero() {
        return subGenero;
    }

    public void setSubGenero(String subGenero) {
        this.subGenero = subGenero;
    }

    public String getDesarrollador() {
        return desarrollador;
    }

    public void setDesarrollador(String desarrollador) {
        this.desarrollador = desarrollador;
    }

    public List<String> getPlataformas() {
        return plataformas;
    }

    public void setPlataformas(List<String> plataformas) {
        this.plataformas = plataformas;
    }

    public String getIconoUrl() {
        return iconoUrl;
    }

    public void setIconoUrl(String iconoUrl) {
        this.iconoUrl = iconoUrl;
    }

    public int getJugadoresPorEquipo() {
        return jugadoresPorEquipo;
    }

    public void setJugadoresPorEquipo(int jugadoresPorEquipo) {
        this.jugadoresPorEquipo = jugadoresPorEquipo;
    }

    public Map<String, String> getTerminologia() {
        return terminologia;
    }

    public void setTerminologia(Map<String, String> terminologia) {
        this.terminologia = terminologia;
    }

    public boolean isTieneVetoMapas() {
        return tieneVetoMapas;
    }

    public void setTieneVetoMapas(boolean tieneVetoMapas) {
        this.tieneVetoMapas = tieneVetoMapas;
    }

    public List<String> getMapasDisponibles() {
        return mapasDisponibles;
    }

    public void setMapasDisponibles(List<String> mapasDisponibles) {
        this.mapasDisponibles = mapasDisponibles;
    }

    public List<String> getRolesDisponibles() {
        return rolesDisponibles;
    }

    public void setRolesDisponibles(List<String> rolesDisponibles) {
        this.rolesDisponibles = rolesDisponibles;
    }

    public List<Map<String, Object>> getStatsJugadorDefinidas() {
        return statsJugadorDefinidas;
    }

    public void setStatsJugadorDefinidas(List<Map<String, Object>> statsJugadorDefinidas) {
        this.statsJugadorDefinidas = statsJugadorDefinidas;
    }

    public List<Map<String, Object>> getStatsEquipoDefinidas() {
        return statsEquipoDefinidas;
    }

    public void setStatsEquipoDefinidas(List<Map<String, Object>> statsEquipoDefinidas) {
        this.statsEquipoDefinidas = statsEquipoDefinidas;
    }

    public boolean isActivo() {
        return activo;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }
}
