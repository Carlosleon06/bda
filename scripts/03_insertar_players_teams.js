// ============================================================
// SCRIPT 03: Insertar jugadores y equipos
// Plataforma de Torneos E-Sports LEON BON
// ============================================================

use("esports_leon_bon");

// ========================
// JUGADORES (20 jugadores)
// ========================

db.players.insertMany([
  // --- EQUIPO: Dragones MX (Valorant) - 6 jugadores ---
  {
    _id: ObjectId("6650b0000000000000000001"),
    gamertag: "ShadowKiller99",
    nombre_real: "Carlos Eduardo López",
    email: "shadow99@email.com",
    avatar_url: "/avatars/shadowkiller99.png",
    juego_principal: {
      game_id: ObjectId("6650a0000000000000000001"),
      nombre: "Valorant",
      categoria: "Shooter",
      sub_genero: "FPS Táctico"
    },
    rol: "Duelista",
    pais: "México",
    rango_actual: "Inmortal 3",
    fecha_nacimiento: ISODate("2001-05-14"),
    fecha_registro: ISODate("2024-03-10T08:00:00Z"),
    equipo_actual: {
      equipo_id: ObjectId("6650c0000000000000000001"),
      nombre: "Dragones MX",
      fecha_ingreso: ISODate("2024-06-01")
    },
    historial_equipos: [
      {
        equipo_id: ObjectId("6650c0000000000000000003"),
        nombre: "Wolves Gaming",
        fecha_ingreso: ISODate("2023-01-15"),
        fecha_salida: ISODate("2024-05-30"),
        rol_en_equipo: "Entry Fragger"
      }
    ],
    estadisticas_por_juego: [
      {
        game_id: ObjectId("6650a0000000000000000001"),
        juego: "Valorant",
        categoria: "Shooter",
        sub_genero: "FPS Táctico",
        partidas_jugadas: 18,
        partidas_ganadas: 12,
        winrate: 66.67,
        stats: {
          kills: 312,
          muertes: 198,
          asistencias: 87,
          kda: 2.02,
          headshot_porcentaje: 34.7,
          damage_promedio: 172.4,
          first_kills: 38,
          first_deaths: 20,
          clutches_ganados: 7,
          plantas_spike: 12,
          desactivaciones_spike: 4
        }
      }
    ],
    logros: [
      { titulo: "MVP del Torneo", torneo_id: ObjectId("6650d0000000000000000001"), torneo_nombre: "Copa Nacional Valorant 2024", fecha: ISODate("2024-08-15") }
    ],
    redes_sociales: { twitch: "https://twitch.tv/shadowkiller99", twitter: "https://twitter.com/shadow99", discord: "ShadowKiller#1234" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000002"),
    gamertag: "PhantomAce",
    nombre_real: "Diego Ramírez Torres",
    email: "phantom.ace@email.com",
    avatar_url: "/avatars/phantomace.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Controlador",
    pais: "México",
    rango_actual: "Inmortal 1",
    fecha_nacimiento: ISODate("2002-08-22"),
    fecha_registro: ISODate("2023-06-15T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", fecha_ingreso: ISODate("2023-06-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 18, partidas_ganadas: 12, winrate: 66.67,
      stats: { kills: 245, muertes: 210, asistencias: 112, kda: 1.70, headshot_porcentaje: 29.5, damage_promedio: 162.0, first_kills: 18, first_deaths: 22, clutches_ganados: 3, plantas_spike: 5, desactivaciones_spike: 2 }
    }],
    logros: [],
    redes_sociales: { twitch: "https://twitch.tv/phantomace" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000003"),
    gamertag: "NightOwl",
    nombre_real: "Andrés Martínez Vega",
    email: "nightowl@email.com",
    avatar_url: "/avatars/nightowl.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Centinela",
    pais: "México",
    rango_actual: "Ascendente 3",
    fecha_nacimiento: ISODate("2000-12-01"),
    fecha_registro: ISODate("2023-06-15T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", fecha_ingreso: ISODate("2023-06-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 18, partidas_ganadas: 12, winrate: 66.67,
      stats: { kills: 198, muertes: 175, asistencias: 95, kda: 1.67, headshot_porcentaje: 26.1, damage_promedio: 148.3, first_kills: 10, first_deaths: 15, clutches_ganados: 5, plantas_spike: 3, desactivaciones_spike: 8 }
    }],
    logros: [],
    redes_sociales: { discord: "NightOwl#5678" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000004"),
    gamertag: "BlazeFury",
    nombre_real: "Roberto Sánchez Díaz",
    email: "blazefury@email.com",
    avatar_url: "/avatars/blazefury.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Iniciador",
    pais: "México",
    rango_actual: "Diamante 3",
    fecha_nacimiento: ISODate("2001-03-18"),
    fecha_registro: ISODate("2023-08-20T14:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", fecha_ingreso: ISODate("2023-08-20") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 18, partidas_ganadas: 12, winrate: 66.67,
      stats: { kills: 220, muertes: 195, asistencias: 130, kda: 1.79, headshot_porcentaje: 28.0, damage_promedio: 155.0, first_kills: 25, first_deaths: 18, clutches_ganados: 2, plantas_spike: 8, desactivaciones_spike: 1 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000005"),
    gamertag: "IceVenom",
    nombre_real: "Luis Hernández Ríos",
    email: "icevenom@email.com",
    avatar_url: "/avatars/icevenom.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Iniciador",
    pais: "Colombia",
    rango_actual: "Inmortal 1",
    fecha_nacimiento: ISODate("2003-07-09"),
    fecha_registro: ISODate("2024-01-10T09:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", fecha_ingreso: ISODate("2024-01-10") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 18, partidas_ganadas: 12, winrate: 66.67,
      stats: { kills: 210, muertes: 188, asistencias: 145, kda: 1.89, headshot_porcentaje: 31.2, damage_promedio: 160.5, first_kills: 15, first_deaths: 19, clutches_ganados: 1, plantas_spike: 6, desactivaciones_spike: 3 }
    }],
    logros: [],
    redes_sociales: { twitch: "https://twitch.tv/icevenom" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000006"),
    gamertag: "StormBreaker",
    nombre_real: "Javier Morales Cruz",
    email: "stormbreaker@email.com",
    avatar_url: "/avatars/stormbreaker.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Duelista",
    pais: "México",
    rango_actual: "Diamante 2",
    fecha_nacimiento: ISODate("2002-11-25"),
    fecha_registro: ISODate("2024-03-01T11:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", fecha_ingreso: ISODate("2024-03-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 5, partidas_ganadas: 3, winrate: 60.0,
      stats: { kills: 68, muertes: 55, asistencias: 30, kda: 1.78, headshot_porcentaje: 32.0, damage_promedio: 158.0, first_kills: 8, first_deaths: 6, clutches_ganados: 1, plantas_spike: 2, desactivaciones_spike: 0 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },

  // --- EQUIPO: Titans eSports (Valorant) - 5 jugadores ---
  {
    _id: ObjectId("6650b0000000000000000007"),
    gamertag: "VortexAim",
    nombre_real: "Alejandro Fuentes Gil",
    email: "vortexaim@email.com",
    avatar_url: "/avatars/vortexaim.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Duelista",
    pais: "Argentina",
    rango_actual: "Radiante",
    fecha_nacimiento: ISODate("2000-02-14"),
    fecha_registro: ISODate("2023-05-01T08:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", fecha_ingreso: ISODate("2023-05-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 20, partidas_ganadas: 13, winrate: 65.0,
      stats: { kills: 340, muertes: 210, asistencias: 78, kda: 1.99, headshot_porcentaje: 36.2, damage_promedio: 180.0, first_kills: 42, first_deaths: 18, clutches_ganados: 9, plantas_spike: 10, desactivaciones_spike: 3 }
    }],
    logros: [{ titulo: "Mejor KDA del Torneo", torneo_id: ObjectId("6650d0000000000000000002"), torneo_nombre: "LATAM Open Series #3", fecha: ISODate("2024-05-20") }],
    redes_sociales: { twitch: "https://twitch.tv/vortexaim", twitter: "https://twitter.com/vortexaim" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000008"),
    gamertag: "CyberWolf",
    nombre_real: "Matías Gómez",
    email: "cyberwolf@email.com",
    avatar_url: "/avatars/cyberwolf.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Controlador",
    pais: "Argentina",
    rango_actual: "Inmortal 2",
    fecha_nacimiento: ISODate("2001-09-30"),
    fecha_registro: ISODate("2023-05-01T08:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", fecha_ingreso: ISODate("2023-05-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 20, partidas_ganadas: 13, winrate: 65.0,
      stats: { kills: 260, muertes: 220, asistencias: 105, kda: 1.66, headshot_porcentaje: 27.8, damage_promedio: 155.0, first_kills: 15, first_deaths: 20, clutches_ganados: 2, plantas_spike: 7, desactivaciones_spike: 4 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000009"),
    gamertag: "ToxicBlade",
    nombre_real: "Sebastián Ruiz",
    email: "toxicblade@email.com",
    avatar_url: "/avatars/toxicblade.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Centinela",
    pais: "Chile",
    rango_actual: "Inmortal 1",
    fecha_nacimiento: ISODate("2002-04-12"),
    fecha_registro: ISODate("2023-06-10T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", fecha_ingreso: ISODate("2023-06-10") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 20, partidas_ganadas: 13, winrate: 65.0,
      stats: { kills: 215, muertes: 190, asistencias: 88, kda: 1.59, headshot_porcentaje: 25.0, damage_promedio: 145.0, first_kills: 12, first_deaths: 16, clutches_ganados: 4, plantas_spike: 4, desactivaciones_spike: 9 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000010"),
    gamertag: "RavenX",
    nombre_real: "Nicolás Vargas",
    email: "ravenx@email.com",
    avatar_url: "/avatars/ravenx.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Iniciador",
    pais: "Argentina",
    rango_actual: "Inmortal 2",
    fecha_nacimiento: ISODate("2001-06-05"),
    fecha_registro: ISODate("2023-05-15T09:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", fecha_ingreso: ISODate("2023-05-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 20, partidas_ganadas: 13, winrate: 65.0,
      stats: { kills: 230, muertes: 200, asistencias: 120, kda: 1.75, headshot_porcentaje: 30.5, damage_promedio: 160.0, first_kills: 20, first_deaths: 22, clutches_ganados: 3, plantas_spike: 9, desactivaciones_spike: 2 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000011"),
    gamertag: "ZenithPro",
    nombre_real: "Tomás Méndez",
    email: "zenithpro@email.com",
    avatar_url: "/avatars/zenithpro.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" },
    rol: "Iniciador",
    pais: "Argentina",
    rango_actual: "Inmortal 1",
    fecha_nacimiento: ISODate("2003-01-20"),
    fecha_registro: ISODate("2023-07-01T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", fecha_ingreso: ISODate("2023-07-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000001"), juego: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico",
      partidas_jugadas: 20, partidas_ganadas: 13, winrate: 65.0,
      stats: { kills: 205, muertes: 195, asistencias: 135, kda: 1.74, headshot_porcentaje: 28.3, damage_promedio: 152.0, first_kills: 14, first_deaths: 17, clutches_ganados: 2, plantas_spike: 6, desactivaciones_spike: 5 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },

  // --- JUGADORES DE BÉISBOL (Diablos Rojos eSports) - 2 jugadores ---
  {
    _id: ObjectId("6650b0000000000000000012"),
    gamertag: "PitcherKing_MX",
    nombre_real: "Fernando Reyes",
    email: "pitcher_king@email.com",
    avatar_url: "/avatars/pitcherking.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000003"), nombre: "MLB The Show 25", categoria: "Deportes", sub_genero: "Béisbol" },
    rol: "Pitcher",
    pais: "México",
    rango_actual: "World Series",
    fecha_nacimiento: ISODate("1999-11-03"),
    fecha_registro: ISODate("2024-02-14T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", fecha_ingreso: ISODate("2024-03-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000003"), juego: "MLB The Show 25", categoria: "Deportes", sub_genero: "Béisbol",
      partidas_jugadas: 10, partidas_ganadas: 7, winrate: 70.0,
      stats: { carreras: 28, hits: 35, home_runs: 8, rbi: 22, bases_robadas: 5, promedio_bateo: 0.318, ponches_bateador: 12, innings_lanzados: 62.0, ponches_pitcher: 58, carreras_permitidas: 18, era: 2.61, errores_defensivos: 2 }
    }],
    logros: [{ titulo: "Mejor Pitcher del Torneo", torneo_id: ObjectId("6650d0000000000000000003"), torneo_nombre: "Liga Nacional MLB The Show 2024", fecha: ISODate("2024-09-20") }],
    redes_sociales: { twitch: "https://twitch.tv/pitcherking", youtube: "https://youtube.com/@pitcherking" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000013"),
    gamertag: "HomeRunHero",
    nombre_real: "Manuel Castro Pérez",
    email: "homerunhero@email.com",
    avatar_url: "/avatars/homerunhero.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000003"), nombre: "MLB The Show 25", categoria: "Deportes", sub_genero: "Béisbol" },
    rol: "Bateador",
    pais: "México",
    rango_actual: "Championship Series",
    fecha_nacimiento: ISODate("2000-06-15"),
    fecha_registro: ISODate("2024-03-01T12:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", fecha_ingreso: ISODate("2024-03-01") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000003"), juego: "MLB The Show 25", categoria: "Deportes", sub_genero: "Béisbol",
      partidas_jugadas: 10, partidas_ganadas: 6, winrate: 60.0,
      stats: { carreras: 32, hits: 40, home_runs: 12, rbi: 28, bases_robadas: 8, promedio_bateo: 0.345, ponches_bateador: 15, innings_lanzados: 45.0, ponches_pitcher: 30, carreras_permitidas: 25, era: 5.0, errores_defensivos: 4 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },

  // --- JUGADORES DE FORTNITE (Storm Chasers) - 4 jugadores ---
  {
    _id: ObjectId("6650b0000000000000000014"),
    gamertag: "BuildMaster_TV",
    nombre_real: "Santiago Ortega",
    email: "buildmaster@email.com",
    avatar_url: "/avatars/buildmaster.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000006"), nombre: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale" },
    rol: null,
    pais: "México",
    rango_actual: "Champion League",
    fecha_nacimiento: ISODate("2004-02-28"),
    fecha_registro: ISODate("2024-04-01T10:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000005"), nombre: "Storm Chasers", fecha_ingreso: ISODate("2024-04-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000006"), juego: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale",
      partidas_jugadas: 8, partidas_ganadas: 3, winrate: 37.5,
      stats: { kills: 47, partidas_normales: 3, partidas_competitivas: 5, victorias_normales: 1, victorias_competitivas: 2, kd: 3.13, top5: 5, top10: 7, promedio_posicion: 8.5, tiempo_supervivencia_promedio: 18.2 }
    }],
    logros: [],
    redes_sociales: { twitch: "https://twitch.tv/buildmastertv" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000015"),
    gamertag: "SnipeGod_FN",
    nombre_real: "Emilio Chávez",
    email: "snipegod@email.com",
    avatar_url: "/avatars/snipegod.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000006"), nombre: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale" },
    rol: null,
    pais: "México",
    rango_actual: "Champion League",
    fecha_nacimiento: ISODate("2003-10-10"),
    fecha_registro: ISODate("2024-04-05T09:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000005"), nombre: "Storm Chasers", fecha_ingreso: ISODate("2024-04-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000006"), juego: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale",
      partidas_jugadas: 8, partidas_ganadas: 3, winrate: 37.5,
      stats: { kills: 52, partidas_normales: 3, partidas_competitivas: 5, victorias_normales: 1, victorias_competitivas: 2, kd: 3.47, top5: 6, top10: 7, promedio_posicion: 7.2, tiempo_supervivencia_promedio: 19.5 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000016"),
    gamertag: "LootDrop",
    nombre_real: "Valentina Ríos",
    email: "lootdrop@email.com",
    avatar_url: "/avatars/lootdrop.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000006"), nombre: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale" },
    rol: null,
    pais: "Colombia",
    rango_actual: "Contender League",
    fecha_nacimiento: ISODate("2004-07-19"),
    fecha_registro: ISODate("2024-04-10T08:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000005"), nombre: "Storm Chasers", fecha_ingreso: ISODate("2024-04-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000006"), juego: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale",
      partidas_jugadas: 8, partidas_ganadas: 3, winrate: 37.5,
      stats: { kills: 30, partidas_normales: 3, partidas_competitivas: 5, victorias_normales: 1, victorias_competitivas: 2, kd: 2.0, top5: 4, top10: 6, promedio_posicion: 12.0, tiempo_supervivencia_promedio: 16.8 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000017"),
    gamertag: "ClutchKing_BR",
    nombre_real: "Daniel Paredes",
    email: "clutchking@email.com",
    avatar_url: "/avatars/clutchking.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000006"), nombre: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale" },
    rol: null,
    pais: "México",
    rango_actual: "Champion League",
    fecha_nacimiento: ISODate("2003-05-05"),
    fecha_registro: ISODate("2024-04-12T11:00:00Z"),
    equipo_actual: { equipo_id: ObjectId("6650c0000000000000000005"), nombre: "Storm Chasers", fecha_ingreso: ISODate("2024-04-15") },
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000006"), juego: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale",
      partidas_jugadas: 8, partidas_ganadas: 3, winrate: 37.5,
      stats: { kills: 38, partidas_normales: 3, partidas_competitivas: 5, victorias_normales: 1, victorias_competitivas: 2, kd: 2.53, top5: 5, top10: 7, promedio_posicion: 9.0, tiempo_supervivencia_promedio: 17.5 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },

  // --- JUGADORES DE EA FC 25 (2 jugadores sueltos) ---
  {
    _id: ObjectId("6650b0000000000000000018"),
    gamertag: "GolazoCR7",
    nombre_real: "Iker Mendoza",
    email: "golazo@email.com",
    avatar_url: "/avatars/golazo.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000005"), nombre: "EA FC 25", categoria: "Deportes", sub_genero: "Fútbol" },
    rol: null,
    pais: "México",
    rango_actual: "División 1",
    fecha_nacimiento: ISODate("2002-01-07"),
    fecha_registro: ISODate("2024-05-10T10:00:00Z"),
    equipo_actual: null,
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000005"), juego: "EA FC 25", categoria: "Deportes", sub_genero: "Fútbol",
      partidas_jugadas: 6, partidas_ganadas: 4, winrate: 66.67,
      stats: { goles: 18, asistencias: 7, tiros_a_puerta: 42, tiros_totales: 65, posesion_porcentaje: 58.3, pases_completados: 1850, precision_pases: 87.2, tackles: 32, intercepciones: 18, faltas_cometidas: 14, tarjetas_amarillas: 3, tarjetas_rojas: 0, atajadas: 22, corners: 28 }
    }],
    logros: [],
    redes_sociales: { youtube: "https://youtube.com/@golazo" },
    activo: true
  },
  {
    _id: ObjectId("6650b0000000000000000019"),
    gamertag: "TikiTaka_Pro",
    nombre_real: "Pablo Navarro",
    email: "tikitaka@email.com",
    avatar_url: "/avatars/tikitaka.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000005"), nombre: "EA FC 25", categoria: "Deportes", sub_genero: "Fútbol" },
    rol: null,
    pais: "España",
    rango_actual: "División 2",
    fecha_nacimiento: ISODate("2001-09-18"),
    fecha_registro: ISODate("2024-05-12T10:00:00Z"),
    equipo_actual: null,
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000005"), juego: "EA FC 25", categoria: "Deportes", sub_genero: "Fútbol",
      partidas_jugadas: 6, partidas_ganadas: 3, winrate: 50.0,
      stats: { goles: 12, asistencias: 10, tiros_a_puerta: 35, tiros_totales: 55, posesion_porcentaje: 62.1, pases_completados: 2100, precision_pases: 91.5, tackles: 28, intercepciones: 22, faltas_cometidas: 8, tarjetas_amarillas: 1, tarjetas_rojas: 0, atajadas: 28, corners: 22 }
    }],
    logros: [],
    redes_sociales: {},
    activo: true
  },

  // --- JUGADOR DE LOL ---
  {
    _id: ObjectId("6650b0000000000000000020"),
    gamertag: "MidGod_LAN",
    nombre_real: "Ricardo Estrada",
    email: "midgod@email.com",
    avatar_url: "/avatars/midgod.png",
    juego_principal: { game_id: ObjectId("6650a0000000000000000002"), nombre: "League of Legends", categoria: "MOBA", sub_genero: "MOBA Clásico" },
    rol: "Mid",
    pais: "México",
    rango_actual: "Grandmaster",
    fecha_nacimiento: ISODate("2000-04-22"),
    fecha_registro: ISODate("2023-09-01T10:00:00Z"),
    equipo_actual: null,
    historial_equipos: [],
    estadisticas_por_juego: [{
      game_id: ObjectId("6650a0000000000000000002"), juego: "League of Legends", categoria: "MOBA", sub_genero: "MOBA Clásico",
      partidas_jugadas: 12, partidas_ganadas: 8, winrate: 66.67,
      stats: { kills: 78, muertes: 30, asistencias: 95, kda: 5.77, cs_totales: 3420, cs_por_minuto: 8.9, oro_total: 162000, oro_por_minuto: 421.0, damage_total: 245000, damage_recibido: 118000, vision_score: 480, wards_colocados: 132, torretas_destruidas: 18 }
    }],
    logros: [],
    redes_sociales: { twitch: "https://twitch.tv/midgodlan" },
    activo: true
  }
]);

print("20 jugadores insertados en la colección 'players'");

// ========================
// EQUIPOS (5 equipos)
// ========================

db.teams.insertMany([
  {
    _id: ObjectId("6650c0000000000000000001"),
    nombre: "Dragones MX",
    tag: "DRG",
    logo_url: "/logos/dragones_mx.png",
    region: "LATAM Norte",
    pais_origen: "México",
    fecha_fundacion: ISODate("2023-06-15"),
    descripcion: "Equipo competitivo mexicano de Valorant",
    juegos_activos: [
      { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" }
    ],
    capitan: { jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99" },
    coach: { nombre: "Roberto Méndez", alias: "CoachRob", fecha_ingreso: ISODate("2023-07-01") },
    roster_actual: [
      { jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99", rol: "Duelista", es_titular: true, fecha_ingreso: ISODate("2024-06-01") },
      { jugador_id: ObjectId("6650b0000000000000000002"), gamertag: "PhantomAce", rol: "Controlador", es_titular: true, fecha_ingreso: ISODate("2023-06-15") },
      { jugador_id: ObjectId("6650b0000000000000000003"), gamertag: "NightOwl", rol: "Centinela", es_titular: true, fecha_ingreso: ISODate("2023-06-15") },
      { jugador_id: ObjectId("6650b0000000000000000004"), gamertag: "BlazeFury", rol: "Iniciador", es_titular: true, fecha_ingreso: ISODate("2023-08-20") },
      { jugador_id: ObjectId("6650b0000000000000000005"), gamertag: "IceVenom", rol: "Iniciador", es_titular: true, fecha_ingreso: ISODate("2024-01-10") },
      { jugador_id: ObjectId("6650b0000000000000000006"), gamertag: "StormBreaker", rol: "Duelista", es_titular: false, fecha_ingreso: ISODate("2024-03-01") }
    ],
    trofeos: [
      { torneo_id: ObjectId("6650d0000000000000000001"), torneo_nombre: "Copa Nacional Valorant 2024", posicion: 1, premio_obtenido: 5000, fecha: ISODate("2024-08-15") }
    ],
    historial_torneos: [
      { torneo_id: ObjectId("6650d0000000000000000001"), torneo_nombre: "Copa Nacional Valorant 2024", juego: "Valorant", posicion_final: 1, partidas_ganadas: 3, partidas_perdidas: 0, fecha_inicio: ISODate("2024-08-01"), fecha_fin: ISODate("2024-08-15") },
      { torneo_id: ObjectId("6650d0000000000000000002"), torneo_nombre: "LATAM Open Series #3", juego: "Valorant", posicion_final: 3, partidas_ganadas: 4, partidas_perdidas: 2, fecha_inicio: ISODate("2024-05-10"), fecha_fin: ISODate("2024-05-20") }
    ],
    estadisticas_equipo: { torneos_participados: 2, torneos_ganados: 1, partidas_totales: 9, partidas_ganadas: 7, partidas_perdidas: 2, winrate: 77.78 },
    redes_sociales: { twitter: "https://twitter.com/dragonesmx", instagram: "https://instagram.com/dragonesmx", web: "https://dragonesmx.gg" },
    activo: true
  },

  {
    _id: ObjectId("6650c0000000000000000002"),
    nombre: "Titans eSports",
    tag: "TTN",
    logo_url: "/logos/titans.png",
    region: "LATAM Sur",
    pais_origen: "Argentina",
    fecha_fundacion: ISODate("2023-04-01"),
    descripcion: "Organización argentina de esports competitivos",
    juegos_activos: [
      { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" }
    ],
    capitan: { jugador_id: ObjectId("6650b0000000000000000007"), gamertag: "VortexAim" },
    coach: { nombre: "Lucas Peralta", alias: "CoachLuc", fecha_ingreso: ISODate("2023-04-15") },
    roster_actual: [
      { jugador_id: ObjectId("6650b0000000000000000007"), gamertag: "VortexAim", rol: "Duelista", es_titular: true, fecha_ingreso: ISODate("2023-05-01") },
      { jugador_id: ObjectId("6650b0000000000000000008"), gamertag: "CyberWolf", rol: "Controlador", es_titular: true, fecha_ingreso: ISODate("2023-05-01") },
      { jugador_id: ObjectId("6650b0000000000000000009"), gamertag: "ToxicBlade", rol: "Centinela", es_titular: true, fecha_ingreso: ISODate("2023-06-10") },
      { jugador_id: ObjectId("6650b0000000000000000010"), gamertag: "RavenX", rol: "Iniciador", es_titular: true, fecha_ingreso: ISODate("2023-05-15") },
      { jugador_id: ObjectId("6650b0000000000000000011"), gamertag: "ZenithPro", rol: "Iniciador", es_titular: true, fecha_ingreso: ISODate("2023-07-01") }
    ],
    trofeos: [
      { torneo_id: ObjectId("6650d0000000000000000002"), torneo_nombre: "LATAM Open Series #3", posicion: 1, premio_obtenido: 3000, fecha: ISODate("2024-05-20") }
    ],
    historial_torneos: [
      { torneo_id: ObjectId("6650d0000000000000000001"), torneo_nombre: "Copa Nacional Valorant 2024", juego: "Valorant", posicion_final: 2, partidas_ganadas: 2, partidas_perdidas: 1, fecha_inicio: ISODate("2024-08-01"), fecha_fin: ISODate("2024-08-15") },
      { torneo_id: ObjectId("6650d0000000000000000002"), torneo_nombre: "LATAM Open Series #3", juego: "Valorant", posicion_final: 1, partidas_ganadas: 5, partidas_perdidas: 1, fecha_inicio: ISODate("2024-05-10"), fecha_fin: ISODate("2024-05-20") }
    ],
    estadisticas_equipo: { torneos_participados: 2, torneos_ganados: 1, partidas_totales: 9, partidas_ganadas: 7, partidas_perdidas: 2, winrate: 77.78 },
    redes_sociales: { twitter: "https://twitter.com/titansesports" },
    activo: true
  },

  {
    _id: ObjectId("6650c0000000000000000003"),
    nombre: "Wolves Gaming",
    tag: "WLV",
    logo_url: "/logos/wolves.png",
    region: "LATAM Norte",
    pais_origen: "México",
    fecha_fundacion: ISODate("2022-10-01"),
    descripcion: "Equipo mexicano enfocado en FPS competitivos",
    juegos_activos: [
      { game_id: ObjectId("6650a0000000000000000001"), nombre: "Valorant", categoria: "Shooter", sub_genero: "FPS Táctico" }
    ],
    capitan: { jugador_id: null, gamertag: "AlphaStrike" },
    coach: null,
    roster_actual: [],
    trofeos: [],
    historial_torneos: [
      { torneo_id: ObjectId("6650d0000000000000000001"), torneo_nombre: "Copa Nacional Valorant 2024", juego: "Valorant", posicion_final: 3, partidas_ganadas: 1, partidas_perdidas: 1, fecha_inicio: ISODate("2024-08-01"), fecha_fin: ISODate("2024-08-15") }
    ],
    estadisticas_equipo: { torneos_participados: 1, torneos_ganados: 0, partidas_totales: 2, partidas_ganadas: 1, partidas_perdidas: 1, winrate: 50.0 },
    redes_sociales: {},
    activo: true
  },

  {
    _id: ObjectId("6650c0000000000000000004"),
    nombre: "Diablos Rojos eSports",
    tag: "DRE",
    logo_url: "/logos/diablosrojos.png",
    region: "LATAM Norte",
    pais_origen: "México",
    fecha_fundacion: ISODate("2024-02-01"),
    descripcion: "Equipo enfocado en juegos de deportes, especialidad béisbol",
    juegos_activos: [
      { game_id: ObjectId("6650a0000000000000000003"), nombre: "MLB The Show 25", categoria: "Deportes", sub_genero: "Béisbol" }
    ],
    capitan: { jugador_id: ObjectId("6650b0000000000000000012"), gamertag: "PitcherKing_MX" },
    coach: null,
    roster_actual: [
      { jugador_id: ObjectId("6650b0000000000000000012"), gamertag: "PitcherKing_MX", rol: "Pitcher", es_titular: true, fecha_ingreso: ISODate("2024-03-01") },
      { jugador_id: ObjectId("6650b0000000000000000013"), gamertag: "HomeRunHero", rol: "Bateador", es_titular: true, fecha_ingreso: ISODate("2024-03-01") }
    ],
    trofeos: [
      { torneo_id: ObjectId("6650d0000000000000000003"), torneo_nombre: "Liga Nacional MLB The Show 2024", posicion: 1, premio_obtenido: 2000, fecha: ISODate("2024-09-20") }
    ],
    historial_torneos: [
      { torneo_id: ObjectId("6650d0000000000000000003"), torneo_nombre: "Liga Nacional MLB The Show 2024", juego: "MLB The Show 25", posicion_final: 1, partidas_ganadas: 5, partidas_perdidas: 1, fecha_inicio: ISODate("2024-09-01"), fecha_fin: ISODate("2024-09-20") }
    ],
    estadisticas_equipo: { torneos_participados: 1, torneos_ganados: 1, partidas_totales: 6, partidas_ganadas: 5, partidas_perdidas: 1, winrate: 83.33 },
    redes_sociales: {},
    activo: true
  },

  {
    _id: ObjectId("6650c0000000000000000005"),
    nombre: "Storm Chasers",
    tag: "STC",
    logo_url: "/logos/stormchasers.png",
    region: "LATAM Norte",
    pais_origen: "México",
    fecha_fundacion: ISODate("2024-04-15"),
    descripcion: "Squad competitivo de Fortnite Battle Royale",
    juegos_activos: [
      { game_id: ObjectId("6650a0000000000000000006"), nombre: "Fortnite", categoria: "Shooter", sub_genero: "Battle Royale" }
    ],
    capitan: { jugador_id: ObjectId("6650b0000000000000000014"), gamertag: "BuildMaster_TV" },
    coach: null,
    roster_actual: [
      { jugador_id: ObjectId("6650b0000000000000000014"), gamertag: "BuildMaster_TV", rol: null, es_titular: true, fecha_ingreso: ISODate("2024-04-15") },
      { jugador_id: ObjectId("6650b0000000000000000015"), gamertag: "SnipeGod_FN", rol: null, es_titular: true, fecha_ingreso: ISODate("2024-04-15") },
      { jugador_id: ObjectId("6650b0000000000000000016"), gamertag: "LootDrop", rol: null, es_titular: true, fecha_ingreso: ISODate("2024-04-15") },
      { jugador_id: ObjectId("6650b0000000000000000017"), gamertag: "ClutchKing_BR", rol: null, es_titular: true, fecha_ingreso: ISODate("2024-04-15") }
    ],
    trofeos: [],
    historial_torneos: [],
    estadisticas_equipo: { torneos_participados: 1, torneos_ganados: 0, partidas_totales: 8, partidas_ganadas: 3, partidas_perdidas: 5, winrate: 37.5 },
    redes_sociales: { twitch: "https://twitch.tv/stormchasers" },
    activo: true
  }
]);

print("5 equipos insertados en la colección 'teams'");
print("Verificación:");
db.teams.find({}, { nombre: 1, tag: 1, "juegos_activos.nombre": 1 }).forEach(function(t) {
  var juegos = t.juegos_activos.map(function(j) { return j.nombre; }).join(", ");
  print("  [" + t.tag + "] " + t.nombre + " - " + juegos);
});
