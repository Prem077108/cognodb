import { driver } from '../src/db/neo4j.js';

const session = driver.session();
try {
    await session.run(`MATCH (n) DETACH DELETE n`);
    await session.run(`
    CREATE (p:Person {id: 'alex-morgan', name: 'Alex Morgan', role: 'Product-minded engineer'})
    CREATE (react:Skill {name: 'React'})
    CREATE (node:Skill {name: 'Node.js'})
    CREATE (graphql:Skill {name: 'GraphQL'})
    CREATE (ts:Skill {name: 'TypeScript'})
    CREATE (aws:Skill {name: 'AWS'})
    CREATE (k8s:Skill {name: 'Kubernetes'})
    CREATE (p)-[:HAS_SKILL]->(react)
    CREATE (p)-[:HAS_SKILL]->(node)
    CREATE (p)-[:HAS_SKILL]->(graphql)
    MERGE (fullstack:Job {title: 'Senior Full Stack Engineer', company: 'Northstar Labs'})
    SET fullstack.location = 'Remote'
    MERGE (fullstack)-[:REQUIRES]->(react)
    MERGE (fullstack)-[:REQUIRES]->(node)
    MERGE (platform:Job {title: 'Platform Engineer', company: 'Orbit Systems'})
    SET platform.location = 'New York, NY'
    MERGE (platform)-[:REQUIRES]->(node)
    MERGE (platform)-[:REQUIRES]->(k8s)
  `);
    console.log('Neo4j seed complete');
} finally {
    await session.close();
    await driver.close();
}
