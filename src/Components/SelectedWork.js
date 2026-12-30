import { Link } from 'react-router-dom';
import caseStudies from '../caseStudies.json';
import { caseStudyPath } from '../caseStudyPath';
import Section from './Section';

export default function SelectedWork() {
    return (
        <Section title="Engineering case studies">
            <p className="case-study-note">Public summaries of internal projects, focused on the problem and my contribution.</p>
            <div className="study-list">
                {caseStudies.map(({ id, company, title, problem, contribution, focus }) => (
                    <article className="study" key={id}>
                        <div className="study-story">
                            <p className="eyebrow">{company}</p>
                            <h3><Link to={caseStudyPath(id)}>{title}</Link></h3>
                            <p>{problem}</p>
                            <p className="study-contribution">{contribution}</p>
                        </div>
                        <div className="study-focus">{focus}</div>
                    </article>
                ))}
            </div>
        </Section>
    );
}
