// ============================================================
// SCRIPT 04: Insertar torneos y partidas
// Plataforma de Torneos E-Sports LEON BON
// ============================================================

use("esports_leon_bon");

// ========================
// TORNEOS (3 torneos)
// ========================

db.tournaments.insertMany([
  {
    _id: ObjectId("6650d0000000000000000001"),
    nombre: "Copa Nacional Valorant 2024",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    descripcion: "El torneo más importante de Valorant en México",
    organizador: { usuario_id: ObjectId("6650e0000000000000000001"), nombre: "ESports México Org" },
    formato_torneo: "eliminacion_simple",
    formato_partidas: "BO3",
    max_equipos: 4,
    min_equipos: 4,
    estado: "finalizado",
    fechas: {
      inicio_inscripcion: ISODate("2024-07-01T00:00:00Z"),
      cierre_inscripcion: ISODate("2024-07-25T23:59:59Z"),
      inicio_competencia: ISODate("2024-08-01T10:00:00Z"),
      fin_competencia: ISODate("2024-08-15T22:00:00Z")
    },
    premio_total: 10000,
    moneda: "USD",
    distribucion_premios: [
      { posicion: 1, premio: 5000, porcentaje: 50 },
      { posicion: 2, premio: 2500, porcentaje: 25 },
      { posicion: 3, premio: 1500, porcentaje: 15 },
      { posicion: 4, premio: 1000, porcentaje: 10 }
    ],
    reglas: {
      descripcion_general: "Torneo de eliminación simple, BO3 en todas las rondas excepto la final que será BO5",
      reglas_especificas: [
        "Todos los jugadores deben tener rango Diamante o superior",
        "Máximo 1 jugador extranjero por equipo",
        "Uso de anti-cheat obligatorio",
        "Cada equipo debe tener mínimo 5 jugadores titulares y 1 suplente"
      ],
      formato_final: "BO5",
      mapa_veto: true
    },
    requisitos_elegibilidad: {
      rango_minimo: "Diamante 1",
      edad_minima: 16,
      region_permitida: ["LATAM Norte", "LATAM Sur"],
      verificacion_identidad: true
    },
    equipos_inscritos: [
      { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", seed: 1, fecha_inscripcion: ISODate("2024-07-05T14:30:00Z"), estado_inscripcion: "confirmado" },
      { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", seed: 2, fecha_inscripcion: ISODate("2024-07-08T09:15:00Z"), estado_inscripcion: "confirmado" },
      { equipo_id: ObjectId("6650c0000000000000000003"), nombre: "Wolves Gaming", seed: 3, fecha_inscripcion: ISODate("2024-07-10T11:00:00Z"), estado_inscripcion: "confirmado" },
      { equipo_id: ObjectId("6650c0000000000000000006"), nombre: "Phoenix Rising", seed: 4, fecha_inscripcion: ISODate("2024-07-12T16:45:00Z"), estado_inscripcion: "confirmado" }
    ],
    bracket: {
      tipo: "eliminacion_simple",
      total_rondas: 2,
      rondas: [
        {
          numero_ronda: 1,
          nombre: "Semifinales",
          partidas: [
            {
              partida_id: ObjectId("6650f0000000000000000001"),
              numero_partida: 1,
              equipo_local: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", seed: 1 },
              equipo_visitante: { equipo_id: ObjectId("6650c0000000000000000006"), nombre: "Phoenix Rising", seed: 4 },
              ganador_id: ObjectId("6650c0000000000000000001"),
              estado: "finalizado"
            },
            {
              partida_id: ObjectId("6650f0000000000000000002"),
              numero_partida: 2,
              equipo_local: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", seed: 2 },
              equipo_visitante: { equipo_id: ObjectId("6650c0000000000000000003"), nombre: "Wolves Gaming", seed: 3 },
              ganador_id: ObjectId("6650c0000000000000000002"),
              estado: "finalizado"
            }
          ]
        },
        {
          numero_ronda: 2,
          nombre: "Gran Final",
          partidas: [
            {
              partida_id: ObjectId("6650f0000000000000000003"),
              numero_partida: 1,
              equipo_local: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
              equipo_visitante: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
              ganador_id: ObjectId("6650c0000000000000000001"),
              estado: "finalizado"
            }
          ]
        }
      ]
    },
    clasificacion_final: [
      { posicion: 1, equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", premio: 5000 },
      { posicion: 2, equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", premio: 2500 },
      { posicion: 3, equipo_id: ObjectId("6650c0000000000000000003"), nombre: "Wolves Gaming", premio: 1500 },
      { posicion: 4, equipo_id: ObjectId("6650c0000000000000000006"), nombre: "Phoenix Rising", premio: 1000 }
    ],
    sponsors: [
      { nombre: "TechGaming MX", logo_url: "/sponsors/techgaming.png", tier: "principal", monto_patrocinio: 5000, web: "https://techgaming.mx" },
      { nombre: "EnergyDrink Pro", logo_url: "/sponsors/energypro.png", tier: "secundario", monto_patrocinio: 2000, web: "https://energypro.com" }
    ],
    streams: [
      { plataforma: "Twitch", canal: "ESportsMexicoTV", url: "https://twitch.tv/esportsmexicotv", idioma: "Español", es_stream_principal: true },
      { plataforma: "YouTube", canal: "ESports México", url: "https://youtube.com/@esportsmexico", idioma: "Español", es_stream_principal: false }
    ]
  },

  {
    _id: ObjectId("6650d0000000000000000002"),
    nombre: "LATAM Open Series #3",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    descripcion: "Torneo abierto para equipos de toda Latinoamérica",
    organizador: { usuario_id: ObjectId("6650e0000000000000000001"), nombre: "ESports México Org" },
    formato_torneo: "eliminacion_simple",
    formato_partidas: "BO3",
    max_equipos: 8,
    min_equipos: 4,
    estado: "finalizado",
    fechas: {
      inicio_inscripcion: ISODate("2024-04-20T00:00:00Z"),
      cierre_inscripcion: ISODate("2024-05-05T23:59:59Z"),
      inicio_competencia: ISODate("2024-05-10T10:00:00Z"),
      fin_competencia: ISODate("2024-05-20T22:00:00Z")
    },
    premio_total: 6000,
    moneda: "USD",
    distribucion_premios: [
      { posicion: 1, premio: 3000, porcentaje: 50 },
      { posicion: 2, premio: 2000, porcentaje: 33 },
      { posicion: 3, premio: 1000, porcentaje: 17 }
    ],
    reglas: {
      descripcion_general: "Torneo de eliminación simple, BO3 todas las rondas",
      reglas_especificas: ["Rango mínimo Platino", "Abierto a toda LATAM"],
      formato_final: "BO3",
      mapa_veto: true
    },
    requisitos_elegibilidad: { rango_minimo: "Platino 1", edad_minima: 16, region_permitida: ["LATAM Norte", "LATAM Sur"], verificacion_identidad: false },
    equipos_inscritos: [
      { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", seed: 1, fecha_inscripcion: ISODate("2024-04-22T10:00:00Z"), estado_inscripcion: "confirmado" },
      { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", seed: 2, fecha_inscripcion: ISODate("2024-04-25T12:00:00Z"), estado_inscripcion: "confirmado" }
    ],
    bracket: {
      tipo: "eliminacion_simple",
      total_rondas: 1,
      rondas: [{
        numero_ronda: 1, nombre: "Final",
        partidas: [{
          partida_id: ObjectId("6650f0000000000000000004"),
          numero_partida: 1,
          equipo_local: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", seed: 1 },
          equipo_visitante: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", seed: 2 },
          ganador_id: ObjectId("6650c0000000000000000002"),
          estado: "finalizado"
        }]
      }]
    },
    clasificacion_final: [
      { posicion: 1, equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports", premio: 3000 },
      { posicion: 2, equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX", premio: 2000 }
    ],
    sponsors: [{ nombre: "GameZone", logo_url: "/sponsors/gamezone.png", tier: "principal", monto_patrocinio: 3000, web: "https://gamezone.lat" }],
    streams: [{ plataforma: "Twitch", canal: "ESportsMexicoTV", url: "https://twitch.tv/esportsmexicotv", idioma: "Español", es_stream_principal: true }]
  },

  {
    _id: ObjectId("6650d0000000000000000003"),
    nombre: "Liga Nacional MLB The Show 2024",
    game_id: ObjectId("6650a0000000000000000003"),
    juego: "MLB The Show 25",
    categoria_juego: "Deportes",
    sub_genero_juego: "Béisbol",
    descripcion: "Liga competitiva de MLB The Show en México",
    organizador: { usuario_id: ObjectId("6650e0000000000000000002"), nombre: "Deportes Digitales MX" },
    formato_torneo: "eliminacion_simple",
    formato_partidas: "BO1",
    max_equipos: 4,
    min_equipos: 2,
    estado: "finalizado",
    fechas: {
      inicio_inscripcion: ISODate("2024-08-15T00:00:00Z"),
      cierre_inscripcion: ISODate("2024-08-28T23:59:59Z"),
      inicio_competencia: ISODate("2024-09-01T10:00:00Z"),
      fin_competencia: ISODate("2024-09-20T22:00:00Z")
    },
    premio_total: 3000,
    moneda: "USD",
    distribucion_premios: [
      { posicion: 1, premio: 2000, porcentaje: 67 },
      { posicion: 2, premio: 1000, porcentaje: 33 }
    ],
    reglas: {
      descripcion_general: "Torneo 1v1 de eliminación simple, partidas de 9 innings",
      reglas_especificas: ["9 innings completos", "Sin uso de equipos personalizados (solo Diamond Dynasty)", "Dificultad: Legend"],
      formato_final: "BO1",
      mapa_veto: false
    },
    requisitos_elegibilidad: { rango_minimo: "Championship Series", edad_minima: 16, region_permitida: ["LATAM Norte"], verificacion_identidad: true },
    equipos_inscritos: [
      { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", seed: 1, fecha_inscripcion: ISODate("2024-08-16T10:00:00Z"), estado_inscripcion: "confirmado" }
    ],
    bracket: {
      tipo: "eliminacion_simple",
      total_rondas: 1,
      rondas: [{
        numero_ronda: 1, nombre: "Final",
        partidas: [{
          partida_id: ObjectId("6650f0000000000000000005"),
          numero_partida: 1,
          equipo_local: { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", seed: 1 },
          equipo_visitante: { equipo_id: ObjectId("6650c0000000000000000007"), nombre: "Toros Digitales", seed: 2 },
          ganador_id: ObjectId("6650c0000000000000000004"),
          estado: "finalizado"
        }]
      }]
    },
    clasificacion_final: [
      { posicion: 1, equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports", premio: 2000 },
      { posicion: 2, equipo_id: ObjectId("6650c0000000000000000007"), nombre: "Toros Digitales", premio: 1000 }
    ],
    sponsors: [{ nombre: "BaseballMX", logo_url: "/sponsors/baseballmx.png", tier: "principal", monto_patrocinio: 1500, web: "https://baseballmx.com" }],
    streams: [{ plataforma: "YouTube", canal: "DeportesDigitalesMX", url: "https://youtube.com/@deportesdigitalesmx", idioma: "Español", es_stream_principal: true }]
  }
]);

print("3 torneos insertados en la colección 'tournaments'");

// ========================
// PARTIDAS (5 partidas)
// ========================

db.matches.insertMany([
  // Semifinal 1 Copa Nacional: Dragones MX vs Phoenix Rising
  {
    _id: ObjectId("6650f0000000000000000001"),
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    ronda: "Semifinales",
    numero_ronda: 1,
    formato: "BO3",
    fecha_programada: ISODate("2024-08-03T18:00:00Z"),
    fecha_inicio_real: ISODate("2024-08-03T18:05:00Z"),
    fecha_fin: ISODate("2024-08-03T19:45:00Z"),
    estado: "finalizado",
    equipo_local: {
      equipo_id: ObjectId("6650c0000000000000000001"),
      nombre: "Dragones MX",
      subdivisiones_ganadas: 2,
      stats_equipo: { rondas_ganadas: 26, rondas_perdidas: 14, pistol_rounds_ganados: 3 }
    },
    equipo_visitante: {
      equipo_id: ObjectId("6650c0000000000000000006"),
      nombre: "Phoenix Rising",
      subdivisiones_ganadas: 0,
      stats_equipo: { rondas_ganadas: 14, rondas_perdidas: 26, pistol_rounds_ganados: 1 }
    },
    ganador: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
    subdivisiones: [
      {
        numero: 1, tipo: "mapa", nombre: "Ascent", seleccionado_por: "Dragones MX",
        puntaje_local: 13, puntaje_visitante: 7, ganador_nombre: "Dragones MX", duracion_minutos: 32,
        estadisticas_jugadores: [
          { jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99", equipo_nombre: "Dragones MX", personaje: "Jett",
            stats: { kills: 22, muertes: 12, asistencias: 4, kda: 2.17, headshot_porcentaje: 36.0, damage_promedio: 190, first_kills: 5, first_deaths: 2, clutches_ganados: 1, plantas_spike: 0, desactivaciones_spike: 0 } },
          { jugador_id: ObjectId("6650b0000000000000000002"), gamertag: "PhantomAce", equipo_nombre: "Dragones MX", personaje: "Omen",
            stats: { kills: 15, muertes: 10, asistencias: 9, kda: 2.40, headshot_porcentaje: 28.0, damage_promedio: 155, first_kills: 2, first_deaths: 1, clutches_ganados: 0, plantas_spike: 3, desactivaciones_spike: 1 } },
          { jugador_id: ObjectId("6650b0000000000000000003"), gamertag: "NightOwl", equipo_nombre: "Dragones MX", personaje: "Killjoy",
            stats: { kills: 12, muertes: 11, asistencias: 7, kda: 1.73, headshot_porcentaje: 22.0, damage_promedio: 140, first_kills: 1, first_deaths: 2, clutches_ganados: 1, plantas_spike: 0, desactivaciones_spike: 2 } },
          { jugador_id: ObjectId("6650b0000000000000000004"), gamertag: "BlazeFury", equipo_nombre: "Dragones MX", personaje: "Sova",
            stats: { kills: 14, muertes: 9, asistencias: 12, kda: 2.89, headshot_porcentaje: 25.0, damage_promedio: 165, first_kills: 3, first_deaths: 1, clutches_ganados: 0, plantas_spike: 2, desactivaciones_spike: 0 } },
          { jugador_id: ObjectId("6650b0000000000000000005"), gamertag: "IceVenom", equipo_nombre: "Dragones MX", personaje: "Fade",
            stats: { kills: 11, muertes: 10, asistencias: 14, kda: 2.50, headshot_porcentaje: 30.0, damage_promedio: 150, first_kills: 2, first_deaths: 3, clutches_ganados: 0, plantas_spike: 1, desactivaciones_spike: 0 } }
        ]
      },
      {
        numero: 2, tipo: "mapa", nombre: "Haven", seleccionado_por: "Phoenix Rising",
        puntaje_local: 13, puntaje_visitante: 7, ganador_nombre: "Dragones MX", duracion_minutos: 34,
        estadisticas_jugadores: [
          { jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99", equipo_nombre: "Dragones MX", personaje: "Jett",
            stats: { kills: 20, muertes: 10, asistencias: 3, kda: 2.30, headshot_porcentaje: 40.0, damage_promedio: 195, first_kills: 4, first_deaths: 1, clutches_ganados: 2, plantas_spike: 0, desactivaciones_spike: 0 } },
          { jugador_id: ObjectId("6650b0000000000000000002"), gamertag: "PhantomAce", equipo_nombre: "Dragones MX", personaje: "Astra",
            stats: { kills: 13, muertes: 11, asistencias: 10, kda: 2.09, headshot_porcentaje: 31.0, damage_promedio: 158, first_kills: 1, first_deaths: 2, clutches_ganados: 0, plantas_spike: 2, desactivaciones_spike: 0 } }
        ]
      }
    ],
    veto_mapas: [
      { accion: "ban", equipo: "Dragones MX", mapa: "Breeze" },
      { accion: "ban", equipo: "Phoenix Rising", mapa: "Icebox" },
      { accion: "pick", equipo: "Dragones MX", mapa: "Ascent" },
      { accion: "pick", equipo: "Phoenix Rising", mapa: "Haven" },
      { accion: "decider", equipo: null, mapa: "Bind" }
    ],
    stream_url: "https://twitch.tv/esportsmexicotv/vod/10001"
  },

  // Semifinal 2 Copa Nacional: Titans vs Wolves
  {
    _id: ObjectId("6650f0000000000000000002"),
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    ronda: "Semifinales",
    numero_ronda: 1,
    formato: "BO3",
    fecha_programada: ISODate("2024-08-04T18:00:00Z"),
    fecha_inicio_real: ISODate("2024-08-04T18:10:00Z"),
    fecha_fin: ISODate("2024-08-04T20:50:00Z"),
    estado: "finalizado",
    equipo_local: {
      equipo_id: ObjectId("6650c0000000000000000002"),
      nombre: "Titans eSports",
      subdivisiones_ganadas: 2,
      stats_equipo: { rondas_ganadas: 26, rondas_perdidas: 20, pistol_rounds_ganados: 2 }
    },
    equipo_visitante: {
      equipo_id: ObjectId("6650c0000000000000000003"),
      nombre: "Wolves Gaming",
      subdivisiones_ganadas: 1,
      stats_equipo: { rondas_ganadas: 20, rondas_perdidas: 26, pistol_rounds_ganados: 2 }
    },
    ganador: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
    subdivisiones: [
      {
        numero: 1, tipo: "mapa", nombre: "Split", seleccionado_por: "Titans eSports",
        puntaje_local: 13, puntaje_visitante: 8, ganador_nombre: "Titans eSports", duracion_minutos: 35,
        estadisticas_jugadores: [
          { jugador_id: ObjectId("6650b0000000000000000007"), gamertag: "VortexAim", equipo_nombre: "Titans eSports", personaje: "Raze",
            stats: { kills: 25, muertes: 12, asistencias: 3, kda: 2.33, headshot_porcentaje: 38.5, damage_promedio: 195, first_kills: 6, first_deaths: 2, clutches_ganados: 2, plantas_spike: 1, desactivaciones_spike: 0 } }
        ]
      },
      {
        numero: 2, tipo: "mapa", nombre: "Lotus", seleccionado_por: "Wolves Gaming",
        puntaje_local: 9, puntaje_visitante: 13, ganador_nombre: "Wolves Gaming", duracion_minutos: 40,
        estadisticas_jugadores: []
      },
      {
        numero: 3, tipo: "mapa", nombre: "Bind", seleccionado_por: "Decider",
        puntaje_local: 13, puntaje_visitante: 8, ganador_nombre: "Titans eSports", duracion_minutos: 36,
        estadisticas_jugadores: []
      }
    ],
    veto_mapas: [
      { accion: "pick", equipo: "Titans eSports", mapa: "Split" },
      { accion: "pick", equipo: "Wolves Gaming", mapa: "Lotus" },
      { accion: "ban", equipo: "Titans eSports", mapa: "Ascent" },
      { accion: "ban", equipo: "Wolves Gaming", mapa: "Haven" },
      { accion: "decider", equipo: null, mapa: "Bind" }
    ],
    stream_url: "https://twitch.tv/esportsmexicotv/vod/10002"
  },

  // Gran Final Copa Nacional: Dragones MX vs Titans eSports
  {
    _id: ObjectId("6650f0000000000000000003"),
    torneo_id: ObjectId("6650d0000000000000000001"),
    torneo_nombre: "Copa Nacional Valorant 2024",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    ronda: "Gran Final",
    numero_ronda: 2,
    formato: "BO5",
    fecha_programada: ISODate("2024-08-15T17:00:00Z"),
    fecha_inicio_real: ISODate("2024-08-15T17:15:00Z"),
    fecha_fin: ISODate("2024-08-15T21:30:00Z"),
    estado: "finalizado",
    equipo_local: {
      equipo_id: ObjectId("6650c0000000000000000001"),
      nombre: "Dragones MX",
      subdivisiones_ganadas: 3,
      stats_equipo: { rondas_ganadas: 42, rondas_perdidas: 33, pistol_rounds_ganados: 5 }
    },
    equipo_visitante: {
      equipo_id: ObjectId("6650c0000000000000000002"),
      nombre: "Titans eSports",
      subdivisiones_ganadas: 2,
      stats_equipo: { rondas_ganadas: 33, rondas_perdidas: 42, pistol_rounds_ganados: 3 }
    },
    ganador: { equipo_id: ObjectId("6650c0000000000000000001"), nombre: "Dragones MX" },
    subdivisiones: [
      { numero: 1, tipo: "mapa", nombre: "Ascent", seleccionado_por: "Dragones MX", puntaje_local: 13, puntaje_visitante: 9, ganador_nombre: "Dragones MX", duracion_minutos: 38, estadisticas_jugadores: [
        { jugador_id: ObjectId("6650b0000000000000000001"), gamertag: "ShadowKiller99", equipo_nombre: "Dragones MX", personaje: "Jett",
          stats: { kills: 24, muertes: 15, asistencias: 5, kda: 1.93, headshot_porcentaje: 38.2, damage_promedio: 185, first_kills: 4, first_deaths: 2, clutches_ganados: 1, plantas_spike: 0, desactivaciones_spike: 0 } },
        { jugador_id: ObjectId("6650b0000000000000000007"), gamertag: "VortexAim", equipo_nombre: "Titans eSports", personaje: "Raze",
          stats: { kills: 20, muertes: 16, asistencias: 4, kda: 1.50, headshot_porcentaje: 35.0, damage_promedio: 175, first_kills: 3, first_deaths: 3, clutches_ganados: 1, plantas_spike: 2, desactivaciones_spike: 0 } }
      ]},
      { numero: 2, tipo: "mapa", nombre: "Haven", seleccionado_por: "Titans eSports", puntaje_local: 10, puntaje_visitante: 13, ganador_nombre: "Titans eSports", duracion_minutos: 42, estadisticas_jugadores: [] },
      { numero: 3, tipo: "mapa", nombre: "Bind", seleccionado_por: "Decider", puntaje_local: 13, puntaje_visitante: 11, ganador_nombre: "Dragones MX", duracion_minutos: 45, estadisticas_jugadores: [] },
      { numero: 4, tipo: "mapa", nombre: "Split", seleccionado_por: "Titans eSports", puntaje_local: 6, puntaje_visitante: 13, ganador_nombre: "Titans eSports", duracion_minutos: 30, estadisticas_jugadores: [] },
      { numero: 5, tipo: "mapa", nombre: "Lotus", seleccionado_por: "Dragones MX", puntaje_local: 13, puntaje_visitante: 10, ganador_nombre: "Dragones MX", duracion_minutos: 43, estadisticas_jugadores: [] }
    ],
    veto_mapas: [
      { accion: "ban", equipo: "Dragones MX", mapa: "Icebox" },
      { accion: "ban", equipo: "Titans eSports", mapa: "Breeze" },
      { accion: "pick", equipo: "Dragones MX", mapa: "Ascent" },
      { accion: "pick", equipo: "Titans eSports", mapa: "Haven" },
      { accion: "pick", equipo: "Dragones MX", mapa: "Lotus" },
      { accion: "pick", equipo: "Titans eSports", mapa: "Split" },
      { accion: "decider", equipo: null, mapa: "Bind" }
    ],
    stream_url: "https://twitch.tv/esportsmexicotv/vod/10003"
  },

  // Final LATAM Open Series #3: Titans vs Dragones
  {
    _id: ObjectId("6650f0000000000000000004"),
    torneo_id: ObjectId("6650d0000000000000000002"),
    torneo_nombre: "LATAM Open Series #3",
    game_id: ObjectId("6650a0000000000000000001"),
    juego: "Valorant",
    categoria_juego: "Shooter",
    sub_genero_juego: "FPS Táctico",
    ronda: "Final",
    numero_ronda: 1,
    formato: "BO3",
    fecha_programada: ISODate("2024-05-20T18:00:00Z"),
    fecha_inicio_real: ISODate("2024-05-20T18:10:00Z"),
    fecha_fin: ISODate("2024-05-20T20:20:00Z"),
    estado: "finalizado",
    equipo_local: {
      equipo_id: ObjectId("6650c0000000000000000002"),
      nombre: "Titans eSports",
      subdivisiones_ganadas: 2,
      stats_equipo: { rondas_ganadas: 26, rondas_perdidas: 16, pistol_rounds_ganados: 3 }
    },
    equipo_visitante: {
      equipo_id: ObjectId("6650c0000000000000000001"),
      nombre: "Dragones MX",
      subdivisiones_ganadas: 0,
      stats_equipo: { rondas_ganadas: 16, rondas_perdidas: 26, pistol_rounds_ganados: 1 }
    },
    ganador: { equipo_id: ObjectId("6650c0000000000000000002"), nombre: "Titans eSports" },
    subdivisiones: [
      { numero: 1, tipo: "mapa", nombre: "Bind", seleccionado_por: "Titans eSports", puntaje_local: 13, puntaje_visitante: 8, ganador_nombre: "Titans eSports", duracion_minutos: 35, estadisticas_jugadores: [] },
      { numero: 2, tipo: "mapa", nombre: "Ascent", seleccionado_por: "Dragones MX", puntaje_local: 13, puntaje_visitante: 8, ganador_nombre: "Titans eSports", duracion_minutos: 33, estadisticas_jugadores: [] }
    ],
    veto_mapas: [
      { accion: "pick", equipo: "Titans eSports", mapa: "Bind" },
      { accion: "pick", equipo: "Dragones MX", mapa: "Ascent" },
      { accion: "decider", equipo: null, mapa: "Haven" }
    ],
    stream_url: "https://twitch.tv/esportsmexicotv/vod/10004"
  },

  // Final Liga MLB The Show: Diablos Rojos vs Toros Digitales
  {
    _id: ObjectId("6650f0000000000000000005"),
    torneo_id: ObjectId("6650d0000000000000000003"),
    torneo_nombre: "Liga Nacional MLB The Show 2024",
    game_id: ObjectId("6650a0000000000000000003"),
    juego: "MLB The Show 25",
    categoria_juego: "Deportes",
    sub_genero_juego: "Béisbol",
    ronda: "Final",
    numero_ronda: 1,
    formato: "BO1",
    fecha_programada: ISODate("2024-09-20T20:00:00Z"),
    fecha_inicio_real: ISODate("2024-09-20T20:03:00Z"),
    fecha_fin: ISODate("2024-09-20T21:15:00Z"),
    estado: "finalizado",
    equipo_local: {
      equipo_id: ObjectId("6650c0000000000000000004"),
      nombre: "Diablos Rojos eSports",
      subdivisiones_ganadas: 1,
      stats_equipo: { carreras_anotadas: 6, carreras_permitidas: 3, hits_equipo: 9, errores_equipo: 1 }
    },
    equipo_visitante: {
      equipo_id: ObjectId("6650c0000000000000000007"),
      nombre: "Toros Digitales",
      subdivisiones_ganadas: 0,
      stats_equipo: { carreras_anotadas: 3, carreras_permitidas: 6, hits_equipo: 5, errores_equipo: 2 }
    },
    ganador: { equipo_id: ObjectId("6650c0000000000000000004"), nombre: "Diablos Rojos eSports" },
    subdivisiones: [
      {
        numero: 1, tipo: "inning", nombre: "1er Inning",
        puntaje_local: 2, puntaje_visitante: 0,
        estadisticas_jugadores: [
          { jugador_id: ObjectId("6650b0000000000000000012"), gamertag: "PitcherKing_MX", equipo_nombre: "Diablos Rojos eSports", personaje: null,
            stats: { carreras: 1, hits: 2, home_runs: 1, rbi: 2, bases_robadas: 0, ponches_bateador: 0, innings_lanzados: 1.0, ponches_pitcher: 2, carreras_permitidas: 0, errores_defensivos: 0 } }
        ]
      },
      { numero: 2, tipo: "inning", nombre: "2do Inning", puntaje_local: 0, puntaje_visitante: 1, estadisticas_jugadores: [] },
      { numero: 3, tipo: "inning", nombre: "3er Inning", puntaje_local: 1, puntaje_visitante: 0, estadisticas_jugadores: [] },
      { numero: 4, tipo: "inning", nombre: "4to Inning", puntaje_local: 0, puntaje_visitante: 2, estadisticas_jugadores: [] },
      { numero: 5, tipo: "inning", nombre: "5to Inning", puntaje_local: 1, puntaje_visitante: 0, estadisticas_jugadores: [] },
      { numero: 6, tipo: "inning", nombre: "6to Inning", puntaje_local: 0, puntaje_visitante: 0, estadisticas_jugadores: [] },
      { numero: 7, tipo: "inning", nombre: "7mo Inning", puntaje_local: 2, puntaje_visitante: 0, estadisticas_jugadores: [] },
      { numero: 8, tipo: "inning", nombre: "8vo Inning", puntaje_local: 0, puntaje_visitante: 0, estadisticas_jugadores: [] },
      { numero: 9, tipo: "inning", nombre: "9no Inning", puntaje_local: 0, puntaje_visitante: 0, estadisticas_jugadores: [] }
    ],
    veto_mapas: null,
    stream_url: "https://youtube.com/watch?v=mlb_final_2024"
  }
]);

print("5 partidas insertadas en la colección 'matches'");
print("Verificación:");
db.matches.find({}, { torneo_nombre: 1, ronda: 1, "ganador.nombre": 1, juego: 1 }).forEach(function(m) {
  print("  [" + m.juego + "] " + m.torneo_nombre + " - " + m.ronda + " → Ganador: " + m.ganador.nombre);
});
