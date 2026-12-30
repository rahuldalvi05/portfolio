import PageLayout from '../Components/PageLayout';
import Section from '../Components/Section';
import SelectedWork from '../Components/SelectedWork';
import { projects } from '../portfolioData';

export default function Project() {
    return (
        <PageLayout title="Projects" className="project-page">
            <SelectedWork />
            <Section title="Personal projects">
                <div className="card-grid">
                    {projects.map(({ name, description, url }) => (
                        <article className="case-card" key={name}>
                            <h3>{name}</h3>
                            <p>{description}</p>
                            <a className="text-link" href={url}>View on GitHub <span className="sr-only">({name})</span><span aria-hidden="true"> ↗</span></a>
                        </article>
                    ))}
                </div>
            </Section>
        </PageLayout>
    );
}
