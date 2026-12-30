import { Link, useParams } from 'react-router-dom';
import CaseStudyOverview from '../Components/CaseStudyOverview';
import PageLayout from '../Components/PageLayout';
import caseStudies from '../caseStudies.json';
import paths from '../routePaths.json';
import NotFound from './NotFound';

export default function CaseStudy() {
    const { studyId } = useParams();
    const study = caseStudies.find(({ id }) => id === studyId);

    if (!study) return <NotFound />;

    return (
        <PageLayout title={study.title} className="case-study-page">
            <p className="eyebrow">{study.company} · {study.focus}</p>
            <div className="case-study-layout">
                <section className="case-card case-study-detail case-study-problem">
                    <h2>The problem</h2>
                    <p>{study.details.problem}</p>
                </section>
                <CaseStudyOverview flow={study.overview.flow} technologies={study.overview.technologies} />
                <section className="case-card case-study-detail case-study-contribution">
                    <h2>My contribution</h2>
                    <dl className="technical-contributions">
                        {study.details.contributions.map(({ label, text }) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>
            <Link className="text-link case-study-back" to={paths.projects}>← All projects</Link>
        </PageLayout>
    );
}
