const { createConfig } = require('@openedx/frontend-build');

const config = createConfig('jest', {
  // setupFilesAfterEnv is used after the jest environment has been loaded.  In general this is what you want.  
  // If you want to add config BEFORE jest loads, use setupFiles instead.  
  setupFilesAfterEnv: [
    '<rootDir>/src/setupTest.js',
  ],
  coveragePathIgnorePatterns: [
    'src/setupTest.js',
    'src/i18n',
  ],
});

// decode-uri-component (held at a patched release by "overrides" in package.json) is ESM-only, so it has
// to be transformed along with the @edx/@openedx packages. createConfig() appends arrays rather than
// replacing them, so the pattern is replaced here.
config.transformIgnorePatterns = [
  '/node_modules/(?!(@(open)?edx|decode-uri-component)/)',
];

module.exports = config;
