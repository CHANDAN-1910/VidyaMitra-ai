module.exports = {

  apps: [

    {

      name: "vidyamitra-backend",

      script: "server.js",

      // ✅ IMPORTANT: SINGLE INSTANCE (prevents socket/session issues)
      instances: 1,

      // ✅ Auto restart if crash happens
      autorestart: true,

      // ❌ Disable file watching in production (saves CPU)
      watch: false,

      // ✅ Restart if memory goes beyond limit
      max_memory_restart: "1G",

      // ✅ Production environment variables
      env: {

        NODE_ENV: "production",
        PORT: 5000

      },

      // (Optional but professional logging setup)
      log_date_format: "YYYY-MM-DD HH:mm:ss",

      merge_logs: true,

      error_file: "./logs/error.log",

      out_file: "./logs/out.log",

      log_file: "./logs/combined.log"

    }

  ]

};