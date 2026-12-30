import PageLayout from '../Components/PageLayout';
import ResumeDownload from '../Components/ResumeDownload';
import { profile } from '../portfolioData';
import { resumeUrl } from '../resumeUrl';

export default function Resume() {
    return (
        <PageLayout title="Resume">
            <p className="lede">{profile.name} · {profile.title}</p>
            <p className="lede">Hands-on engineering leadership across full-stack applications, conversational AI, and distributed cloud systems.</p>
            <div className="actions">
                <ResumeDownload />
                <a className="button secondary" href={resumeUrl} target="_blank" rel="noopener noreferrer">View PDF</a>
            </div>
        </PageLayout>
    );
}
