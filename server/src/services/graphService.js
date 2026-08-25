import { runQuery } from '../db/neo4j.js';

export const getProfile = async () => {
    const [record] = await runQuery(`MATCH (p:Person {id: $id}) RETURN p`, { id: 'alex-morgan' });
    return record?.p?.properties || null;
};

export const getRecommendations = async () => {
    const records = await runQuery(`MATCH (p:Person {id: $id})-[:HAS_SKILL]->(s:Skill)<-[:REQUIRES]-(j:Job) RETURN j.title AS title, j.company AS company, j.location AS location, collect(s.name) AS skills, count(s) AS overlap ORDER BY overlap DESC LIMIT 10`, { id: 'alex-morgan' });
    return records.map(({ title, company, location, skills, overlap }) => ({ title, company, location, skills, match: overlap.toNumber() * 20 }));
};

export const getSkillGaps = async () => {
    const records = await runQuery(`MATCH (p:Person {id: $id})-[:HAS_SKILL]->(owned:Skill) WITH p, collect(owned.name) AS skills MATCH (j:Job)-[:REQUIRES]->(missing:Skill) WHERE NOT missing.name IN skills RETURN missing.name AS skill, count(j) AS demand ORDER BY demand DESC LIMIT 10`, { id: 'alex-morgan' });
    return records.map(({ skill, demand }) => ({ skill, demand: demand.toNumber() * 20, related: 'Recommended role skill' }));
};
