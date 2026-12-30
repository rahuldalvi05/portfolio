import { Link } from 'react-router-dom';
import PageLayout from '../Components/PageLayout';
import paths from '../routePaths.json';

export default function NotFound() {
    return (
        <PageLayout title="Page not found">
            <p className="lede"><Link className="text-link" to={paths.home}>Go to the homepage</Link></p>
        </PageLayout>
    );
}
