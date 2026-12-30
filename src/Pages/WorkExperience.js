import PageLayout from '../Components/PageLayout';
import { roles } from '../portfolioData';

export default function WorkExperience() {
    return (
        <PageLayout title="Experience">
            <p className="lede">I lead engineering projects and contribute directly to full-stack applications, AI workflows, and the cloud services that run them.</p>
            <ol className="timeline">
                {roles.map(role => (
                    <li key={role.id}>
                        <div>
                            <p className="eyebrow">{role.duration}</p>
                            <p className="location">{role.location}</p>
                        </div>
                        <article>
                            <h2>{role.role}</h2>
                            <p className="company">{role.name}</p>
                            <ul className="bullets">{role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                        </article>
                    </li>
                ))}
            </ol>
        </PageLayout>
    );
}
