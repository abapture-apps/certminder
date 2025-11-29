require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function checkExpirations() {
  try {
    const vendors = await prisma.vendor.findMany();
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);

    console.log('Checking for expiring certificates...\n');

    let count = 0;
    for (const vendor of vendors) {
      const expiryDate = new Date(vendor.expiryDate);
      const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24));

      // Check if expiring in the next 30 days (but not expired)
      if (daysUntilExpiry >= 0 && daysUntilExpiry <= 30) {
        console.log(`Sending email to ${vendor.email}`);
        console.log(`  Vendor: ${vendor.name}`);
        console.log(`  Certificate expires in ${daysUntilExpiry} days (${expiryDate.toLocaleDateString()})\n`);
        count++;
      }
    }

    if (count === 0) {
      console.log('No certificates expiring in the next 30 days.');
    } else {
      console.log(`Total: ${count} email(s) would be sent.`);
    }
  } catch (error) {
    console.error('Error checking expirations:', error);
  } finally {
    await prisma.$disconnect();
  }
}

checkExpirations();
