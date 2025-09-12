/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  coverageProvider: 'v8',
  moduleFileExtensions: ['js', 'mjs', 'cjs', 'json', 'node'],
  transform: {
    '^.+\\.m?js$': 'babel-jest',
  },
  testEnvironment: 'jest-environment-node',
};

export default config;
