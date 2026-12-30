const { copyFileSync, mkdirSync } = require('node:fs');
const { join, resolve } = require('node:path');
const caseStudies = require('../src/caseStudies.json');
const paths = require('../src/routePaths.json');

const buildDirectory = resolve(process.env.BUILD_PATH || 'build');
const entryFile = join(buildDirectory, 'index.html');
const routes = [
    ...Object.values(paths),
    ...caseStudies.map(({ id }) => `${paths.projects}/${id}`)
];

// Static hosts can serve the app directly when a visitor opens a deep link.
for (const route of routes) {
    const directory = join(buildDirectory, route.slice(1));
    mkdirSync(directory, { recursive: true });
    copyFileSync(entryFile, join(directory, 'index.html'));
}
copyFileSync(entryFile, join(buildDirectory, '404.html'));
