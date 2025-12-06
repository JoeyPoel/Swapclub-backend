/**
 * @author Joris Mioulet
 */
import {
  Grade,
  Condition,
  DefectLevel,
  FabricTier,
  BrandTier,
  ProductState,
  Prisma,
} from "@prisma/client";
//expected data when creating a grade
export interface CreateGradeData {
  productLicensePlate: string;
  gradedByUserId: string;

  gradeDate?: Date;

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
}
//the interface that describes the functions
export interface GradeRepositoryInterface {
  create(data: CreateGradeData): Promise<Grade>;
}
