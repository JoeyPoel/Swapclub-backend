import { Product, Brand, Color, Grade, FAQ } from "@prisma/client";

/**
 * Formats a list of products into a context string for the AI.
 * Handles the "No Results" case and formats each product with its relevant attributes.
 * 
 * @param products List of products from the database (including relations)
 * @returns Formatted string context
 */
export const formatProductContext = (products: (Product & { brand: Brand | null; colors?: Color[]; grade: Grade | null })[]): string => {
    if (products.length === 0) {
        return "NO_MATCHING_PRODUCTS_FOUND";
    }

    return products.map(p => {
        const condition = p.grade?.condition || 'Unknown';
        const brandName = p.brand ? p.brand.name : 'Unknown Brand';
        // Flatten relation data (Colors) for the prompt
        const colors = p.colors?.map(c => c.name).join(", ") || "Unknown Color";

        return `- ${p.name} (ID: ${p.licensePlate}, Brand: ${brandName}): ${p.description}, Size: ${p.size}, Price: ${p.price}, Condition: ${condition}, Color: ${colors}`;
    }).join("\n");
};

/**
 * Formats a list of FAQs into a context string for the AI.
 * 
 * @param faqs List of FAQs from the database
 * @returns Formatted string context
 */
export const formatFAQContext = (faqs: FAQ[]): string => {
    if (faqs.length === 0) {
        return "NO_FAQ_FOUND";
    }

    return faqs.map(f => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");
};

/**
 * Cleans user input or AI output keywords by removing special characters and extra spaces.
 * @param text Raw text
 * @returns Cleaned text
 */
export const cleanKeywords = (text: string): string => {
    return text.replace(/,/g, " ").replace(/\s+/g, " ").trim();
};
