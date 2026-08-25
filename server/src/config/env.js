import 'dotenv/config';

export const config = {
    port: Number(process.env.PORT || 4000),
    neo4jUri: process.env.NEO4J_URI || 'neo4j://localhost:7687',
    neo4jUser: process.env.NEO4J_USER || 'neo4j',
    neo4jPassword: process.env.NEO4J_PASSWORD || 'password'
};
