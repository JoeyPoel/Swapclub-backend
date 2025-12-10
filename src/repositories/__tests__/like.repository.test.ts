import { LikeRepository } from '../like.repository';
import prisma from '../../config/prisma';

// Mock the prisma client
jest.mock('../../config/prisma', () => ({
    __esModule: true,
    default: {
        likedProduct: {
            create: jest.fn(),
            delete: jest.fn(),
            findMany: jest.fn(),
            findUnique: jest.fn(),
        },
    },
}));

describe('LikeRepository', () => {
    // DIP: Dependency Inversion Principle
    // We mock the dependency (PrismaClient) and inject it, rather than the repository depending on a concrete global instance.
    let repository: LikeRepository;

    // We create a mock object that satisfies the partial shape of the prisma client we need
    const mockPrisma = {
        likedProduct: {
            create: jest.fn(),
            delete: jest.fn(),
            findMany: jest.fn(),
            findUnique: jest.fn(),
        },
    } as unknown as typeof prisma;

    beforeEach(() => {
        // DIP: Injecting the mock dependency
        repository = new LikeRepository(mockPrisma);
        jest.clearAllMocks();
    });

    // SRP: Single Responsibility Principle
    // This test suite is solely responsible for verifying the behavior of the `addLike` method.
    describe('addLike', () => {
        it('should create a new like', async () => {
            const customerId = 'customer1';
            const productLicensePlate = 'prod1';
            const mockLike = { customerId, productLicensePlate, createdAt: new Date() };

            // mocking the injected dependency's method
            (mockPrisma.likedProduct.create as jest.Mock).mockResolvedValue(mockLike);

            const result = await repository.addLike(customerId, productLicensePlate);

            expect(mockPrisma.likedProduct.create).toHaveBeenCalledWith({
                data: {
                    customerId,
                    productLicensePlate,
                },
            });
            expect(result).toEqual(mockLike);
        });
    });

    // ISP: Interface Segregation Principle
    // The repository implements `LikeRepositoryInterface`, ensuring it only implements methods it actually needs/exposes.
    // Clients of this repository (like LikeService) depend on the interface, not this concrete class.
    describe('removeLike', () => {
        it('should remove a like', async () => {
            const customerId = 'customer1';
            const productLicensePlate = 'prod1';
            const mockLike = { customerId, productLicensePlate, createdAt: new Date() };

            (mockPrisma.likedProduct.delete as jest.Mock).mockResolvedValue(mockLike);

            const result = await repository.removeLike(customerId, productLicensePlate);

            expect(mockPrisma.likedProduct.delete).toHaveBeenCalledWith({
                where: {
                    customerId_productLicensePlate: {
                        customerId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toEqual(mockLike);
        });
    });

    // OCP: Open/Closed Principle
    // The repository design allows for extension (e.g., adding new query methods or using decorators for caching) without modifying the existing, tested source code.
    describe('getLikesByCustomer', () => {
        it('should return likes for a customer with product and grade included', async () => {
            const customerId = 'customer1';
            const mockLikes = [{ customerId, productLicensePlate: 'prod1' }];

            (mockPrisma.likedProduct.findMany as jest.Mock).mockResolvedValue(mockLikes);

            const result = await repository.getLikesByCustomer(customerId);

            expect(mockPrisma.likedProduct.findMany).toHaveBeenCalledWith({
                where: {
                    customerId,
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
        // LSP: Liskov Substitution Principle
        // Derived classes or implementations (if we had specific mock repositories for testing services)
        // must handle return types consistently
        it('should return a like if found', async () => {
            const customerId = 'customer1';
            const productLicensePlate = 'prod1';
            const mockLike = { customerId, productLicensePlate };

            (mockPrisma.likedProduct.findUnique as jest.Mock).mockResolvedValue(mockLike);

            const result = await repository.getLike(customerId, productLicensePlate);

            expect(mockPrisma.likedProduct.findUnique).toHaveBeenCalledWith({
                where: {
                    customerId_productLicensePlate: {
                        customerId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toEqual(mockLike);
        });

        it('should return null if like not found', async () => {
            const customerId = 'customer1';
            const productLicensePlate = 'prod1';

            (mockPrisma.likedProduct.findUnique as jest.Mock).mockResolvedValue(null);

            const result = await repository.getLike(customerId, productLicensePlate);

            expect(mockPrisma.likedProduct.findUnique).toHaveBeenCalledWith({
                where: {
                    customerId_productLicensePlate: {
                        customerId,
                        productLicensePlate,
                    },
                },
            });
            expect(result).toBeNull();
        });
    });
});
