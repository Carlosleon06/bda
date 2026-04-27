// ============================================================
// SCRIPT 02: Insertar catálogo de juegos
// Plataforma de Torneos E-Sports LEON BON
// ============================================================

use("esports_leon_bon");

db.games.insertMany([
  {
    _id: ObjectId("6650a0000000000000000001"),
    nombre: "Valorant",
    categoria: "Shooter",
    sub_genero: "FPS Táctico",
    desarrollador: "Riot Games",
    plataformas: ["PC"],
    icono_url: "/games/valorant.png",
    jugadores_por_equipo: 5,
    terminologia: {
      subdivision_partida: "mapa",
      puntaje_nombre: "rondas",
      seleccion_personaje: "agente"
    },
    tiene_veto_mapas: true,
    mapas_disponibles: ["Ascent", "Bind", "Haven", "Split", "Icebox", "Breeze", "Lotus", "Sunset", "Abyss"],
    roles_disponibles: ["Duelista", "Controlador", "Centinela", "Iniciador"],
    stats_jugador_definidas: [
      { clave: "kills", nombre: "Eliminaciones", tipo: "int", categoria: "ofensiva" },
      { clave: "muertes", nombre: "Muertes", tipo: "int", categoria: "general" },
      { clave: "asistencias", nombre: "Asistencias", tipo: "int", categoria: "ofensiva" },
      { clave: "kda", nombre: "KDA", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "headshot_porcentaje", nombre: "% Headshot", tipo: "float", categoria: "ofensiva" },
      { clave: "damage_promedio", nombre: "Daño Promedio por Ronda", tipo: "float", categoria: "ofensiva" },
      { clave: "first_kills", nombre: "Primeras Eliminaciones", tipo: "int", categoria: "ofensiva" },
      { clave: "first_deaths", nombre: "Primeras Muertes", tipo: "int", categoria: "general" },
      { clave: "clutches_ganados", nombre: "Clutches Ganados", tipo: "int", categoria: "ofensiva" },
      { clave: "plantas_spike", nombre: "Plantas de Spike", tipo: "int", categoria: "objetivo" },
      { clave: "desactivaciones_spike", nombre: "Desactivaciones de Spike", tipo: "int", categoria: "objetivo" }
    ],
    stats_equipo_definidas: [
      { clave: "rondas_ganadas", nombre: "Rondas Ganadas", tipo: "int" },
      { clave: "rondas_perdidas", nombre: "Rondas Perdidas", tipo: "int" },
      { clave: "pistol_rounds_ganados", nombre: "Pistol Rounds Ganados", tipo: "int" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000002"),
    nombre: "League of Legends",
    categoria: "MOBA",
    sub_genero: "MOBA Clásico",
    desarrollador: "Riot Games",
    plataformas: ["PC"],
    icono_url: "/games/lol.png",
    jugadores_por_equipo: 5,
    terminologia: {
      subdivision_partida: "juego",
      puntaje_nombre: "nexos_destruidos",
      seleccion_personaje: "campeon"
    },
    tiene_veto_mapas: false,
    mapas_disponibles: ["Summoner's Rift"],
    roles_disponibles: ["Top", "Jungla", "Mid", "ADC", "Soporte"],
    stats_jugador_definidas: [
      { clave: "kills", nombre: "Eliminaciones", tipo: "int", categoria: "ofensiva" },
      { clave: "muertes", nombre: "Muertes", tipo: "int", categoria: "general" },
      { clave: "asistencias", nombre: "Asistencias", tipo: "int", categoria: "ofensiva" },
      { clave: "kda", nombre: "KDA", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "cs_totales", nombre: "Minions Eliminados (CS)", tipo: "int", categoria: "farmeo" },
      { clave: "cs_por_minuto", nombre: "CS por Minuto", tipo: "float", categoria: "farmeo", es_calculado: true },
      { clave: "oro_total", nombre: "Oro Total", tipo: "int", categoria: "economia" },
      { clave: "oro_por_minuto", nombre: "Oro por Minuto", tipo: "float", categoria: "economia", es_calculado: true },
      { clave: "damage_total", nombre: "Daño Total a Campeones", tipo: "int", categoria: "ofensiva" },
      { clave: "damage_recibido", nombre: "Daño Recibido", tipo: "int", categoria: "defensiva" },
      { clave: "vision_score", nombre: "Puntaje de Visión", tipo: "int", categoria: "utilidad" },
      { clave: "wards_colocados", nombre: "Wards Colocados", tipo: "int", categoria: "utilidad" },
      { clave: "torretas_destruidas", nombre: "Torretas Destruidas", tipo: "int", categoria: "objetivo" }
    ],
    stats_equipo_definidas: [
      { clave: "dragones", nombre: "Dragones Eliminados", tipo: "int" },
      { clave: "barones", nombre: "Barones Eliminados", tipo: "int" },
      { clave: "heraldos", nombre: "Heraldos Eliminados", tipo: "int" },
      { clave: "torretas_destruidas", nombre: "Torretas Destruidas", tipo: "int" },
      { clave: "first_blood", nombre: "Primera Sangre", tipo: "bool" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000003"),
    nombre: "MLB The Show 25",
    categoria: "Deportes",
    sub_genero: "Béisbol",
    desarrollador: "San Diego Studio",
    plataformas: ["PS5", "Xbox Series X", "PC"],
    icono_url: "/games/mlbtheshow25.png",
    jugadores_por_equipo: 1,
    terminologia: {
      subdivision_partida: "inning",
      puntaje_nombre: "carreras",
      seleccion_personaje: null
    },
    tiene_veto_mapas: false,
    mapas_disponibles: [],
    roles_disponibles: ["Pitcher", "Bateador", "Fielder"],
    stats_jugador_definidas: [
      { clave: "carreras", nombre: "Carreras", tipo: "int", categoria: "ofensiva" },
      { clave: "hits", nombre: "Hits", tipo: "int", categoria: "ofensiva" },
      { clave: "home_runs", nombre: "Home Runs", tipo: "int", categoria: "ofensiva" },
      { clave: "rbi", nombre: "Carreras Impulsadas", tipo: "int", categoria: "ofensiva" },
      { clave: "bases_robadas", nombre: "Bases Robadas", tipo: "int", categoria: "ofensiva" },
      { clave: "promedio_bateo", nombre: "Promedio de Bateo", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "ponches_bateador", nombre: "Ponches (como Bateador)", tipo: "int", categoria: "ofensiva" },
      { clave: "innings_lanzados", nombre: "Innings Lanzados", tipo: "float", categoria: "pitcheo" },
      { clave: "ponches_pitcher", nombre: "Ponches (como Pitcher)", tipo: "int", categoria: "pitcheo" },
      { clave: "carreras_permitidas", nombre: "Carreras Permitidas", tipo: "int", categoria: "pitcheo" },
      { clave: "era", nombre: "ERA", tipo: "float", categoria: "pitcheo", es_calculado: true },
      { clave: "errores_defensivos", nombre: "Errores Defensivos", tipo: "int", categoria: "defensiva" }
    ],
    stats_equipo_definidas: [
      { clave: "carreras_anotadas", nombre: "Carreras Anotadas", tipo: "int" },
      { clave: "carreras_permitidas", nombre: "Carreras Permitidas", tipo: "int" },
      { clave: "hits_equipo", nombre: "Hits del Equipo", tipo: "int" },
      { clave: "errores_equipo", nombre: "Errores del Equipo", tipo: "int" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000004"),
    nombre: "Madden NFL 25",
    categoria: "Deportes",
    sub_genero: "Fútbol Americano",
    desarrollador: "EA Tiburon",
    plataformas: ["PS5", "Xbox Series X", "PC"],
    icono_url: "/games/madden25.png",
    jugadores_por_equipo: 1,
    terminologia: {
      subdivision_partida: "cuarto",
      puntaje_nombre: "puntos",
      seleccion_personaje: null
    },
    tiene_veto_mapas: false,
    mapas_disponibles: [],
    roles_disponibles: [],
    stats_jugador_definidas: [
      { clave: "touchdowns_anotados", nombre: "Touchdowns Anotados", tipo: "int", categoria: "ofensiva" },
      { clave: "yardas_pase", nombre: "Yardas por Pase", tipo: "int", categoria: "ofensiva" },
      { clave: "yardas_carrera", nombre: "Yardas por Carrera", tipo: "int", categoria: "ofensiva" },
      { clave: "pases_completos", nombre: "Pases Completos", tipo: "int", categoria: "ofensiva" },
      { clave: "pases_intentados", nombre: "Pases Intentados", tipo: "int", categoria: "ofensiva" },
      { clave: "porcentaje_pase", nombre: "% de Pase Completo", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "intercepciones_lanzadas", nombre: "Intercepciones Lanzadas", tipo: "int", categoria: "ofensiva" },
      { clave: "fumbles", nombre: "Fumbles", tipo: "int", categoria: "ofensiva" },
      { clave: "sacks_realizados", nombre: "Sacks Realizados", tipo: "int", categoria: "defensiva" },
      { clave: "intercepciones_defensivas", nombre: "Intercepciones Defensivas", tipo: "int", categoria: "defensiva" },
      { clave: "tackles", nombre: "Tackles", tipo: "int", categoria: "defensiva" },
      { clave: "field_goals", nombre: "Field Goals", tipo: "int", categoria: "equipos_especiales" },
      { clave: "punts", nombre: "Punts", tipo: "int", categoria: "equipos_especiales" }
    ],
    stats_equipo_definidas: [
      { clave: "puntos_anotados", nombre: "Puntos Anotados", tipo: "int" },
      { clave: "puntos_permitidos", nombre: "Puntos Permitidos", tipo: "int" },
      { clave: "yardas_totales_ofensiva", nombre: "Yardas Totales (Ofensiva)", tipo: "int" },
      { clave: "turnovers", nombre: "Turnovers", tipo: "int" },
      { clave: "tiempo_posesion", nombre: "Tiempo de Posesión (min)", tipo: "float" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000005"),
    nombre: "EA FC 25",
    categoria: "Deportes",
    sub_genero: "Fútbol",
    desarrollador: "EA Vancouver",
    plataformas: ["PS5", "Xbox Series X", "PC"],
    icono_url: "/games/eafc25.png",
    jugadores_por_equipo: 1,
    terminologia: {
      subdivision_partida: "tiempo",
      puntaje_nombre: "goles",
      seleccion_personaje: null
    },
    tiene_veto_mapas: false,
    mapas_disponibles: [],
    roles_disponibles: [],
    stats_jugador_definidas: [
      { clave: "goles", nombre: "Goles", tipo: "int", categoria: "ofensiva" },
      { clave: "asistencias", nombre: "Asistencias", tipo: "int", categoria: "ofensiva" },
      { clave: "tiros_a_puerta", nombre: "Tiros a Puerta", tipo: "int", categoria: "ofensiva" },
      { clave: "tiros_totales", nombre: "Tiros Totales", tipo: "int", categoria: "ofensiva" },
      { clave: "posesion_porcentaje", nombre: "% Posesión", tipo: "float", categoria: "general" },
      { clave: "pases_completados", nombre: "Pases Completados", tipo: "int", categoria: "ofensiva" },
      { clave: "precision_pases", nombre: "% Precisión de Pases", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "tackles", nombre: "Tackles", tipo: "int", categoria: "defensiva" },
      { clave: "intercepciones", nombre: "Intercepciones", tipo: "int", categoria: "defensiva" },
      { clave: "faltas_cometidas", nombre: "Faltas Cometidas", tipo: "int", categoria: "general" },
      { clave: "tarjetas_amarillas", nombre: "Tarjetas Amarillas", tipo: "int", categoria: "general" },
      { clave: "tarjetas_rojas", nombre: "Tarjetas Rojas", tipo: "int", categoria: "general" },
      { clave: "atajadas", nombre: "Atajadas (Portero)", tipo: "int", categoria: "defensiva" },
      { clave: "corners", nombre: "Corners", tipo: "int", categoria: "ofensiva" }
    ],
    stats_equipo_definidas: [
      { clave: "goles_anotados", nombre: "Goles Anotados", tipo: "int" },
      { clave: "goles_recibidos", nombre: "Goles Recibidos", tipo: "int" },
      { clave: "posesion_promedio", nombre: "% Posesión Promedio", tipo: "float" },
      { clave: "tiros_a_puerta_equipo", nombre: "Tiros a Puerta", tipo: "int" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000006"),
    nombre: "Fortnite",
    categoria: "Shooter",
    sub_genero: "Battle Royale",
    desarrollador: "Epic Games",
    plataformas: ["PC", "PS5", "Xbox Series X", "Nintendo Switch", "Mobile"],
    icono_url: "/games/fortnite.png",
    jugadores_por_equipo: 4,
    terminologia: {
      subdivision_partida: "partida",
      puntaje_nombre: "posicion",
      seleccion_personaje: null
    },
    tiene_veto_mapas: false,
    mapas_disponibles: [],
    roles_disponibles: [],
    stats_jugador_definidas: [
      { clave: "kills", nombre: "Eliminaciones", tipo: "int", categoria: "ofensiva" },
      { clave: "partidas_normales", nombre: "Partidas Jugadas (Normal)", tipo: "int", categoria: "general" },
      { clave: "partidas_competitivas", nombre: "Partidas Jugadas (Competitivo)", tipo: "int", categoria: "general" },
      { clave: "victorias_normales", nombre: "Victorias (Normal)", tipo: "int", categoria: "general" },
      { clave: "victorias_competitivas", nombre: "Victorias (Competitivo)", tipo: "int", categoria: "general" },
      { clave: "kd", nombre: "K/D Ratio", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "top5", nombre: "Veces en Top 5", tipo: "int", categoria: "general" },
      { clave: "top10", nombre: "Veces en Top 10", tipo: "int", categoria: "general" },
      { clave: "promedio_posicion", nombre: "Promedio de Posición", tipo: "float", categoria: "general", es_calculado: true },
      { clave: "tiempo_supervivencia_promedio", nombre: "Tiempo Promedio Supervivencia (min)", tipo: "float", categoria: "general", es_calculado: true }
    ],
    stats_equipo_definidas: [
      { clave: "kills_equipo", nombre: "Eliminaciones del Equipo", tipo: "int" },
      { clave: "posicion_final", nombre: "Posición Final", tipo: "int" },
      { clave: "jugadores_vivos_al_final", nombre: "Jugadores Vivos al Final", tipo: "int" }
    ],
    activo: true
  },

  {
    _id: ObjectId("6650a0000000000000000007"),
    nombre: "Apex Legends",
    categoria: "Shooter",
    sub_genero: "Battle Royale",
    desarrollador: "Respawn Entertainment",
    plataformas: ["PC", "PS5", "Xbox Series X"],
    icono_url: "/games/apex.png",
    jugadores_por_equipo: 3,
    terminologia: {
      subdivision_partida: "partida",
      puntaje_nombre: "posicion",
      seleccion_personaje: "leyenda"
    },
    tiene_veto_mapas: false,
    mapas_disponibles: ["World's Edge", "Storm Point", "Broken Moon", "Kings Canyon"],
    roles_disponibles: ["Asalto", "Escaramuza", "Reconocimiento", "Controlador", "Soporte"],
    stats_jugador_definidas: [
      { clave: "kills", nombre: "Eliminaciones", tipo: "int", categoria: "ofensiva" },
      { clave: "partidas_normales", nombre: "Partidas Jugadas (Normal)", tipo: "int", categoria: "general" },
      { clave: "partidas_competitivas", nombre: "Partidas Jugadas (Ranked)", tipo: "int", categoria: "general" },
      { clave: "victorias_normales", nombre: "Victorias (Normal)", tipo: "int", categoria: "general" },
      { clave: "victorias_competitivas", nombre: "Victorias (Ranked)", tipo: "int", categoria: "general" },
      { clave: "kd", nombre: "K/D Ratio", tipo: "float", categoria: "ofensiva", es_calculado: true },
      { clave: "top5", nombre: "Veces en Top 5", tipo: "int", categoria: "general" },
      { clave: "top10", nombre: "Veces en Top 10", tipo: "int", categoria: "general" },
      { clave: "promedio_posicion", nombre: "Promedio de Posición", tipo: "float", categoria: "general", es_calculado: true },
      { clave: "tiempo_supervivencia_promedio", nombre: "Tiempo Promedio Supervivencia (min)", tipo: "float", categoria: "general", es_calculado: true }
    ],
    stats_equipo_definidas: [
      { clave: "kills_equipo", nombre: "Eliminaciones del Equipo", tipo: "int" },
      { clave: "posicion_final", nombre: "Posición Final", tipo: "int" },
      { clave: "jugadores_vivos_al_final", nombre: "Jugadores Vivos al Final", tipo: "int" }
    ],
    activo: true
  }
]);

print("7 juegos insertados en la colección 'games'");
print("Verificación:");
db.games.find({}, { nombre: 1, categoria: 1, sub_genero: 1 }).forEach(function(g) {
  print("  [" + g.categoria + " > " + g.sub_genero + "] " + g.nombre);
});
