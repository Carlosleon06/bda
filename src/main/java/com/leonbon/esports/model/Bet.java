package com.leonbon.esports.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;

import java.util.Date;
import java.util.Map;

@Document(collection = "bets")
public class Bet {

    @Id
    private String id;

    @Field("usuario_id")
    private String usuarioId;

    @Field("username")
    private String username;

    @Field("torneo_id")
    private String torneoId;

    @Field("torneo_nombre")
    private String torneoNombre;

    @Field("partida_id")
    private String partidaId;

    @Field("descripcion_partida")
    private String descripcionPartida;

    @Field("juego")
    private String juego;

    @Field("tipo_apuesta")
    private String tipoApuesta;

    @Field("seleccion")
    private Map<String, Object> seleccion;

    @Field("cuota")
    private double cuota;

    @Field("monedas_apostadas")
    private int monedasApostadas;

    @Field("ganancia_potencial")
    private double gananciaPotencial;

    @Field("estado")
    private String estado;

    @Field("monedas_ganadas")
    private double monedasGanadas;

    @Field("fecha_apuesta")
    private Date fechaApuesta;

    @Field("fecha_resolucion")
    private Date fechaResolucion;

    public Bet() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(String usuarioId) {
        this.usuarioId = usuarioId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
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

    public String getPartidaId() {
        return partidaId;
    }

    public void setPartidaId(String partidaId) {
        this.partidaId = partidaId;
    }

    public String getDescripcionPartida() {
        return descripcionPartida;
    }

    public void setDescripcionPartida(String descripcionPartida) {
        this.descripcionPartida = descripcionPartida;
    }

    public String getJuego() {
        return juego;
    }

    public void setJuego(String juego) {
        this.juego = juego;
    }

    public String getTipoApuesta() {
        return tipoApuesta;
    }

    public void setTipoApuesta(String tipoApuesta) {
        this.tipoApuesta = tipoApuesta;
    }

    public Map<String, Object> getSeleccion() {
        return seleccion;
    }

    public void setSeleccion(Map<String, Object> seleccion) {
        this.seleccion = seleccion;
    }

    public double getCuota() {
        return cuota;
    }

    public void setCuota(double cuota) {
        this.cuota = cuota;
    }

    public int getMonedasApostadas() {
        return monedasApostadas;
    }

    public void setMonedasApostadas(int monedasApostadas) {
        this.monedasApostadas = monedasApostadas;
    }

    public double getGananciaPotencial() {
        return gananciaPotencial;
    }

    public void setGananciaPotencial(double gananciaPotencial) {
        this.gananciaPotencial = gananciaPotencial;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public double getMonedasGanadas() {
        return monedasGanadas;
    }

    public void setMonedasGanadas(double monedasGanadas) {
        this.monedasGanadas = monedasGanadas;
    }

    public Date getFechaApuesta() {
        return fechaApuesta;
    }

    public void setFechaApuesta(Date fechaApuesta) {
        this.fechaApuesta = fechaApuesta;
    }

    public Date getFechaResolucion() {
        return fechaResolucion;
    }

    public void setFechaResolucion(Date fechaResolucion) {
        this.fechaResolucion = fechaResolucion;
    }
}
