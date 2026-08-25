# Skill Job Graph

A small career intelligence app that models people, skills, jobs, and companies in Neo4j. The React client presents role recommendations and the highest-value skill gaps for a profile.

## Structure

- `client/`: Vite + React dashboard
- `server/`: Express API and Neo4j driver integration
- `cypher/`: schema and graph queries

## Run locally

1. Install dependencies:

   ```powershell
   cd client; npm install
   cd ../server; npm install
   ```

2. Copy `.env.example` to `.env` and set the Neo4j connection values.

3. Start Neo4j, apply `cypher/schema.cypher`, then seed the graph:

   ```powershell
   cd server
   npm run seed
   ```

4. Start the API and client in separate terminals:

   ```powershell
   cd server; npm run dev
   cd client; npm run dev
   ```

Open <http://localhost:5173>. The client includes sample fallback data when Neo4j is not running, so the interface can still be explored.

## API

- `GET /api/health`
- `GET /api/profile`
- `GET /api/recommendations`
- `GET /api/skill-gaps`
