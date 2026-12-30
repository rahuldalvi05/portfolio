import { profile } from '../portfolioData';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-inner">
                <div>
                    <strong>{profile.name}</strong>
                    <p>{profile.location}</p>
                </div>
                <div className="footer-links">
                    {profile.links.map(({ label, href }) => <a key={label} href={href}>{label}</a>)}
                </div>
            </div>
        </footer>
    );
}
