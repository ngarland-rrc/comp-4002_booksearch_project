import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

export class AccountAddressRepository {
  async findAll(userId: string) {
    return await prisma.recipient.findMany({
      where: { userId },
    });
  }

  async create(
    userId: string,
    data: { name: string; phone: string; address: string }
  ) {
    const name = data.name?.trim() || '';
    const phone = data.phone?.trim() || '';
    const address = data.address?.trim() || '';

    return await prisma.$transaction(async (tx) => {
      await tx.user.upsert({
        where: { id: userId },
        update: {},
        create: { id: userId },
      });

      return await tx.recipient.create({
        data: {
          userId,
          name,
          phone,
          address,
        },
      });
    });
  }
}