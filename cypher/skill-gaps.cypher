MATCH (person:Person {id: $personId})-[:HAS_SKILL]->(owned:Skill)
WITH person, collect(owned.name) AS ownedSkills
MATCH (job:Job)-[:REQUIRES]->(missing:Skill)
WHERE NOT missing.name IN ownedSkills
RETURN missing.name AS skill,
       count(DISTINCT job) AS demand,
       collect(DISTINCT job.title)[..5] AS relevantRoles
ORDER BY demand DESC
LIMIT 10;
