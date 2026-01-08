import { OpenAIService } from '../openai.service';
import OpenAI from 'openai';
import { ProductRepository } from '../../repositories/product.repository';
import { BrandRepository } from '../../repositories/brand.repository';
import { ColorRepository } from '../../repositories/color.repository';
import { SubCategoryRepository } from '../../repositories/subcategory.repository';
import { FAQRepository } from '../../repositories/faq.repository';
import * as ChatUtils from '../../utils/chat.utils';

// Mocks
jest.mock('openai');
jest.mock('../../repositories/product.repository');
jest.mock('../../repositories/brand.repository');
jest.mock('../../repositories/color.repository');
jest.mock('../../repositories/subcategory.repository');
jest.mock('../../repositories/faq.repository');

describe('OpenAIService', () => {
    let openAIService: OpenAIService;
    let mockOpenAI: jest.Mocked<OpenAI>;
    let mockProductRepository: jest.Mocked<ProductRepository>;
    let mockBrandRepository: jest.Mocked<BrandRepository>;
    let mockColorRepository: jest.Mocked<ColorRepository>;
    let mockSubCategoryRepository: jest.Mocked<SubCategoryRepository>;
    let mockFAQRepository: jest.Mocked<FAQRepository>;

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
        mockFAQRepository = new FAQRepository() as any;

        (ProductRepository as jest.Mock).mockImplementation(() => mockProductRepository);
        (BrandRepository as jest.Mock).mockImplementation(() => mockBrandRepository);
        (ColorRepository as jest.Mock).mockImplementation(() => mockColorRepository);
        (SubCategoryRepository as jest.Mock).mockImplementation(() => mockSubCategoryRepository);
        (FAQRepository as jest.Mock).mockImplementation(() => mockFAQRepository);

        openAIService = new OpenAIService();
    });

    describe('askQuestion (AAA & BICEP)', () => {

        // Happy Path - The standard execution flow
        // AAA Pattern (Arrange-Act-Assert) + FIRST Principle (Independent)
        it('should return a valid answer when products are found', async () => {
            // [ARRANGE] (AAA Principle): Set up the precise conditions for the test.
            // We define the inputs (question) and the expected outputs (mockKeywords, mockAnswer).
            // We also configure our mock dependencies to behave exactly as we need them to for this scenario.
            const question = "Do you have any red t-shirts?";
            const mockKeywords = "red t-shirt";
            const mockAnswer = "Yes, we have a red t-shirt.";

            mockBrandRepository.findAll.mockResolvedValue([{ name: 'Nike' } as any]);
            mockColorRepository.findAll.mockResolvedValue([{ name: 'Red' } as any]);
            mockSubCategoryRepository.findAll.mockResolvedValue([{ name: 'T-Shirts' } as any]);
            mockFAQRepository.findAll.mockResolvedValue([]);

            // Mocking the external OpenAI service to return structured data we can control.
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: mockKeywords } }]
            });

            // Mocking the database response to simulate finding a matching product.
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

            // Mocking the final AI response generation.
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: mockAnswer } }]
            });

            // [ACT]: Execute the specific function we are testing.
            // This is the trigger for the logic we set up in the Arrange phase.
            const result = await openAIService.askQuestion(question);

            // [ASSERT]: Verify that the result matches our expectations and that side effects (like service calls) happened correctly.
            // We check if the return value is correct AND if the mocked dependencies were called with the expected arguments.
            expect(result).toBe(mockAnswer);
            expect(mockBrandRepository.findAll).toHaveBeenCalled();
            expect(mockColorRepository.findAll).toHaveBeenCalled();
            expect(mockSubCategoryRepository.findAll).toHaveBeenCalled();
            expect(mockFAQRepository.findAll).toHaveBeenCalled();
            expect(mockOpenAI.chat.completions.create).toHaveBeenCalledTimes(2); // Verified logic: Extraction + Generation calls
            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, mockKeywords
            );
        });

        // [BICEP] - Boundary: Testing edge cases on the boundaries of valid input/state.
        // Here we test the "Zero Results" boundary - what happens when the DB is empty?
        it('should handle cases where no products are found', async () => {
            // [ARRANGE]
            const question = "Do you have a spaceship?";

            mockBrandRepository.findAll.mockResolvedValue([]);
            mockColorRepository.findAll.mockResolvedValue([]);
            mockSubCategoryRepository.findAll.mockResolvedValue([]);
            mockFAQRepository.findAll.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "spaceship" } }]
            });

            // Boundary Condition: Repository returns an empty array.
            mockProductRepository.getAllProducts.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "No, we don't have that." } }]
            });

            // [ACT]
            const result = await openAIService.askQuestion(question);

            // [ASSERT]
            expect(result).toBe("No, we don't have that.");
        });

        // [BICEP] - Error: Forcing error conditions to verify robust handling.
        // We simulate an external failure (DB or API error) to ensure the service fails gracefully or throws the expected error.
        it('should throw an error if OpenAI fails', async () => {
            // [ARRANGE]
            const question = "Hello";
            // Forcing an error in a dependency
            mockBrandRepository.findAll.mockRejectedValue(new Error("DB Error"));

            // [ACT] & [ASSERT]
            // We verify that the service catches the internal error and re-throws a standardized application error.
            await expect(openAIService.askQuestion(question)).rejects.toThrow("Failed to process chat request.");
        });

        // [BICEP] - Cross-check: Verifying logic using other means or checking internal transformations.
        // Here we cross-check that the 'cleanKeywords' utility was actually applied to the input before it hit the repository.
        it('should clean keywords before searching', async () => {
            // [ARRANGE]
            const question = "Search";
            const dirtyKeywords = "  dirty, keywords  ";

            mockBrandRepository.findAll.mockResolvedValue([]);
            mockColorRepository.findAll.mockResolvedValue([]);
            mockSubCategoryRepository.findAll.mockResolvedValue([]);
            mockFAQRepository.findAll.mockResolvedValue([]);

            // We return "dirty" data from the first AI step
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: dirtyKeywords } }]
            });

            mockProductRepository.getAllProducts.mockResolvedValue([]);
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: "Response" } }]
            });

            // [ACT]
            await openAIService.askQuestion(question);

            // [ASSERT]
            // We Verify that the repository was called with the CLEANED version ("dirty keywords"), not the original ("  dirty, keywords  ").
            // This confirms the internal data processing logic works as intended.
            expect(mockProductRepository.getAllProducts).toHaveBeenCalledWith(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, 'dirty keywords'
            );
        });

        // [FIRST] - Isolated: Verifying that chat history is correctly passed to the OpenAI completion call.
        // This ensures the bot can handle conversational context (F in FIRST).
        it('should pass chat history to the OpenAI completion call', async () => {
            // [ARRANGE]
            const question = 'Tell me more.';
            const history: { role: 'user' | 'assistant', content: string }[] = [
                { role: 'user', content: 'What is Swap Club?' },
                { role: 'assistant', content: 'Swap Club is a platform for swapping items.' }
            ];
            const mockAnswer = 'Sure, I can tell you more.';

            mockBrandRepository.findAll.mockResolvedValue([]);
            mockColorRepository.findAll.mockResolvedValue([]);
            mockSubCategoryRepository.findAll.mockResolvedValue([]);
            mockFAQRepository.findAll.mockResolvedValue([]);

            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: 'more' } }]
            });
            mockProductRepository.getAllProducts.mockResolvedValue([]);
            (mockOpenAI.chat.completions.create as jest.Mock).mockResolvedValueOnce({
                choices: [{ message: { content: mockAnswer } }]
            });

            // [ACT]
            const result = await openAIService.askQuestion(question, history);

            // [ASSERT]
            expect(result).toBe(mockAnswer);
            // RIGHT-BICEP: Check that the internal history is actually used in the prompt generation
            expect(mockOpenAI.chat.completions.create).toHaveBeenNthCalledWith(2, expect.objectContaining({
                messages: expect.arrayContaining([
                    ...history,
                    { role: 'user', content: question }
                ])
            }));
        });
    });
});
