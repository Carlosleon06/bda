// ============================================================
// SCRIPT 06: Crear índices
// Plataforma de Torneos E-Sports LEON BON
// ============================================================

use("esports_leon_bon");

// GAMES
db.games.createIndex({ nombre: 1 }, { unique: true });
db.games.createIndex({ categoria: 1 });
db.games.createIndex({ sub_genero: 1 });
db.games.createIndex({ categoria: 1, sub_genero: 1 });

// PLAYERS
db.players.createIndex({ gamertag: 1 }, { unique: true });
db.players.createIndex({ email: 1 }, { unique: true });
db.players.createIndex({ "equipo_actual.equipo_id": 1 });
db.players.createIndex({ "juego_principal.game_id": 1 });
db.players.createIndex({ pais: 1 });
db.players.createIndex({ "estadisticas_por_juego.game_id": 1 });

// TEAMS
db.teams.createIndex({ nombre: 1 }, { unique: true });
db.teams.createIndex({ tag: 1 }, { unique: true });
db.teams.createIndex({ region: 1 });
db.teams.createIndex({ "juegos_activos.game_id": 1 });
db.teams.createIndex({ activo: 1 });

// TOURNAMENTS
db.tournaments.createIndex({ game_id: 1 });
db.tournaments.createIndex({ estado: 1 });
db.tournaments.createIndex({ "fechas.inicio_competencia": 1 });
db.tournaments.createIndex({ game_id: 1, estado: 1 });

// MATCHES
db.matches.createIndex({ torneo_id: 1 });
db.matches.createIndex({ game_id: 1 });
db.matches.createIndex({ estado: 1 });
db.matches.createIndex({ fecha_programada: 1 });
db.matches.createIndex({ torneo_id: 1, numero_ronda: 1 });

// USERS
db.users.createIndex({ username: 1 }, { unique: true });
db.users.createIndex({ email: 1 }, { unique: true });

// BETS
db.bets.createIndex({ usuario_id: 1 });
db.bets.createIndex({ partida_id: 1 });
db.bets.createIndex({ estado: 1 });
db.bets.createIndex({ usuario_id: 1, estado: 1 });

// RANKINGS
db.rankings.createIndex({ game_id: 1, temporada: 1 }, { unique: true });

print("========================================");
print("Índices creados exitosamente");
print("========================================");
var colecciones = ["games", "players", "teams", "tournaments", "matches", "users", "bets", "rankings"];
colecciones.forEach(function(col) {
  var indices = db.getCollection(col).getIndexes();
  print("\n" + col + " (" + indices.length + " índices):");
  indices.forEach(function(idx) {
    print("  - " + JSON.stringify(idx.key) + (idx.unique ? " [UNIQUE]" : ""));
  });
});
