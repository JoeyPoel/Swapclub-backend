import OpenAI from "openai";
import { ProductRepository } from "../repositories/product.repository";
import { BrandRepository } from "../repositories/brand.repository";
import { ColorRepository } from "../repositories/color.repository";
import { SubCategoryRepository } from "../repositories/subcategory.repository";
import { FAQRepository } from "../repositories/faq.repository";
import { Product } from "@prisma/client";
import { KEYWORD_EXTRACTION_PROMPT, SYSTEM_RESPONSE_PROMPT } from "../prompts/chat.prompts";
import { formatProductContext, formatFAQContext, cleanKeywords } from "../utils/chat.utils";

/**
 * Service responsible for Natural Language Processing (NLP) interactions using OpenAI.
 * 
 * SOLID Principles applied:
 * - Single Responsibility Principle (SRP): This class focuses solely on coordinating AI interactions and RAG (Retrieval-Augmented Generation).
 *   It delegates database access to specific repositories.
 * - Open/Closed Principle: The prompt logic is separated into `chat.prompts.ts`, allowing prompt engineering without modifying the core service logic.
 */
export class OpenAIService {
    private openai: OpenAI;

    // Dependencies (Repositories)
    private productRepository: ProductRepository;
    private brandRepository: BrandRepository;
    private colorRepository: ColorRepository;
    private subCategoryRepository: SubCategoryRepository;
    private faqRepository: FAQRepository;

    constructor() {
        if (!process.env.OPENAI_API_KEY) {
            console.warn("OPENAI_API_KEY is not defined in environment variables. Chat features will error.");
        }

        // Initialize OpenAI Client
        this.openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        // Initialize Repositories (Data Access Layer)
        // In a stricter Dependency Injection setup, these would be passed via constructor arguments.
        this.productRepository = new ProductRepository();
        this.brandRepository = new BrandRepository();
        this.colorRepository = new ColorRepository();
        this.subCategoryRepository = new SubCategoryRepository();
        this.faqRepository = new FAQRepository();
    }

    /**
     * Handles a user question by searching for relevant products and generating an AI answer.
     * Implements a RAG (Retrieval-Augmented Generation) pipeline:
     * 1. Extract Keywords (using domain knowledge from DB).
     * 2. Search Database (using extracted terms).
     * 3. Generate Answer (using retrieved product context).
     * 
     * @param question The user's natural language question.
     * @param history Optional conversation history.
     * @returns The AI's generated response string.
     */
    public async askQuestion(question: string, history: { role: 'user' | 'assistant', content: string }[] = []): Promise<string> {
        try {
            // STEP 1: Retrieval-Augmented Keyword Extraction
            // We fetch valid entities (Brands, Colors, Types) to guide the AI in extracting relevant search terms.
            // This prevents the AI from guessing or using generic synonyms that don't match our DB.
            const allBrands = await this.brandRepository.findAll();
            const allColors = await this.colorRepository.findAll();
            const allSubCategories = await this.subCategoryRepository.findAll();

            const validBrands = allBrands.map(b => b.name).join(", ");
            const validColors = allColors.map(c => c.name).join(", ");
            const validSubCategories = allSubCategories.map(s => s.name).join(", ");
            const validCategories = "Clothing, Shoes, Accessories, Books and Games, Cosmetics, House Items, Kids";

            // Call OpenAI to extract precise keywords based on our schema
            const keywordExtraction = await this.openai.chat.completions.create({
                messages: [
                    {
                        // Use the imported prompt template (Separation of Concerns)
                        role: "system", content: KEYWORD_EXTRACTION_PROMPT(validBrands, validColors, validSubCategories, validCategories)
                    },
                    { role: "user", content: question },
                ],
                model: "gpt-4o-mini", // Efficient model for extraction
            });

            let keywords = keywordExtraction.choices[0].message.content?.trim() || "";
            // Sanitize extraction output
            keywords = cleanKeywords(keywords);

            console.log(`[OpenAI] Extracted Keywords: "${keywords}"`);

            let searchTerm = keywords;

            // Logic to handle multi-word keywords vs single specific terms can be expanded here.
            // Currently using the raw extracted string which works well with the repository's 'contains' logic.

            // STEP 2: Database Search
            // Query the product repository using the extracted keywords.
            // The repository implementation handles the complexity of mapping keywords to fields (Brand, Name, Description, etc.)
            const products = await this.productRepository.getAllProducts(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
                searchTerm.length > 2 ? searchTerm : undefined
            );

            console.log(`[OpenAI] User Question: "${question}"`);
            console.log(`[OpenAI] Found ${products.length} products in DB.`);

            // Limit context size for performance and token usage
            const contextProducts = products.slice(0, 10);

            // STEP 3: Context Preparation
            // We fetch all FAQs to give the AI general knowledge about Swap Club.
            // For larger FAQ sets, we would use semantic search (embeddings), 
            // but for a small set, providing all is more reliable.
            const faqs = await this.faqRepository.findAll();

            // Format the retrieved data into clear strings for the AI.
            const productContext = formatProductContext(contextProducts);
            const faqContext = formatFAQContext(faqs);

            console.log(`[OpenAI] Generated Product Context:\n${productContext}`);
            console.log(`[OpenAI] Generated FAQ Context:\n${faqContext}`);

            // STEP 4: Final Response Generation
            // Send the context and original question to the AI to form a natural language answer.
            const systemPrompt = SYSTEM_RESPONSE_PROMPT(productContext, faqContext);

            const completion = await this.openai.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    ...history,
                    { role: "user", content: question },
                ],
                model: "gpt-4o-mini", // using 4o-mini for less tokens and faster response
            });

            return completion.choices[0].message.content || "I'm sorry, I couldn't generate a response.";

        } catch (error) {
            console.error("OpenAI Error:", error);
            throw new Error("Failed to process chat request.");
        }
    }
}

