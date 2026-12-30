import { skillGroups } from '../portfolioData';
import Section from './Section';

export default function WhatIDo() {
    return (
        <Section title="Technical skills">
            <div className="card-grid">
                {skillGroups.map(({ title, skills }) => (
                    <article className="case-card" key={title}>
                        <h3>{title}</h3>
                        <ul className="bullets">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
                    </article>
                ))}
            </div>
        </Section>
    );
}
