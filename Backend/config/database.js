module.exports = ({ env }) => ({
  connection: {
    client: env('DATABASE_CLIENT', 'sqlite'),
    connection: {
      filename: env('DATABASE_FILENAME', '.tmp/data.db'),
      ...(() => {
        if (env('DATABASE_CLIENT') === 'mysql2') {
          return {
            host: env('DATABASE_HOST'),
            port: env.int('DATABASE_PORT', 3306),
            database: env('DATABASE_NAME'),
            user: env('DATABASE_USERNAME'),
            password: env('DATABASE_PASSWORD'),
            ssl: env.bool('DATABASE_SSL', false),
            timezone: 'Z',
          };
        }
        if (env('DATABASE_CLIENT') === 'postgres') {
          return {
            host: env('DATABASE_HOST'),
            port: env.int('DATABASE_PORT', 5432),
            database: env('DATABASE_NAME'),
            user: env('DATABASE_USERNAME'),
            password: env('DATABASE_PASSWORD'),
            ssl: env.bool('DATABASE_SSL', false),
            timezone: 'Z',
          };
        }
        return {};
      })(),
    },
    useNullAsDefault: true,
  },
});
