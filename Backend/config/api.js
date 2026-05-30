module.exports = ({ env }) => ({
  responses: {
    privateAttributes: [],
  },
  rest: {
    defaultLimit: 25,
    max_limit: 100,
    prefix: '/api',
    singular_by_default: false,
    normalizeOutput: true,
  },
});
