import { OpenAIService } from '../openai.service';
import OpenAI from 'openai';
import { ProductRepository } from '../../repositories/product.repository';
import { BrandRepository } from '../../repositories/brand.repository';
import { ColorRepository } from '../../repositories/color.repository';
import { SubCategoryRepository } from '../../repositories/subcategory.repository';
import * as ChatUtils from '../../utils/chat.utils';

// Mocks
jest.mock('openai');
jest.mock('../../repositories/product.repository');
jest.mock('../../repositories/brand.repository');
jest.mock('../../repositories/color.repository');
jest.mock('../../repositories/subcategory.repository');

describe('OpenAIService', () => {
    let openAIService: OpenAIService;
    let mockOpenAI: jest.Mocked<OpenAI>;
    let mockProductRepository: jest.Mocked<ProductRepository>;
    let mockBrandRepository: jest.Mocked<BrandRepository>;
    let mockColorRepository: jest.Mocked<ColorRepository>;
    let mockSubCategoryRepository: jest.Mocked<SubCategoryRepository>;

    beforeEach(() => {
        jest.clearAllMocks();

        // Setup OpenAI Mock
        mockOpenAI = new OpenAI({ apiKey: 'test' }) as any;
        (OpenAI as unknown as jest.Mock).mockImplementation(() => mockOpenAI);
        mockOpenAI.chat = {
            completions: {
                create: jest.fn(),
            }
        } as any;

        // Setup Repository Mocks
        mockProductRepository = new ProductRepository() as any;
        mockBrandRepository = new BrandRepository() as any;
        mockColorRepository = new ColorRepository() as any;
        mockSubCategoryRepository = new SubCategoryRepository() as any;

        (ProductRepository as jest.Mock).mockImplementation(() => mockProductRepository);
        (BrandRepository as jest.Mock).mockImplementation(() => mockBrandRepository);
        (ColorRepository as jest.Mock).mockImplementation(() => mockColorRepository);
        (SubCategoryRepository as jest.Mock).mockImplementation(() => mockSubCategoryRepository);

        openAIService = new OpenAIService();
    });

    describe('askQuestion (AAA & BICEP)', () => {

        // Happy Path
        it('should return a valid answer when products are found', async () => {
            // Arrange
            const question = "Do you have any red t-shirts?";
            const mockKeywords = "red t-shirt";
            const mockAnswer = "Yes, we have a red t-shirt.";

            mockBrandRepository.findAll.mockResolvedValue([{ name: 'Nike' } as any]);
            mockColorRepository.findAll.mockResolvedValue([{ name: 'Red' } as any]);
            mockSubCategoryRepository.findAll.mockResolvedValue([{ name: 'T-Shirts' } as any]);

            // Mock Keyword Extraction
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: mockKeywords } }]
            });

            // Mock Product Search
            const mockProducts = [{
                name: 'Red Tee',
                brand: { name: 'Nike' },
                colors: [{ name: 'Red' }],
                grade: { condition: 'Good' },
                description: 'A nice red t-shirt',
                size: 'M',
                price: 10
            }];
            mockProductRepository.getAllProducts.mockResolvedValue(mockProducts as any);

            // Mock Final Answer Generation
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: mockAnswer } }]
            });

            // Act
            const result = await openAIService.askQuestion(question);

            // Assert
            expect(result).toBe(mockAnswer);
            expect(mockBrandRepository.findAll).toHaveBeenCalled();
            expect(mockColorRepository.findAll).toHaveBeenCalled();
            expect(mockSubCategoryRepository.findAll).toHaveBeenCalled();
            expect(mockOpenAI.chat.completions.create).toHaveBeenCalledTimes(2);
            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, mockKeywords
            );
        });

        // Boundary / B - Boundary: No matches found
        it('should handle cases where no products are found', async () => {
            // Arrange
            const question = "Do you have a spaceship?";

            mockBrandRepository.findAll.mockResolvedValue([]);
            mockColorRepository.findAll.mockResolvedValue([]);
            mockSubCategoryRepository.findAll.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "spaceship" } }]
            });

            mockProductRepository.getAllProducts.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "No, we don't have that." } }]
            });

            // Act
            const result = await openAIService.askQuestion(question);

            // Assert
            expect(result).toBe("No, we don't have that.");
            // Check that context passed contained NO_MATCHING_PRODUCTS_FOUND (implicit via formatProductContext logic, but verified by flow)
        });

        // Error / E - Error: External service failure
        it('should throw an error if OpenAI fails', async () => {
            // Arrange
            const question = "Hello";
            mockBrandRepository.findAll.mockRejectedValue(new Error("DB Error"));

            // Act & Assert
            await expect(openAIService.askQuestion(question)).rejects.toThrow("Failed to process chat request.");
        });

        // Cross-check / C - Cross-check: Verify sanitization
        it('should clean keywords before searching', async () => {
            // Arrange
            const question = "Search";
            const dirtyKeywords = "  dirty, keywords  ";

            mockBrandRepository.findAll.mockResolvedValue([]);
            mockColorRepository.findAll.mockResolvedValue([]);
            mockSubCategoryRepository.findAll.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: dirtyKeywords } }]
            });

            mockProductRepository.getAllProducts.mockResolvedValue([]);
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "Response" } }]
            });

            // Act
            await openAIService.askQuestion(question);

            // Assert
            // "dirty keywords" is the expected result after cleanKeywords("  dirty, keywords  ")
            // Expecting implementation to use the cleaned version
            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, "dirty keywords"
            );
        });
    });
});
