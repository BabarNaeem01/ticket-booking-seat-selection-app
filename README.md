# Ticket Booking Seat Selection App

## Overview

This project is a seat selection interface for a ticket booking workflow. It reads seat availability from MySQL, renders a grid-based seat map, prevents interaction with booked seats, and persists selected seats locally with AsyncStorage.

The project demonstrates interaction-heavy UI behavior, conditional rendering, and practical local persistence for temporary booking decisions.

## Architecture

```mermaid
flowchart LR
    A["Seat Grid UI"] --> B["Express API on port 4108"]
    B --> C["mysql2 pool"]
    C --> D["MySQL database: assignment3_app8"]
    A --> E["AsyncStorage selected seats"]
```

## Key Features

- Fetches seat availability from a dedicated MySQL table
- Visually distinguishes available, booked, and selected seats
- Prevents booked seats from being chosen
- Persists chosen seats in AsyncStorage
- Uses a focused, single-purpose booking interaction model

## Technology Stack

- React Native with Expo SDK 54
- AsyncStorage
- Express.js
- mysql2
- MySQL via XAMPP

## API Contract

### `GET /seats`

Returns:

```json
[
  {
    "id": 1,
    "label": "A1",
    "status": "available"
  }
]
```

## Database Design

Database: `assignment3_app8`

Table: `seats`

| Column | Type |
|---|---|
| id | INT, PK, AUTO_INCREMENT |
| label | VARCHAR(10) |
| status | ENUM('available','booked') |

## Interaction Model

```mermaid
flowchart TD
    A["Fetch seat availability"] --> B["Render grid"]
    B --> C["Tap seat"]
    C --> D{"Booked?"}
    D -->|Yes| E["Ignore interaction"]
    D -->|No| F["Toggle selected state"]
    F --> G["Save selected seats to AsyncStorage"]
```

## Project Structure

```text
.
├── App.js
├── AppMain.js
├── server.js
├── sql2.sql
├── package.json
└── .gitignore
```

## Run Locally

1. Start MySQL in XAMPP.
2. Import [`sql2.sql`](./sql2.sql).
3. Run `npm install`
4. Run `node server.js`
5. Run `npx expo start -c`

Backend port: `4108`

## Engineering Notes

- This app showcases stateful UI design rather than just data display.
- The seat map logic is intentionally readable and maps closely to real booking interactions.
