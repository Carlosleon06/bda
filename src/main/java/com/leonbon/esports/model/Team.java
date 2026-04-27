package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;
import java.util.Map;

@Document(collection = "teams")
public class Team {

    @Id
    private String id;

    @Field("nombre")
    private String nombre;

    @Field("tag")
    private String tag;

    @Field("logo_url")
    private String logoUrl;

    @Field("region")
    private String region;

    @Field("pais_origen")
    private String paisOrigen;

    @Field("fecha_fundacion")
    private Date fechaFundacion;

    @Field("descripcion")
    private String descripcion;

    @Field("juegos_activos")
    private List<Map<String, Object>> juegosActivos;

    @Field("capitan")
    private Map<String, Object> capitan;

    @Field("coach")
    private Map<String, Object> coach;

    @Field("roster_actual")
    private List<Map<String, Object>> rosterActual;

    @Field("trofeos")
    private List<Map<String, Object>> trofeos;

    @Field("historial_torneos")
    private List<Map<String, Object>> historialTorneos;

    @Field("estadisticas_equipo")
    private Map<String, Object> estadisticasEquipo;

    @Field("redes_sociales")
    private Map<String, String> redesSociales;

    @Field("activo")
    private boolean activo;

    public Team() {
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

    public String getTag() {
        return tag;
    }

    public void setTag(String tag) {
        this.tag = tag;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getPaisOrigen() {
        return paisOrigen;
    }

    public void setPaisOrigen(String paisOrigen) {
        this.paisOrigen = paisOrigen;
    }

    public Date getFechaFundacion() {
        return fechaFundacion;
    }

    public void setFechaFundacion(Date fechaFundacion) {
        this.fechaFundacion = fechaFundacion;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public List<Map<String, Object>> getJuegosActivos() {
        return juegosActivos;
    }

    public void setJuegosActivos(List<Map<String, Object>> juegosActivos) {
        this.juegosActivos = juegosActivos;
    }

    public Map<String, Object> getCapitan() {
        return capitan;
    }

    public void setCapitan(Map<String, Object> capitan) {
        this.capitan = capitan;
    }

    public Map<String, Object> getCoach() {
        return coach;
    }

    public void setCoach(Map<String, Object> coach) {
        this.coach = coach;
    }

    public List<Map<String, Object>> getRosterActual() {
        return rosterActual;
    }

    public void setRosterActual(List<Map<String, Object>> rosterActual) {
        this.rosterActual = rosterActual;
    }

    public List<Map<String, Object>> getTrofeos() {
        return trofeos;
    }

    public void setTrofeos(List<Map<String, Object>> trofeos) {
        this.trofeos = trofeos;
    }

    public List<Map<String, Object>> getHistorialTorneos() {
        return historialTorneos;
    }

    public void setHistorialTorneos(List<Map<String, Object>> historialTorneos) {
        this.historialTorneos = historialTorneos;
    }

    public Map<String, Object> getEstadisticasEquipo() {
        return estadisticasEquipo;
    }

    public void setEstadisticasEquipo(Map<String, Object> estadisticasEquipo) {
        this.estadisticasEquipo = estadisticasEquipo;
    }

    public Map<String, String> getRedesSociales() {
        return redesSociales;
    }

    public void setRedesSociales(Map<String, String> redesSociales) {
        this.redesSociales = redesSociales;
    }

    public boolean isActivo() {
        return activo;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }
}
