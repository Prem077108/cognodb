import * as graphService from '../services/graphService.js';

const withGraphError = (handler) => async (req, res) => {
    try {
        res.json(await handler());
    } catch (error) {
        res.status(503).json({ error: 'Graph database unavailable', detail: error.message });
    }
};

export const profile = withGraphError(() => graphService.getProfile());
export const recommendations = withGraphError(() => graphService.getRecommendations());
export const skillGaps = withGraphError(() => graphService.getSkillGaps());
