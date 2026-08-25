MATCH (person:Person {id: $personId})-[:HAS_SKILL]->(skill:Skill)<-[:REQUIRES]-(job:Job)
WITH person, job, collect(skill.name) AS matchingSkills
RETURN job.title AS title,
       job.company AS company,
       job.location AS location,
       matchingSkills,
       round(100.0 * size(matchingSkills) /
         CASE WHEN size([(job)-[:REQUIRES]->(required:Skill) | required]) = 0
              THEN 1
              ELSE size([(job)-[:REQUIRES]->(required:Skill) | required]) END) AS match
ORDER BY match DESC
LIMIT 10;
