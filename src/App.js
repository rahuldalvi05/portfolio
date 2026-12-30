import { useEffect, useRef } from 'react';
import {
    BrowserRouter, Navigate, Route, Routes, matchPath, useLocation
} from 'react-router-dom';
import './App.css';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import CaseStudy from './Pages/CaseStudy';
import Education from './Pages/Education';
import Home from './Pages/Home';
import NotFound from './Pages/NotFound';
import Project from './Pages/Project';
import Resume from './Pages/Resume';
import WorkExperience from './Pages/WorkExperience';
import caseStudies from './caseStudies.json';
import { caseStudyPath, caseStudyRoute } from './caseStudyPath';
import { profile } from './portfolioData';
import paths from './routePaths.json';

const routes = [
    { path: paths.home, label: 'Home', Page: Home },
    { path: paths.projects, label: 'Projects', Page: Project },
    { path: paths.experience, label: 'Experience', Page: WorkExperience },
    { path: paths.education, label: 'Education', Page: Education },
    { path: paths.resume, label: 'Resume', Page: Resume }
];

function PortfolioLayout() {
    const { pathname, search, hash } = useLocation();
    const main = useRef(null);
    const previousPath = useRef(pathname);
    const route = routes.find(({ path }) => matchPath(path, pathname));
    const caseMatch = matchPath(caseStudyRoute, pathname);
    const study = caseStudies.find(({ id }) => id === caseMatch?.params.studyId);
    const pageTitle = study?.title ?? route?.label ?? 'Page not found';

    useEffect(() => {
        document.title = route?.path === paths.home
            ? profile.name
            : `${pageTitle} | ${profile.name}`;
    }, [pageTitle, route]);

    useEffect(() => {
        if (pathname === previousPath.current) return;
        previousPath.current = pathname;
        main.current.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [pathname]);

    // Redirect old bookmarked fragments without creating new fragment links.
    const oldSection = hash.slice(1);
    const oldStudy = caseStudies.find(({ id }) => id === oldSection);
    const isOldProjectLink = matchPath(paths.home, pathname) || matchPath(paths.projects, pathname);
    let redirectPath = pathname;
    if (isOldProjectLink && oldStudy) redirectPath = caseStudyPath(oldStudy.id);
    if (isOldProjectLink && oldSection === 'selected-work') redirectPath = paths.projects;

    return (
        <>
            {hash && <Navigate to={{ pathname: redirectPath, search }} replace />}
            <button className="skip-link" type="button" onClick={() => main.current.focus()}>
                Skip to content
            </button>
            <Navbar routes={routes} homePath={paths.home} />
            <main id="main" tabIndex={-1} ref={main}>
                <div className="route-screen" key={pathname}>
                    <Routes>
                        <Route path="/" element={<Navigate to={paths.home} replace />} />
                        {routes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
                        <Route path={caseStudyRoute} element={<CaseStudy />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default function App() {
    const basename = process.env.NODE_ENV === 'production' ? process.env.PUBLIC_URL : undefined;

    return (
        <BrowserRouter basename={basename}>
            <PortfolioLayout />
        </BrowserRouter>
    );
}
