const { execSync } = require('child_process');
try {
  execSync('npm run build', { cwd: './mr-review-backend', stdio: 'inherit', shell: 'cmd.exe' });
  require('child_process').spawn('node', ['dist/main.js'], { cwd: './mr-review-backend', stdio: 'ignore', detached: true, shell: 'cmd.exe' }).unref();
  console.log('Backend built and started detached.');
} catch (err) {
  console.error(err.message);
}
