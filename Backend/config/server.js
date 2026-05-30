module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  keys: env.array('APP_KEYS'),
  app: {
    keys: env.array('APP_KEYS'),
  },
});