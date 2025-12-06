import { LikeRepository } from '../like.repository';
import prisma from '../../config/prisma';

// Mock the prisma client
jest.mock('../../config/prisma', () => ({
    __esModule: true,
    default: {
        like: {
            create: jest.fn(),
            delete: jest.fn(),
            findMany: jest.fn(),
            findUnique: jest.fn(),
        },
    },
}));

describe('LikeRepository', () => {
    let repository: LikeRepository;
    const mockCreate = prisma.like.create as jest.Mock;
    const mockDelete = prisma.like.delete as jest.Mock;
    const mockFindMany = prisma.like.findMany as jest.Mock;
    const mockFindUnique = prisma.like.findUnique as jest.Mock;

    beforeEach(() => {
        repository = new LikeRepository();
        jest.clearAllMocks();
    });

    describe('addLike', () => {
        it('should create a new like', async () => {
            const userId = 'user1';
            const productLicensePlate = 'prod1';
            const mockLike = { userId, productLicensePlate, createdAt: new Date() };

            mockCreate.mockResolvedValue(mockLike);

            const result = await repository.addLike(userId, productLicensePlate);

            expect(mockCreate).toHaveBeenCalledWith({
                data: {
                    userId,
                    productLicensePlate,
                },
            });
            expect(result).toEqual(mockLike);
        });
    });

    describe('removeLike', () => {
        it('should remove a like', async () => {
            const userId = 'user1';
            const productLicensePlate = 'prod1';
            const mockLike = { userId, productLicensePlate, createdAt: new Date() };

            mockDelete.mockResolvedValue(mockLike);

            const result = await repository.removeLike(userId, productLicensePlate);

            expect(mockDelete).toHaveBeenCalledWith({
                where: {
                    userId_productLicensePlate: {
                        userId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toEqual(mockLike);
        });
    });

    describe('getLikesByUser', () => {
        it('should return likes for a user with product and grade included', async () => {
            const userId = 'user1';
            const mockLikes = [{ userId, productLicensePlate: 'prod1' }];

            mockFindMany.mockResolvedValue(mockLikes);

            const result = await repository.getLikesByUser(userId);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    userId,
                },
                include: {
                    product: {
                        include: {
                            grade: true
                        }
                    },
                },
            });
            expect(result).toEqual(mockLikes);
        });
    });

    describe('getLike', () => {
        it('should return a like if found', async () => {
            const userId = 'user1';
            const productLicensePlate = 'prod1';
            const mockLike = { userId, productLicensePlate };

            mockFindUnique.mockResolvedValue(mockLike);

            const result = await repository.getLike(userId, productLicensePlate);

            expect(mockFindUnique).toHaveBeenCalledWith({
                where: {
                    userId_productLicensePlate: {
                        userId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toEqual(mockLike);
        });

        it('should return null if like not found', async () => {
            const userId = 'user1';
            const productLicensePlate = 'prod1';

            mockFindUnique.mockResolvedValue(null);

            const result = await repository.getLike(userId, productLicensePlate);

            expect(mockFindUnique).toHaveBeenCalledWith({
                where: {
                    userId_productLicensePlate: {
                        userId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toBeNull();
        });
    });
});
