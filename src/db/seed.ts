import { prisma } from '@/db/prisma';
import { sampleData } from '@/db/sample-data';

async function main() {
  for (const user of sampleData.users) {
    await prisma.user.create({
      data: user,
    });
  }
}

main();