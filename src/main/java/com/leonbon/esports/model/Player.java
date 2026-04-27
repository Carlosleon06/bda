package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;
import java.util.Map;

@Document(collection = "players")
public class Player {

    @Id
    private String id;

    @Field("gamertag")
    private String gamertag;

    @Field("nombre_real")
    private String nombreReal;

    @Field("email")
    private String email;

    @Field("avatar_url")
    private String avatarUrl;

    @Field("juego_principal")
    private Map<String, Object> juegoPrincipal;

    @Field("rol")
    private String rol;

    @Field("pais")
    private String pais;

    @Field("rango_actual")
    private String rangoActual;

    @Field("fecha_nacimiento")
    private Date fechaNacimiento;

    @Field("fecha_registro")
    private Date fechaRegistro;

    @Field("equipo_actual")
    private Map<String, Object> equipoActual;

    @Field("historial_equipos")
    private List<Map<String, Object>> historialEquipos;

    @Field("estadisticas_por_juego")
    private List<Map<String, Object>> estadisticasPorJuego;

    @Field("logros")
    private List<Map<String, Object>> logros;

    @Field("redes_sociales")
    private Map<String, String> redesSociales;

    @Field("activo")
    private boolean activo;

    public Player() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getGamertag() {
        return gamertag;
    }

    public void setGamertag(String gamertag) {
        this.gamertag = gamertag;
    }

    public String getNombreReal() {
        return nombreReal;
    }

    public void setNombreReal(String nombreReal) {
        this.nombreReal = nombreReal;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getAvatarUrl() {
        return avatarUrl;
    }

    public void setAvatarUrl(String avatarUrl) {
        this.avatarUrl = avatarUrl;
    }

    public Map<String, Object> getJuegoPrincipal() {
        return juegoPrincipal;
    }

    public void setJuegoPrincipal(Map<String, Object> juegoPrincipal) {
        this.juegoPrincipal = juegoPrincipal;
    }

    public String getRol() {
        return rol;
    }

    public void setRol(String rol) {
        this.rol = rol;
    }

    public String getPais() {
        return pais;
    }

    public void setPais(String pais) {
        this.pais = pais;
    }

    public String getRangoActual() {
        return rangoActual;
    }

    public void setRangoActual(String rangoActual) {
        this.rangoActual = rangoActual;
    }

    public Date getFechaNacimiento() {
        return fechaNacimiento;
    }

    public void setFechaNacimiento(Date fechaNacimiento) {
        this.fechaNacimiento = fechaNacimiento;
    }

    public Date getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(Date fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }

    public Map<String, Object> getEquipoActual() {
        return equipoActual;
    }

    public void setEquipoActual(Map<String, Object> equipoActual) {
        this.equipoActual = equipoActual;
    }

    public List<Map<String, Object>> getHistorialEquipos() {
        return historialEquipos;
    }

    public void setHistorialEquipos(List<Map<String, Object>> historialEquipos) {
        this.historialEquipos = historialEquipos;
    }

    public List<Map<String, Object>> getEstadisticasPorJuego() {
        return estadisticasPorJuego;
    }

    public void setEstadisticasPorJuego(List<Map<String, Object>> estadisticasPorJuego) {
        this.estadisticasPorJuego = estadisticasPorJuego;
    }

    public List<Map<String, Object>> getLogros() {
        return logros;
    }

    public void setLogros(List<Map<String, Object>> logros) {
        this.logros = logros;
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
