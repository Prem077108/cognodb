import { useEffect, useState } from 'react';
import { getProfile, getRecommendations, getSkillGaps } from './services/api.js';

function SkillChip({ children, muted = false }) {
    return <span className={`skill-chip${muted ? ' muted' : ''}`}>{children}</span>;
}

function App() {
    const [profile, setProfile] = useState(null);
    const [recommendations, setRecommendations] = useState([]);
    const [gaps, setGaps] = useState([]);

    useEffect(() => {
        Promise.all([getProfile(), getRecommendations(), getSkillGaps()]).then(([nextProfile, nextRecommendations, nextGaps]) => {
            setProfile(nextProfile);
            setRecommendations(nextRecommendations);
            setGaps(nextGaps);
        });
    }, []);

    return (
        <main className="app-shell">
            <nav className="topbar">
                <div className="brand"><span className="brand-mark">S</span><span>skillgraph</span></div>
                <div className="nav-links"><a className="active" href="#overview">Overview</a><a href="#jobs">Jobs</a><a href="#skills">Skills</a></div>
                <button className="avatar" aria-label="Open profile">AM</button>
            </nav>
            <section className="hero" id="overview">
                <div><p className="eyebrow">CAREER INTELLIGENCE / 2026</p><h1>See where your skills<br /><em>can take you next.</em></h1><p className="hero-copy">A living map of your experience, the roles it unlocks, and the smallest steps to get there.</p></div>
                <div className="orbit-art" aria-hidden="true"><span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /><div className="orbit-core">{profile?.name?.split(' ').map((part) => part[0]).join('') || 'AM'}</div></div>
            </section>
            <section className="metrics"><div><strong>84%</strong><span>profile strength</span></div><div><strong>12</strong><span>roles in reach</span></div><div><strong>3</strong><span>high-value gaps</span></div><div><strong>+28%</strong><span>market momentum</span></div></section>
            <section className="content-grid">
                <div className="panel recommendations" id="jobs"><div className="panel-heading"><div><p className="eyebrow">MATCHED FOR YOU</p><h2>Roles in reach</h2></div><button className="text-button">View all <span>→</span></button></div>{recommendations.map((job) => <article className="job" key={job.title}><div className="company-icon">{job.company[0]}</div><div className="job-info"><h3>{job.title}</h3><p>{job.company} <span>·</span> {job.location}</p><div>{job.skills.map((skill) => <SkillChip key={skill}>{skill}</SkillChip>)}</div></div><div className="match"><strong>{job.match}%</strong><span>match</span></div></article>)}</div>
                <div className="panel gaps" id="skills"><div className="panel-heading"><div><p className="eyebrow">YOUR NEXT MOVE</p><h2>Skill gaps</h2></div><button className="icon-button" aria-label="Add skill">+</button></div><p className="panel-copy">Skills that would open the most relevant opportunities in your graph.</p>{gaps.map((gap) => <div className="gap" key={gap.skill}><div className="gap-label"><strong>{gap.skill}</strong><span>{gap.related}</span></div><div className="progress"><i style={{ width: `${gap.demand}%` }} /></div><span className="demand">{gap.demand}%</span></div>)}<button className="outline-button">Explore learning paths <span>↗</span></button></div>
            </section>
            <footer><span>Last graph sync · Today, 09:42</span><span className="status"><i /> Graph is healthy</span></footer>
        </main>
    );
}

export default App;
