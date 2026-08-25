import { runQuery } from '../db/neo4j.js';

export const searchCompanies = (search) => runQuery(`
  MATCH (company:Company)
  WHERE toLower(company.name) CONTAINS toLower($search)
  OPTIONAL MATCH (job:Job)-[:AT_COMPANY]->(company)
  RETURN company.name AS company, company.industry AS industry,
         collect(DISTINCT job.title) AS openRoles
  ORDER BY company
`, { search });
