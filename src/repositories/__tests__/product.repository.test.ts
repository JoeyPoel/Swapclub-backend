import { ProductRepository } from '../product.repository';
import { Category, Condition, Gender, Size } from '@prisma/client';
import prisma from '../../config/prisma';

// Mock the prisma client
// D - Dependency Inversion Principle: The ProductRepository depends on the Prisma client.
// In this test, we invert the control by injecting a mock implementation of the Prisma client,
// allowing us to test the repository in isolation from the actual database.
jest.mock('../../config/prisma', () => ({
    __esModule: true,
    default: {
        product: {
            findMany: jest.fn(),
        },
    },
}));

// S - Single Responsibility Principle: This test file is solely responsible for testing the ProductRepository.
// It verifies the interaction with the Prisma client and the repository logic.
describe('ProductRepository', () => {
    let repository: ProductRepository;
    const mockFindMany = prisma.product.findMany as jest.Mock;

    // O - Open/Closed Principle: The setup is designed to be open for extension (adding new tests)
    // but closed for modification (we don't need to change the setup for every new test).
    beforeEach(() => {
        // L - Liskov Substitution Principle: The mocked Prisma client substitutes the real one,
        // fulfilling the contract expected by the ProductRepository.
        repository = new ProductRepository();
        jest.clearAllMocks();
    });

    describe('getAllProducts', () => {
        // I - Interface Segregation Principle: We are testing the specific method 'getAllProducts'
        // and its interaction with the database, without needing to mock unrelated parts of the Prisma client.
        it('should return all products when no filters are provided', async () => {
            const mockProducts = [{ id: '1', name: 'Product 1' }];
            mockFindMany.mockResolvedValue(mockProducts);

            const result = await repository.getAllProducts();

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: undefined,
                    condition: undefined,
                    size: undefined,
                },
                include: { grade: true }
            });
            expect(result).toEqual(mockProducts);
        });

        it('should filter by category', async () => {
            const category = Category.CLOTHING;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(category);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: category,
                    condition: undefined,
                    size: undefined,
                },
                include: { grade: true }
            });
        });

        it('should filter by gender (MALE includes UNISEX)', async () => {
            const gender = Gender.MALE;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(undefined, gender);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: undefined,
                    condition: undefined,
                    size: undefined,
                    gender: { in: [Gender.MALE, Gender.UNISEX] },
                },
                include: { grade: true }
            });
        });

        it('should filter by gender (FEMALE includes UNISEX)', async () => {
            const gender = Gender.FEMALE;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(undefined, gender);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: undefined,
                    condition: undefined,
                    size: undefined,
                    gender: { in: [Gender.FEMALE, Gender.UNISEX] },
                },
                include: { grade: true }
            });
        });

        it('should filter by gender (UNISEX only)', async () => {
            const gender = Gender.UNISEX;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(undefined, gender);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: undefined,
                    condition: undefined,
                    size: undefined,
                    gender: Gender.UNISEX,
                },
                include: { grade: true }
            });
        });

        it('should filter by multiple criteria', async () => {
            const category = Category.CLOTHING;
            const gender = Gender.FEMALE;
            const size = Size.M;
            const condition = Condition.NEW;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(category, gender, size, condition);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: category,
                    condition: condition,
                    size: size,
                    gender: { in: [Gender.FEMALE, Gender.UNISEX] },
                },
                include: { grade: true }
            });
        });

        it('should throw InternalServerError if prisma fails', async () => {
            const error = new Error('Database error');
            mockFindMany.mockRejectedValue(error);
            const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => { });

            await expect(repository.getAllProducts()).rejects.toThrow('Failed to retrieve products.');

            expect(consoleSpy).toHaveBeenCalledWith("Error fetching products:", error);
            consoleSpy.mockRestore();
        });
    });
});
