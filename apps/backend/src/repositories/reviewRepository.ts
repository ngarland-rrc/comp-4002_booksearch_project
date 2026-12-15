import { prisma } from "../db/prisma";
import type { Review } from "../../../../shared/types/review";


export const reviewRepository = {
    async create(
        bookId: number,
        review: Omit<Review, "id" | "bookId">,
        userId: string
    ): Promise<Review> {
        await prisma.user.upsert({
            where: { id: userId },
            create: {
                id: userId,
                username: review.reviewerName
            },
            update: {
                username: review.reviewerName
            }
        });

        return prisma.review.create({
            data: {
                ...review,
                bookId,
                userId
            }
        });
    }
};
