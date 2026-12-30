import { resumeUrl } from '../resumeUrl';

export default function ResumeDownload({ variant = 'primary' }) {
    return (
        <a className={`button ${variant}`} href={resumeUrl} download="Rahul-Dalvi-Resume.pdf">
            Download resume
        </a>
    );
}
