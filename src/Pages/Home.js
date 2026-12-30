import { Link } from 'react-router-dom';
import OrbitGraphic from '../Components/OrbitGraphic';
import ResumeDownload from '../Components/ResumeDownload';
import SelectedWork from '../Components/SelectedWork';
import WhatIDo from '../Components/WhatIDo';
import caseStudies from '../caseStudies.json';
import { caseStudyPath } from '../caseStudyPath';
import { profile } from '../portfolioData';
import paths from '../routePaths.json';
import './Home.css';

const featuredWork = caseStudies.filter(study => study.featured);

export default function Home() {
    return (
        <div className="container motion-home">
            <section className="motion-hero" aria-labelledby="hero-title">
                <div className="motion-copy">
                    <p className="eyebrow">{profile.name} · {profile.title}</p>
                    <h1 id="hero-title">I lead teams and build <em>Full Stack and AI applications.</em></h1>
                    <p className="lede">At Johnson &amp; Johnson, I lead the development of an agentic AI chatbot that answers questions about clinical operations and builds dashboards on demand from live data.</p>
                    <div className="actions">
                        <Link className="button primary" to={paths.projects}>Explore my work <span aria-hidden="true">→</span></Link>
                        <ResumeDownload variant="secondary" />
                    </div>
                </div>
                <OrbitGraphic />
            </section>
            <section className="feature-row" aria-label="Featured Johnson and Johnson work">
                {featuredWork.map(({ id, featured }) => (
                    <Link to={caseStudyPath(id)} key={id}>
                        <span className="eyebrow">{featured.label}</span>
                        <strong>{featured.title}</strong>
                        <span className="feature-arrow" aria-hidden="true">↗</span>
                    </Link>
                ))}
            </section>
            <SelectedWork />
            <WhatIDo />
        </div>
    );
}
