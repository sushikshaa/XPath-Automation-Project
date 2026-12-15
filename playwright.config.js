
import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    testMatch: '**/*.spec.js',

    fullyParallel: true,
    retries: 2,

    use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'on',
        trace: 'on',
    },

    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['junit', { outputFile: 'test-results/results.xml' }],
    ],
});
