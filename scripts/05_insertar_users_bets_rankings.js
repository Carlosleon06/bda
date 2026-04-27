// ============================================================
// SCRIPT 05: Insertar usuarios, apuestas y rankings
// Plataforma de Torneos E-Sports LEON BON
// ============================================================

use("esports_leon_bon");

// ========================
// USUARIOS (5 usuarios)
// ========================

db.users.insertMany([
  {
    _id: ObjectId("6650e0000000000000000001"),
    username: "esports_mexico_org",
    email: "admin@esportsmexico.org",
    password_hash: "$2b$12$OrganizadorHash001",
    nombre: "ESports México Org",
    avatar_url: "/avatars/esportsmx.png",
    rol: "organizador",
    pais: "México",
    fecha_registro: ISODate("2023-01-01T00:00:00Z"),
    monedas_virtuales: { saldo_actual: 0, monedas_ganadas_total: 0, monedas_apostadas_total: 0 },
    jugador_vinculado_id: null,
    torneos_organizados: [
      ObjectId("6650d0000000000000000001"),
      ObjectId("6650d0000000000000000002")
    ],
    preferencias: {
      juegos_favoritos: ["Valorant"],
      equipos_favoritos: [],
      notificaciones: { email: true, push: true, resultados_en_vivo: true }
    },
    activo: true
  },
  {
    _id: ObjectId("6650e0000000000000000002"),
    username: "deportes_digitales_mx",
    email: "admin@deportesdigitales.mx",
    password_hash: "$2b$12$OrganizadorHash002",
    nombre: "Deportes Digitales MX",
    avatar_url: "/avatars/deportesdigitales.png",
    rol: "organizador",
    pais: "México",
    fecha_registro: ISODate("2024-01-15T00:00:00Z"),
    monedas_virtuales: { saldo_actual: 0, monedas_ganadas_total: 0, monedas_apostadas_total: 0 },
    jugador_vinculado_id: null,
    torneos_organizados: [
      ObjectId("6650d0000000000000000003")
    ],
    preferencias: {
      juegos_favoritos: ["MLB The Show 25", "Madden NFL 25", "EA FC 25"],
      equipos_favoritos: [],
      notificaciones: { email: true, push: false, resultados_en_vivo: true }
    },
    activo: true
  },
  {
    _id: ObjectId("6650e0000000000000000003"),
    username: "fanatico_gamer",
    email: "fanatico@email.com",
    password_hash: "$2b$12$UsuarioHash003",
    nombre: "Miguel Ángel Torres",
    avatar_url: "/avatars/fanatico.png",
    rol: "usuario",
    pais: "México",
    fecha_registro: ISODate("2024-01-20T10:00:00Z"),
    monedas_virtuales: { saldo_actual: 2830, monedas_ganadas_total: 3330, monedas_apostadas_total: 1500 },
    jugador_vinculado_id: null,
    torneos_organizados: [],
    preferencias: {
      juegos_favoritos: ["Valorant", "Fortnite"],
      equipos_favoritos: [
        { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" }
      ],
      notificaciones: { email: true, push: true, resultados_en_vivo: true }
    },
    activo: true
  },
  {
    _id: ObjectId("6650e0000000000000000004"),
    username: "apuesta_segura",
    email: "apuestasegura@email.com",
    password_hash: "$2b$12$UsuarioHash004",
    nombre: "Ana Patricia Ruiz",
    avatar_url: "/avatars/apuestasegura.png",
    rol: "usuario",
    pais: "Colombia",
    fecha_registro: ISODate("2024-03-05T14:00:00Z"),
    monedas_virtuales: { saldo_actual: 1200, monedas_ganadas_total: 1700, monedas_apostadas_total: 2500 },
    jugador_vinculado_id: null,
    torneos_organizados: [],
    preferencias: {
      juegos_favoritos: ["Valorant", "League of Legends"],
      equipos_favoritos: [
        { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" }
      ],
      notificaciones: { email: false, push: true, resultados_en_vivo: true }
    },
    activo: true
  },
  {
    _id: ObjectId("6650e0000000000000000005"),
    username: "shadow_fan_01",
    email: "shadowfan@email.com",
    password_hash: "$2b$12$UsuarioHash005",
    nombre: "Rodrigo Espinoza",
    avatar_url: "/avatars/shadowfan.png",
    rol: "usuario",
    pais: "México",
    fecha_registro: ISODate("2024-06-10T09:00:00Z"),
    monedas_virtuales: { saldo_actual: 800, monedas_ganadas_total: 800, monedas_apostadas_total: 700 },
    jugador_vinculado_id: null,
    torneos_organizados: [],
    preferencias: {
      juegos_favoritos: ["Valorant", "MLB The Show 25"],
      equipos_favoritos: [
        { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
        { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports" }
      ],
      notificaciones: { email: true, push: true, resultados_en_vivo: false }
    },
    activo: true
  }
]);

print("5 usuarios insertados en la colección 'users'");

// ========================
// APUESTAS (8 apuestas)
// ========================

db.bets.insertMany([
  // Apuestas de fanatico_gamer
  {
    _id: ObjectId("6650f1000000000000000001"),
    usuario_id: ObjectId("6650e0000000000000000003"),
    username: "fanatico_gamer",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000001"),
    descripcion_partida: "Semifinal - Dragones MX vs Phoenix Rising",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
    cuota: 1.40,
    monedas_apostadas: 200,
    ganancia_potencial: 280,
    estado: "ganada",
    monedas_ganadas: 280,
    fecha_apuesta: ISODate("2024-08-03T17:30:00Z"),
    fecha_resolucion: ISODate("2024-08-03T19:46:00Z")
  },
  {
    _id: ObjectId("6650f1000000000000000002"),
    usuario_id: ObjectId("6650e0000000000000000003"),
    username: "fanatico_gamer",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000003"),
    descripcion_partida: "Gran Final - Dragones MX vs Titans eSports",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
    cuota: 1.85,
    monedas_apostadas: 300,
    ganancia_potencial: 555,
    estado: "ganada",
    monedas_ganadas: 555,
    fecha_apuesta: ISODate("2024-08-15T16:45:00Z"),
    fecha_resolucion: ISODate("2024-08-15T21:31:00Z")
  },
  {
    _id: ObjectId("6650f1000000000000000003"),
    usuario_id: ObjectId("6650e0000000000000000003"),
    username: "fanatico_gamer",
    torneo_id: ObjectId("6650d0000000000000000003"),
    torneo_nombre: "Liga Nacional MLB The Show 2024",
    partida_id: ObjectId("6650f0000000000000000005"),
    descripcion_partida: "Final - Diablos Rojos eSports vs Toros Digitales",
    juego: "MLB The Show 25",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports" },
    cuota: 1.55,
    monedas_apostadas: 150,
    ganancia_potencial: 232,
    estado: "ganada",
    monedas_ganadas: 232,
    fecha_apuesta: ISODate("2024-09-20T19:30:00Z"),
    fecha_resolucion: ISODate("2024-09-20T21:16:00Z")
  },

  // Apuestas de apuesta_segura
  {
    _id: ObjectId("6650f1000000000000000004"),
    usuario_id: ObjectId("6650e0000000000000000004"),
    username: "apuesta_segura",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000002"),
    descripcion_partida: "Semifinal - Titans eSports vs Wolves Gaming",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
    cuota: 1.50,
    monedas_apostadas: 400,
    ganancia_potencial: 600,
    estado: "ganada",
    monedas_ganadas: 600,
    fecha_apuesta: ISODate("2024-08-04T17:00:00Z"),
    fecha_resolucion: ISODate("2024-08-04T20:51:00Z")
  },
  {
    _id: ObjectId("6650f1000000000000000005"),
    usuario_id: ObjectId("6650e0000000000000000004"),
    username: "apuesta_segura",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000003"),
    descripcion_partida: "Gran Final - Dragones MX vs Titans eSports",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
    cuota: 2.10,
    monedas_apostadas: 500,
    ganancia_potencial: 1050,
    estado: "perdida",
    monedas_ganadas: 0,
    fecha_apuesta: ISODate("2024-08-15T16:30:00Z"),
    fecha_resolucion: ISODate("2024-08-15T21:31:00Z")
  },
  {
    _id: ObjectId("6650f1000000000000000006"),
    usuario_id: ObjectId("6650e0000000000000000004"),
    username: "apuesta_segura",
    torneo_id: ObjectId("6650d0000000000000000002"),
    torneo_nombre: "LATAM Open Series #3",
    partida_id: ObjectId("6650f0000000000000000004"),
    descripcion_partida: "Final - Titans eSports vs Dragones MX",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
    cuota: 1.60,
    monedas_apostadas: 300,
    ganancia_potencial: 480,
    estado: "ganada",
    monedas_ganadas: 480,
    fecha_apuesta: ISODate("2024-05-20T17:00:00Z"),
    fecha_resolucion: ISODate("2024-05-20T20:21:00Z")
  },

  // Apuestas de shadow_fan_01
  {
    _id: ObjectId("6650f1000000000000000007"),
    usuario_id: ObjectId("6650e0000000000000000005"),
    username: "shadow_fan_01",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000003"),
    descripcion_partida: "Gran Final - Dragones MX vs Titans eSports",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
    cuota: 1.85,
    monedas_apostadas: 400,
    ganancia_potencial: 740,
    estado: "ganada",
    monedas_ganadas: 740,
    fecha_apuesta: ISODate("2024-08-15T16:00:00Z"),
    fecha_resolucion: ISODate("2024-08-15T21:31:00Z")
  },
  {
    _id: ObjectId("6650f1000000000000000008"),
    usuario_id: ObjectId("6650e0000000000000000005"),
    username: "shadow_fan_01",
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    partida_id: ObjectId("6650f0000000000000000001"),
    descripcion_partida: "Semifinal - Dragones MX vs Phoenix Rising",
    juego: "Valorant",
    tipo_apuesta: "ganador_partida",
    seleccion: { equipo_id: ObjectId("6650c0000000000000000006"), nombre: "Phoenix Rising" },
    cuota: 3.20,
    monedas_apostadas: 300,
    ganancia_potencial: 960,
    estado: "perdida",
    monedas_ganadas: 0,
    fecha_apuesta: ISODate("2024-08-03T17:00:00Z"),
    fecha_resolucion: ISODate("2024-08-03T19:46:00Z")
  }
]);

print("8 apuestas insertadas en la colección 'bets'");

// ========================
// RANKINGS (2 rankings)
// ========================

db.rankings.insertMany([
  {
    _id: ObjectId("6650f2000000000000000001"),
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    temporada: "2024-S2",
    fecha_actualizacion: ISODate("2024-08-16T00:00:00Z"),
    ranking_equipos: [
      { posicion: 1, equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", puntos: 2850, torneos_jugados: 2, torneos_ganados: 1, winrate: 77.78, cambio_posicion: 2 },
      { posicion: 2, equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", puntos: 2700, torneos_jugados: 2, torneos_ganados: 1, winrate: 77.78, cambio_posicion: -1 },
      { posicion: 3, equipo_id: ObjectId("6650c0000000000000000003"), nombre: "Wolves Gaming", puntos: 1200, torneos_jugados: 1, torneos_ganados: 0, winrate: 50.0, cambio_posicion: 0 }
    ],
    ranking_jugadores: [
      { posicion: 1, jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99", equipo_nombre: "Dragones MX", puntos: 1950, winrate: 66.67, stats_destacadas: { kda_promedio: 2.02, kills_por_partida: 17.33, headshot_porcentaje: 34.7 }, cambio_posicion: 1 },
      { posicion: 2, jugador_id: ObjectId("6650b0000000000000000007"), gamertag: "VortexAim", equipo_nombre: "Titans eSports", puntos: 1870, winrate: 65.0, stats_destacadas: { kda_promedio: 1.99, kills_por_partida: 17.0, headshot_porcentaje: 36.2 }, cambio_posicion: -1 },
      { posicion: 3, jugador_id: ObjectId("6650b0000000000000000002"), gamertag: "PhantomAce", equipo_nombre: "Dragones MX", puntos: 1600, winrate: 66.67, stats_destacadas: { kda_promedio: 1.70, kills_por_partida: 13.61, headshot_porcentaje: 29.5 }, cambio_posicion: 0 }
    ]
  },

  {
    _id: ObjectId("6650f2000000000000000002"),
    game_id: ObjectId("6650a0000000000000000003"),
    juego: "MLB The Show 25",
    categoria_juego: "Deportes",
    sub_genero_juego: "Béisbol",
    temporada: "2024-S2",
    fecha_actualizacion: ISODate("2024-09-21T00:00:00Z"),
    ranking_equipos: [
      { posicion: 1, equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", puntos: 3100, torneos_jugados: 1, torneos_ganados: 1, winrate: 83.33, cambio_posicion: 0 }
    ],
    ranking_jugadores: [
      { posicion: 1, jugador_id: ObjectId("6650b0000000000000000012"), gamertag: "PitcherKing_MX", equipo_nombre: "Diablos Rojos eSports", puntos: 2100, winrate: 70.0, stats_destacadas: { promedio_bateo: 0.318, home_runs_por_partida: 0.8, era: 2.61 }, cambio_posicion: 0 },
      { posicion: 2, jugador_id: ObjectId("6650b0000000000000000013"), gamertag: "HomeRunHero", equipo_nombre: "Diablos Rojos eSports", puntos: 1800, winrate: 60.0, stats_destacadas: { promedio_bateo: 0.345, home_runs_por_partida: 1.2, era: 5.0 }, cambio_posicion: 0 }
    ]
  }
]);

print("2 rankings insertados en la colección 'rankings'");
print("");
print("========================================");
print("RESUMEN FINAL DE DATOS:");
print("========================================");
var colecciones = ["games", "players", "teams", "tournaments", "matches", "users", "bets", "rankings"];
colecciones.forEach(function(col) {
  print("  " + col + ": " + db.getCollection(col).countDocuments() + " documentos");
});
print("========================================");
