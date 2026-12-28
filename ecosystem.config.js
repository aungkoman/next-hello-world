module.exports = {
  apps: [
    {
      name: "qr-menu",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: ["start", "--hostname", "127.0.0.1", "--port", process.env.PORT || "3000"],
      env: { NODE_ENV: "production" },
      instances: 1,
      exec_mode: "fork",
    },
  ],
};
