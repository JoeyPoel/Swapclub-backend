import { ProductService } from '../product.service';
import { ProductRepositoryInterface } from '../../repositories/interfaces/product.repository.interface';
import { Category, Condition, Gender, Size } from '@prisma/client';
import { BadRequestError } from '../../errors/AppError';

// S - Single Responsibility Principle: This test file is solely responsible for testing the ProductService.
// It does not test the repository or the database connection.
describe('ProductService', () => {
    let productService: ProductService;
    let mockProductRepository: jest.Mocked<ProductRepositoryInterface>;

    // O - Open/Closed Principle: The setup is designed to be open for extension (adding new tests)
    // but closed for modification (we don't need to change the setup for every new test).
    beforeEach(() => {
        // D - Dependency Inversion Principle: ProductService depends on the abstraction (ProductRepositoryInterface),
        // not a concrete implementation. We inject a mock implementation here.
        mockProductRepository = {
            getAllProducts: jest.fn(),
            getProductById: jest.fn(),
            create: jest.fn(),
            publishProduct: jest.fn(),
            getProductCount: jest.fn(),
            getProductsByWalletNumber: jest.fn(),
            getProductCountByWalletNumber: jest.fn(),
        };

        // L - Liskov Substitution Principle: The mock object can be substituted for the real ProductRepository
        // because it adheres to the ProductRepositoryInterface contract.
        productService = new ProductService(mockProductRepository);
    });

    describe('getAllProducts', () => {
        // I - Interface Segregation Principle: We are testing the specific method 'getAllProducts' 
        // without needing to interact with or mock unrelated methods of the interface (like 'getProductById' in this specific test scope).
        it('should call repository with valid enum values', async () => {
            const category = Category.CLOTHING;
            const gender = Gender.MALE;
            const size = Size.M;
            const condition = Condition.NEW;

            await productService.getAllProducts(category, gender, size, condition);

            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(category, gender, size, condition, undefined, undefined, undefined, undefined, undefined, undefined);
        });

        // O - Open/Closed Principle: Extending service tests for new filters without modifying existing core logic tests.
        it('should call repository with brand, subcategory, and color arrays', async () => {
            const brand = [{ name: 'B1' }] as any;
            const subcategory = [{ name: 'S1' }] as any;
            const color = [{ name: 'C1' }] as any;

            await productService.getAllProducts(undefined, undefined, undefined, undefined, brand, subcategory, color);

            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(undefined, undefined, undefined, undefined, brand, subcategory, color, undefined, undefined, undefined);
        });

        it('should call repository with points range and keyword', async () => {
            const pointsMin = 10;
            const pointsMax = 50;
            const keyword = 'test';

            await productService.getAllProducts(undefined, undefined, undefined, undefined, undefined, undefined, undefined, pointsMin, pointsMax, keyword);

            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(undefined, undefined, undefined, undefined, undefined, undefined, undefined, pointsMin, pointsMax, keyword);
        });

        it('should allow undefined values', async () => {
            await productService.getAllProducts();

            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined);
        });

        it('should throw BadRequestError for invalid category', async () => {
            const invalidCategory = 'INVALID_CATEGORY' as Category;
            await expect(productService.getAllProducts(invalidCategory)).rejects.toThrow(BadRequestError);
            await expect(productService.getAllProducts(invalidCategory)).rejects.toThrow("Invalid category");
        });

        it('should throw BadRequestError for invalid gender', async () => {
            const invalidGender = 'INVALID_GENDER' as Gender;
            await expect(productService.getAllProducts(undefined, invalidGender)).rejects.toThrow(BadRequestError);
            await expect(productService.getAllProducts(undefined, invalidGender)).rejects.toThrow("Invalid gender");
        });

        it('should throw BadRequestError for invalid size', async () => {
            const invalidSize = 'INVALID_SIZE' as Size;
            await expect(productService.getAllProducts(undefined, undefined, invalidSize)).rejects.toThrow(BadRequestError);
            await expect(productService.getAllProducts(undefined, undefined, invalidSize)).rejects.toThrow("Invalid size");
        });

        it('should throw BadRequestError for invalid condition', async () => {
            const invalidCondition = 'INVALID_CONDITION' as Condition;
            await expect(productService.getAllProducts(undefined, undefined, undefined, invalidCondition)).rejects.toThrow(BadRequestError);
            await expect(productService.getAllProducts(undefined, undefined, undefined, invalidCondition)).rejects.toThrow("Invalid condition");
        });
    });
});

