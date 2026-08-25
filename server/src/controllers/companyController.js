import { searchCompanies } from '../services/companyService.js';

export async function search(req, res) {
    const term = String(req.query.q || '').trim();
    if (!term) return res.status(400).json({ error: 'Query parameter q is required' });
    try {
        res.json(await searchCompanies(term));
    } catch (error) {
        res.status(503).json({ error: 'Graph database unavailable', detail: error.message });
    }
}
