import OpenAI from "openai";
import { ProductRepository } from "../repositories/product.repository";
import { Product } from "@prisma/client";

export class OpenAIService {
    private openai: OpenAI;
    private productRepository: ProductRepository;

    constructor() {
        if (!process.env.OPENAI_API_KEY) {
            console.warn("OPENAI_API_KEY is not defined in environment variables. Chat features will error.");
        }
        this.openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });
        this.productRepository = new ProductRepository();
    }

    /**
     * Handles a user question by searching for relevant products and generating an AI answer.
     * @param question The user's question.
     * @returns The AI's response.
     */
    public async askQuestion(question: string): Promise<string> {
        try {
            // 1. Extract keywords for simple search (naïve approach)
            // Ideally, we'd use a real keyword extractor or vector search, but this is a start.
            // We just pass the whole question as a 'keyword' if it's short, or pick first few words.
            // A better way for now: fetch ALL available products (or top 20 recent) and let AI filter if the dataset is small.
            // For this MVP, let's use the 'keyword' parameter of getAllProducts if the question contains specific keywords.
            // OR: Fetch a list of available products and context inject.

            // 1. IMPROVED: Use OpenAI to extract keywords first
            const keywordExtraction = await this.openai.chat.completions.create({
                messages: [
                    { role: "system", content: "Extract the most important search keywords from the user's question about clothing products."
                        + "Return ONLY the keywords separated by spaces. Do NOT use commas or other punctuation." +
                        "If no specific product is mentioned, return empty string." },
                    { role: "user", content: question },
                ],
                model: "gpt-3.5-turbo",
            });

            let keywords = keywordExtraction.choices[0].message.content?.trim() || "";
            // Extra cleaning just in case
            keywords = keywords.replace(/,/g, " ").replace(/\s+/g, " ").trim();

            console.log(`[OpenAI] Extracted Keywords: "${keywords}"`);

            // If keywords contain multiple words, we might want to search for the most specific one. 
            // ex: "adidas prices" -> searching "adidas prices" might fail. 
            // For now, let's take the first word as the primary search term if it's a brand query.
            // A better approach would be to pass the whole string and let the DB 'contains' handle it if it matches part of the name.
            let searchTerm = keywords;
            // If extracting multiple words, the simple 'contains' query might fail if words are not adjacent in DB.
            // Let's rely on the first keyword if multiple are present (likely the brand).
            if (keywords.split(" ").length > 1) {
                // searchTerm = keywords.split(" ")[0]; // This is risky but safer for "adidas prices" -> "adidas"
                // Actually, let's keep full string for "Louis Vuitton" but remove generic words like "price".
                // Ideally, we teach the extractor to ONLY return the Product Name/Brand entities.
            }

            const products = await this.productRepository.getAllProducts(
                undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined,
                searchTerm.length > 2 ? searchTerm : undefined
            );

            console.log(`[OpenAI] User Question: "${question}"`);
            console.log(`[OpenAI] Found ${products.length} products in DB.`);

            // Limit context to avoid token limits
            const contextProducts = products.slice(0, 10);

            // FIX: Explicitly handle empty list to prevent hallucinations
            let productContext = "NO_MATCHING_PRODUCTS_FOUND";
            if (contextProducts.length > 0) {
                productContext = contextProducts.map(p => {
                    const condition = (p as any).grade?.condition || 'Unknown';
                    const brandName = p.brand ? p.brand.name : 'Unknown Brand';
                    return `- ${p.name} (${brandName}): ${p.description}, Size: ${p.size}, Price: ${p.price}, Condition: ${condition}`;
                }).join("\n");
            }

            const systemPrompt = `You are a helpful and enthusiastic assistant for "Swap Club", a marketplace for swapping clothing items.
            
            Context:
            The user is asking about products. Here is a list of relevant products currently available in our catalog matches their search:
            ${productContext.trim()}
            
            Important Instructions:
            1. Use ONLY the products provided in the list above to answer the question.
            2. If the context says matches "NO_MATCHING_PRODUCTS_FOUND", you MUST state that no products were found. Do NOT invent products. Do NOT list generic prices.
            3. Be concise and friendly.`;

            const completion = await this.openai.chat.completions.create({
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: question },
                ],
                model: "gpt-3.5-turbo",
            });

            return completion.choices[0].message.content || "I'm sorry, I couldn't generate a response.";

        } catch (error) {
            console.error("OpenAI Error:", error);
            throw new Error("Failed to process chat request.");
        }
    }
}
