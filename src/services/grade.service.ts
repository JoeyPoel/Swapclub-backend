/**
 * @author Joris Mioulet
 * Service for the grade table
 */

import prisma from "../config/prisma";
import { GradeRepository } from "../repositories/grade.repository";
import { Status, Condition, DefectLevel, FabricTier, BrandTier, ProductState, Prisma } from "@prisma/client";
//type that specifies how the product is defined
type ProductInput = {
  brand: string;
  gender: string;
  category: string;
  price: number;
};

//type that specifies how the grade is defined
type GradingInput = {
  condition: Condition;
  defectLevel: DefectLevel;
  fabricTier: FabricTier;
  brandTier: BrandTier;
  productState: ProductState;

  basePoints: number;
  totalMultiplier: number;
  finalScore: number;
  formula: string;
  answers: Prisma.InputJsonValue;    
  selections: Prisma.InputJsonValue; 
};
//what the backend expects
export type CreateGradePayload = {
  walletNumber: string;
  product: ProductInput;
  grading: GradingInput;
};

export class GradingService{
    public constructor(
        private gradeRepository: GradeRepository 
    ) {}
  /**
   * Create the grade in two steps. 
   * first create the product,
   * then create the grade and link it to the created producted
   */
 async createGrade(payload: CreateGradePayload, gradedByUserId: string) {
    const { walletNumber, product, grading } = payload;
    //fetch the wallet scanned by employee
    const wallet = await prisma.wallet.findUnique({
      where: { walletNumber },
    });

    if (!wallet) {
      throw new Error("Wallet not found");
    }

    //Create the product
    const createdProduct = await prisma.product.create({
      data: {
        brand: product.brand,
        gender: product.gender,
        category: product.category,
        pictures: [],
        price: product.price,
        status: Status.IN_STOCK,
        walletNumber: wallet.walletNumber,
        gradedBy: gradedByUserId,
      },
    });

    // Create Grade and link to product
    const grade = await this.gradeRepository.create({
        productLicensePlate: createdProduct.licensePlate,
        gradedByUserId,

        gradeDate: new Date(),
        condition: grading.condition,
        defectLevel: grading.defectLevel,
        fabricTier: grading.fabricTier,
        brandTier: grading.brandTier,
        productState: grading.productState,

        basePoints: grading.basePoints,
        totalMultiplier: grading.totalMultiplier,
        finalScore: grading.finalScore,
        formula: grading.formula,
        answers: grading.answers,
        selections: grading.selections,
    });
    //return a json object that has product and grade seperate.
    return { product: createdProduct, grade };
  }
}


