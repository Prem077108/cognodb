cd "C:\Users\PREMKUMAR123\Downloads\Cognodb assignment\skill-job-graph"
git push - u origin mainconst fallback = {
    profile: { name: 'Alex Morgan', role: 'Product-minded engineer', skills: ['React', 'Node.js', 'GraphQL'] },
    recommendations: [
        { title: 'Senior Full Stack Engineer', company: 'Northstar Labs', location: 'Remote', match: 94, skills: ['React', 'Node.js', 'GraphQL'] },
        { title: 'Platform Engineer', company: 'Orbit Systems', location: 'New York, NY', match: 86, skills: ['Node.js', 'AWS', 'Kubernetes'] },
        { title: 'Frontend Architect', company: 'Mosaic Health', location: 'Remote', match: 81, skills: ['React', 'TypeScript', 'GraphQL'] }
    ],
    gaps: [
        { skill: 'Kubernetes', demand: 88, related: 'Platform engineering' },
        { skill: 'TypeScript', demand: 79, related: 'Frontend architecture' },
        { skill: 'AWS', demand: 71, related: 'Cloud infrastructure' }
    ]
};

async function get(path, key) {
    try {
        const response = await fetch(`/api${path}`);
        if (!response.ok) throw new Error('API unavailable');
        return await response.json();
    } catch {
        return fallback[key];
    }
}

export const getProfile = () => get('/profile', 'profile');
export const getRecommendations = () => get('/recommendations', 'recommendations');
export const getSkillGaps = () => get('/skill-gaps', 'gaps');
