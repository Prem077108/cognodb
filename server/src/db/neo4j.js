import neo4j from 'neo4j-driver';
import { config } from '../config/env.js';

export const driver = neo4j.driver(config.neo4jUri, neo4j.auth.basic(config.neo4jUser, config.neo4jPassword));

export async function runQuery(query, params = {}) {
    const session = driver.session();
    try {
        const result = await session.run(query, params);
        return result.records.map((record) => record.toObject());
    } finally {
        await session.close();
    }
}
