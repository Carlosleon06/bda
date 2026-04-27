// ============================================================
// SCRIPT 01: Crear base de datos y colecciones
// Plataforma de Torneos E-Sports LEON BON
// ============================================================
// Para ejecutar:
//   - MongoDB Compass: Abrir la terminal MongoSH (abajo) y pegar
//   - mongosh: mongosh < 01_crear_bd_y_colecciones.js
// ============================================================

use("esports_leon_bon");

db.dropDatabase();

use("esports_leon_bon");

db.createCollection("games");
db.createCollection("players");
db.createCollection("teams");
db.createCollection("tournaments");
db.createCollection("matches");
db.createCollection("users");
db.createCollection("bets");
db.createCollection("rankings");

print("========================================");
print("Base de datos: esports_leon_bon");
print("Colecciones creadas:");
db.getCollectionNames().forEach(function(col) {
  print("  - " + col);
});
print("========================================");
