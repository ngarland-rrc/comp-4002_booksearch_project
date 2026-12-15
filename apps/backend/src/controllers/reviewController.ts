
import type { Request, Response } from "express";
import { getAuth } from "@clerk/express";
import type { Review } from "../../../../shared/types/review";
import { reviewService } from "../services/reviewService";

export const reviewController = {
    async add(req: Request, res: Response) {
        const { userId } = getAuth(req);

        if (!userId) {
            return res.status(401).json({ error: "You must be signed in to submit a review." });
        }

        const review = await reviewService.addReview(
            Number(req.params.id),
            req.body as Omit<Review, "id" | "bookId">,
            userId
        );

        res.status(201).json(review);
    }
};