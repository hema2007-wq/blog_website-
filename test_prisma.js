try {
    const { PrismaClient } = require('@prisma/client');
    console.log('PrismaClient found');
    const prisma = new PrismaClient();
    console.log('Instance created');
} catch (e) {
    console.error('Error importing PrismaClient:', e.message);
}
