module.exports = {
  apps: [
    {
      name: 'walubi-backend-api',
      script: './server/index.js',
      cwd: __dirname,
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development',
        PORT: 5000
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      max_memory_restart: '800M',
      watch: false,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      error_file: './server/logs/pm2-error.log',
      out_file: './server/logs/pm2-out.log',
      merge_logs: true
    }
  ]
};
