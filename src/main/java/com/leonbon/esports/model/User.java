package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.List;
import java.util.Map;

@Document(collection = "users")
public class User {

    @Id
    private String id;

    @Field("username")
    private String username;

    @Field("email")
    private String email;

    @Field("password_hash")
    private String passwordHash;

    @Field("nombre")
    private String nombre;

    @Field("avatar_url")
    private String avatarUrl;

    @Field("rol")
    private String rol;

    @Field("pais")
    private String pais;

    @Field("fecha_registro")
    private Date fechaRegistro;

    @Field("monedas_virtuales")
    private Map<String, Object> monedasVirtuales;

    @Field("jugador_vinculado_id")
    private String jugadorVinculadoId;

    @Field("torneos_organizados")
    private List<String> torneosOrganizados;

    @Field("preferencias")
    private Map<String, Object> preferencias;

    @Field("activo")
    private boolean activo;

    public User() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPasswordHash() {
        return passwordHash;
    }

    public void setPasswordHash(String passwordHash) {
        this.passwordHash = passwordHash;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getAvatarUrl() {
        return avatarUrl;
    }

    public void setAvatarUrl(String avatarUrl) {
        this.avatarUrl = avatarUrl;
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

    public Date getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(Date fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }

    public Map<String, Object> getMonedasVirtuales() {
        return monedasVirtuales;
    }

    public void setMonedasVirtuales(Map<String, Object> monedasVirtuales) {
        this.monedasVirtuales = monedasVirtuales;
    }

    public String getJugadorVinculadoId() {
        return jugadorVinculadoId;
    }

    public void setJugadorVinculadoId(String jugadorVinculadoId) {
        this.jugadorVinculadoId = jugadorVinculadoId;
    }

    public List<String> getTorneosOrganizados() {
        return torneosOrganizados;
    }

    public void setTorneosOrganizados(List<String> torneosOrganizados) {
        this.torneosOrganizados = torneosOrganizados;
    }

    public Map<String, Object> getPreferencias() {
        return preferencias;
    }

    public void setPreferencias(Map<String, Object> preferencias) {
        this.preferencias = preferencias;
    }

    public boolean isActivo() {
        return activo;
    }

    public void setActivo(boolean activo) {
        this.activo = activo;
    }
}
