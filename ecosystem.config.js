module.exports = {
  apps: [
    {
      name: "vidyamitra-backend-1",
      script: "./backend/server.js",
      env: {
        PORT: 5000
      }
    },

    {
      name: "vidyamitra-backend-2",
      script: "./backend/server.js",
      env: {
        PORT: 5001
      }
    },

    {
      name: "vidyamitra-backend-3",
      script: "./backend/server.js",
      env: {
        PORT: 5002
      }
    }
  ]
};