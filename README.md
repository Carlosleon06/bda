# Plataforma de Torneos E-Sports LEON BON

Sistema para organizar torneos de videojuegos donde los equipos se registran, se generan brackets automaticamente, se registran resultados partida por partida, se calculan puntuaciones y se muestra un ranking global. Incluye sistema de apuestas virtuales entre usuarios.

## Tecnologias

- **Backend**: Java 17 + Spring Boot 3.2
- **Base de datos**: MongoDB 8.2
- **ORM**: Spring Data MongoDB
- **Frontend**: Thymeleaf + Bootstrap 5
- **Build**: Maven

## Estructura del Proyecto

```
├── README.md
├── pom.xml
├── docs/
│   └── esquema_esports.json          # Diseño completo del esquema NoSQL
├── scripts/
│   ├── 01_crear_bd_y_colecciones.js  # Crea la BD y 8 colecciones
│   ├── 02_insertar_games.js          # 7 juegos de ejemplo
│   ├── 03_insertar_players_teams.js  # 20 jugadores y 5 equipos
│   ├── 04_insertar_tournaments_matches.js  # 3 torneos y 5 partidas
│   ├── 05_insertar_users_bets_rankings.js  # 5 usuarios, 8 apuestas, 2 rankings
│   └── 06_crear_indices.js           # Indices de rendimiento
└── src/main/
    ├── java/com/leonbon/esports/
    │   ├── EsportsApplication.java   # Clase principal
    │   ├── model/                    # 8 modelos (mapean a colecciones MongoDB)
    │   ├── repository/               # 8 repositorios (acceso a datos)
    │   ├── service/                  # 8 servicios (logica de negocio)
    │   └── controller/               # 8 controladores (rutas web)
    └── resources/
        ├── application.properties    # Configuracion MongoDB
        ├── templates/                # Vistas HTML (Thymeleaf)
        └── static/css/              # Estilos CSS
```

## Base de Datos (8 colecciones)

| Coleccion | Documentos | Descripcion |
|-----------|-----------|-------------|
| games | 7 | Catalogo de juegos con stats dinamicas por genero |
| players | 20 | Jugadores con perfil y estadisticas por juego |
| teams | 5 | Equipos con roster, trofeos e historial |
| tournaments | 3 | Torneos con brackets, premios, sponsors y streams |
| matches | 5 | Partidas con subdivisiones y stats por jugador |
| users | 5 | Usuarios de la plataforma |
| bets | 8 | Apuestas virtuales sobre partidas |
| rankings | 2 | Rankings globales por juego y temporada |

## Categorias de Juegos

```
Shooter
├── FPS Tactico ─── Valorant
└── Battle Royale ── Fortnite, Apex Legends

MOBA
└── MOBA Clasico ── League of Legends

Deportes
├── Beisbol ──────── MLB The Show 25
├── Futbol Americano ── Madden NFL 25
└── Futbol ────────── EA FC 25
```

## Requisitos Previos

- Java 17 o superior
- Maven 3.8+
- MongoDB 8.2 corriendo en localhost:27017

## Instalacion y Ejecucion

### 1. Cargar datos iniciales en MongoDB

Abrir mongosh y ejecutar los scripts en orden:

```
load("scripts/01_crear_bd_y_colecciones.js")
load("scripts/02_insertar_games.js")
load("scripts/03_insertar_players_teams.js")
load("scripts/04_insertar_tournaments_matches.js")
load("scripts/05_insertar_users_bets_rankings.js")
load("scripts/06_crear_indices.js")
```

### 2. Ejecutar la aplicacion

```bash
mvn spring-boot:run
```

### 3. Abrir en el navegador

```
http://localhost:8080
```

## Funcionalidades

- **Gestion de jugadores**: Crear, editar, eliminar jugadores con perfil y estadisticas
- **Gestion de equipos**: Administrar equipos con roster, capitan y coach
- **Torneos**: Crear torneos con configuracion de formato, premios y reglas
- **Partidas**: Ver resultados con subdivisiones dinamicas (mapas, innings, cuartos)
- **Apuestas virtuales**: Sistema de apuestas con monedas virtuales
- **Rankings**: Rankings globales por juego y temporada
- **Multi-juego**: Soporte para FPS, MOBA, Battle Royale y Deportes con stats especificas

## Autor

LEON BON
