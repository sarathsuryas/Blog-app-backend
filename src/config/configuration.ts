// config/configuration.ts
export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,

  database: {
    uri: process.env.MONGODB_URI,
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
  },

  frontend: {
    url: process.env.FRONTEND_URL,
  },

  env: process.env.NODE_ENV,
});
