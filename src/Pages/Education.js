import PageLayout from '../Components/PageLayout';
import Section from '../Components/Section';

export default function Education() {
    return (
        <PageLayout title="Education">
            <article className="case-card degree">
                <p className="eyebrow">May 2021</p>
                <h2>B.Tech in Information Technology</h2>
                <p>Sardar Patel Institute of Technology, University of Mumbai</p>
                <p className="impact">CGPA 8.7/10</p>
            </article>
            <Section title="Certifications and training">
                <div className="card-grid">
                    <article className="case-card">
                        <p className="eyebrow">Dec 2023 – Dec 2026</p>
                        <h3>AWS Certified Cloud Practitioner</h3>
                        <p>Amazon Web Services</p>
                    </article>
                    <article className="case-card">
                        <p className="eyebrow">Completed 2021</p>
                        <h3>Angular – The Complete Guide</h3>
                        <p>Udemy</p>
                    </article>
                </div>
            </Section>
        </PageLayout>
    );
}
