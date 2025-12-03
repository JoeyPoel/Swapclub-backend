import { ProductRepository } from '../product.repository';
import { Category, Condition, Gender, Size } from '@prisma/client';
import prisma from '../../config/prisma';

// Mock the prisma client
jest.mock('../../config/prisma', () => ({
    __esModule: true,
    default: {
        product: {
            findMany: jest.fn(),
        },
    },
}));

describe('ProductRepository', () => {
    let repository: ProductRepository;
    const mockFindMany = prisma.product.findMany as jest.Mock;

    beforeEach(() => {
        repository = new ProductRepository();
        jest.clearAllMocks();
    });

    describe('getAllProducts', () => {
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
            });
            expect(result).toEqual(mockProducts);
        });

        it('should filter by category', async () => {
            const category = Category.JACKETS;
            mockFindMany.mockResolvedValue([]);

            await repository.getAllProducts(category);

            expect(mockFindMany).toHaveBeenCalledWith({
                where: {
                    category: category,
                    condition: undefined,
                    size: undefined,
                },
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
            });
        });

        it('should filter by multiple criteria', async () => {
            const category = Category.SHIRTS;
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
