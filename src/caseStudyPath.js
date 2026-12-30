import paths from './routePaths.json';

export const caseStudyRoute = `${paths.projects}/:studyId`;

export function caseStudyPath(id) {
    return `${paths.projects}/${id}`;
}
