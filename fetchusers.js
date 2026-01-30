import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fetchUsers() {
  try {
    const users = await prisma.user.findMany();
    console.log("Users:", users);
  } catch (error) {
    console.error(error);
  } finally {
    await prisma.$disconnect();
  }
}

fetchUsers();
