export default function CaseStudyOverview({ flow, technologies }) {
    return (
        <aside className="case-card case-study-overview" aria-labelledby="project-flow-heading">
            <h2 id="project-flow-heading">Project flow</h2>
            <ol className="project-flow">
                {flow.map((step, index) => (
                    <li key={step}>
                        <span className="flow-step-number" aria-hidden="true">{index + 1}</span>
                        <span>{step}</span>
                    </li>
                ))}
            </ol>
            <h3>Tools and technologies</h3>
            <ul className="technology-list">
                {technologies.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
        </aside>
    );
}
