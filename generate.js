const { execSync } = require('child_process');
try {
    console.log('Running prisma generate...');
    execSync('npx prisma generate', {
        stdio: 'inherit',
        env: { ...process.env, DATABASE_URL: 'file:./dev.db' }
    });
    console.log('Success!');
} catch (e) {
    console.error('Failed:', e.message);
}
