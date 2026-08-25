CREATE CONSTRAINT person_id IF NOT EXISTS FOR (p:Person) REQUIRE p.id IS UNIQUE;
CREATE CONSTRAINT skill_name IF NOT EXISTS FOR (s:Skill) REQUIRE s.name IS UNIQUE;
CREATE INDEX job_title IF NOT EXISTS FOR (j:Job) ON (j.title);

// Graph shape:
// (:Person)-[:HAS_SKILL]->(:Skill)<-[:REQUIRES]-(:Job)
// (:Job)-[:AT_COMPANY]->(:Company)
