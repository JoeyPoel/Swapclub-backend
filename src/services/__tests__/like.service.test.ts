import { LikeService } from "../like.service";
import { LikeRepositoryInterface } from "../../repositories/interfaces/like.repository.interface";
import { Like } from "@prisma/client";

describe("LikeService", () => {
    let likeService: LikeService;
    let mockLikeRepository: jest.Mocked<LikeRepositoryInterface>;

    beforeEach(() => {
        mockLikeRepository = {
            addLike: jest.fn(),
            removeLike: jest.fn(),
            getLikesByUser: jest.fn(),
            getLike: jest.fn(),
        };
        likeService = new LikeService(mockLikeRepository);
    });

    describe("toggleLike", () => {
        it("should add a like if it does not exist", async () => {
            const userId = "user1";
            const productLicensePlate = "prod1";
            const newLike: Like = { userId, productLicensePlate, createdAt: new Date() };

            mockLikeRepository.getLike.mockResolvedValue(null);
            mockLikeRepository.addLike.mockResolvedValue(newLike);

            const result = await likeService.toggleLike(userId, productLicensePlate);

            expect(mockLikeRepository.getLike).toHaveBeenCalledWith(userId, productLicensePlate);
            expect(mockLikeRepository.addLike).toHaveBeenCalledWith(userId, productLicensePlate);
            expect(mockLikeRepository.removeLike).not.toHaveBeenCalled();
            expect(result).toEqual({ liked: true, like: newLike });
        });

        it("should remove a like if it exists", async () => {
            const userId = "user1";
            const productLicensePlate = "prod1";
            const existingLike: Like = { userId, productLicensePlate, createdAt: new Date() };

            mockLikeRepository.getLike.mockResolvedValue(existingLike);
            mockLikeRepository.removeLike.mockResolvedValue(existingLike);

            const result = await likeService.toggleLike(userId, productLicensePlate);

            expect(mockLikeRepository.getLike).toHaveBeenCalledWith(userId, productLicensePlate);
            expect(mockLikeRepository.removeLike).toHaveBeenCalledWith(userId, productLicensePlate);
            expect(mockLikeRepository.addLike).not.toHaveBeenCalled();
            expect(result).toEqual({ liked: false });
        });
    });

    describe("getLikesByUser", () => {
        it("should return a list of likes for a user", async () => {
            const userId = "user1";
            const likes: Like[] = [
                { userId, productLicensePlate: "prod1", createdAt: new Date() },
                { userId, productLicensePlate: "prod2", createdAt: new Date() },
            ];

            mockLikeRepository.getLikesByUser.mockResolvedValue(likes);

            const result = await likeService.getLikesByUser(userId);

            expect(mockLikeRepository.getLikesByUser).toHaveBeenCalledWith(userId);
            expect(result).toEqual(likes);
        });
    });
});
