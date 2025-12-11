const { series, rimraf, copy } = require('nps-utils');

const tslint = (files) => `tslint -p tsconfig.json -c tslint.json '${files}'`;

module.exports = {
    scripts: {
        // Development server
        serve: {
            script: series(
                'nps lint',
                'nodemon --exec ts-node-dev --respawn --transpile-only src/server.ts'
            ),
            description: 'Run development server with linting'
        },

        build: {
            script: series(
                'nps clean',
                'nps lint',
                'tsc',
                'nps copy'  // This will now copy .env
            ),
            description: 'Builds the app into the dist directory'
        },

        copy: {
            script: copy('.env', 'dist/.env'),
            description: 'Copy .env to dist'
        },

        // Lint
        lint: {
            script: tslint('./src/**/*.ts'),
            description: 'Runs TSLint over your project'
        },

        // Clean dist folder
        clean: {
            script: rimraf('dist'),
            description: 'Remove dist directory'
        },

        copy: {
            script: 'echo "No assets to copy"',
            description: 'Copy assets to dist'
        },

        start: {
            script: 'node dist/server.js',
            description: 'Start production server'
        },

        'build:clean': {
            script: series('nps clean', 'nps build'),
            description: 'Clean and build'
        },
    }
};