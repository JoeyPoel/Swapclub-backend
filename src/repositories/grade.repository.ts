/**
 * @author Joris Mioulet
 */
import { Grade } from "@prisma/client";
import prisma from "../config/prisma";
import {
  CreateGradeData,
  GradeRepositoryInterface,
} from "./interfaces/grade.repository.interface";
//Repository to handle the requests to the database
export class GradeRepository implements GradeRepositoryInterface {
//create functionality
  async create(data: CreateGradeData): Promise<Grade> {
    return prisma.grade.create({
      data: {
        productLicensePlate: data.productLicensePlate,
        gradedByUserId: data.gradedByUserId,

        gradeDate: data.gradeDate,
        condition: data.condition,
        defectLevel: data.defectLevel,
        fabricTier: data.fabricTier,
        brandTier: data.brandTier,
        productState: data.productState,

        basePoints: data.basePoints,
        totalMultiplier: data.totalMultiplier,
        finalScore: data.finalScore,
        formula: data.formula,
        answers: data.answers,
        selections: data.selections,
      },
    });
  }
}

