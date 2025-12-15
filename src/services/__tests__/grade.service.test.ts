/**
 * GradeService Unit Tests
 * -------------------------------------------------------
 * Structure:
 *  - Arrange: setup mocks & input
 *  - Act: call service under test
 *  - Assert: verify behavior & result
 */

import { GradingService, CreateGradePayload } from "../grade.service";
import prisma from "../../config/prisma";
import { GradeRepository } from "../../repositories/grade.repository";

jest.mock("../../config/prisma", () => ({
  __esModule: true,
  default: {
    wallet: {
      findUnique: jest.fn(),
    },
    product: {
      create: jest.fn(),
    },
    grade: {
      create: jest.fn(),
    },
    brand: {
      findFirst: jest.fn(),
    },
    color: {
      findFirst: jest.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  wallet: { findUnique: jest.Mock };
  product: { create: jest.Mock };
  grade: { create: jest.Mock };
  brand: { findFirst: jest.Mock };
  color: { findFirst: jest.Mock };
};

describe("GradingService.createGrade", () => {
  let service: GradingService;
  beforeEach(() => {

    service = new GradingService(new GradeRepository());
    jest.clearAllMocks();
  });

  it("creates a product and a grade and returns both", async () => {
    // -----------------------
    // Arrange (Setup)
    // -----------------------

    const gradedByUserId = "admin-user-1";

    const payload: CreateGradePayload = {
      walletNumber: "wallet-123",
      product: {
        name: "Dummy Product",
        description: "Temporary product for testing",
        brand: "Unknown",
        gender: "unisex",
        size: "M",
        category: "jeans",
        color: "black",
        price: 40,
        address: "Test Location",
      },
      grading: {
        // use your actual enum strings here
        condition: "LIKE_NEW" as any,
        defectLevel: "NONE" as any,
        fabricTier: "TIER_2" as any,
        brandTier: "B" as any,
        productState: "GRADED" as any,

        basePoints: 38,
        totalMultiplier: 1.15,
        finalScore: 43.7,
        formula: "38 * 1.15",
        answers: { Condition: "LIKE_NEW" },
        selections: [],
      },
    };

    const fakeWallet = { walletNumber: payload.walletNumber };
    const fakeProduct = {
      licensePlate: "TEST-PLATE-123",
      ...payload.product,
    };
    const fakeGrade = {
      gradeId: "grade-1",
      productLicensePlate: fakeProduct.licensePlate,
      finalScore: payload.grading.finalScore,
      formula: payload.grading.formula,
    };

    const fakeBrand = { id: "brand-id-1", name: "Unknown" };
    const fakeColor = { id: "color-id-1", name: "black" };

    mockedPrisma.wallet.findUnique.mockResolvedValue(fakeWallet);
    mockedPrisma.brand.findFirst.mockResolvedValue(fakeBrand);
    mockedPrisma.color.findFirst.mockResolvedValue(fakeColor);
    mockedPrisma.product.create.mockResolvedValue(fakeProduct);
    mockedPrisma.grade.create.mockResolvedValue(fakeGrade);

    // -----------------------
    // Act (Operation)
    // -----------------------

    const result = await service.createGrade(payload, gradedByUserId);

    // -----------------------
    // Assert (Double-check)
    // -----------------------

    // wallet check
    expect(mockedPrisma.wallet.findUnique).toHaveBeenCalledTimes(1);
    expect(mockedPrisma.wallet.findUnique).toHaveBeenCalledWith({
      where: { walletNumber: payload.walletNumber },
    });

    // product creation
    expect(mockedPrisma.product.create).toHaveBeenCalledTimes(1);
    expect(mockedPrisma.product.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        name: payload.product.name,
        description: payload.product.description,
        brandId: fakeBrand.id,
        gender: payload.product.gender,
        size: payload.product.size,
        category: payload.product.category,
        colors: { connect: [{ id: fakeColor.id }] },
        price: payload.product.price,
        address: payload.product.address,
        walletNumber: payload.walletNumber,
        gradedBy: gradedByUserId,
      }),
    });

    // grade creation
    expect(mockedPrisma.grade.create).toHaveBeenCalledTimes(1);
    expect(mockedPrisma.grade.create).toHaveBeenCalledWith({
      data: expect.objectContaining({
        productLicensePlate: fakeProduct.licensePlate,
        gradedByUserId,
        basePoints: payload.grading.basePoints,
        totalMultiplier: payload.grading.totalMultiplier,
        finalScore: payload.grading.finalScore,
        formula: payload.grading.formula,
        answers: payload.grading.answers,
        selections: payload.grading.selections,
      }),
    });

    // returned value
    expect(result).toEqual({
      product: fakeProduct,
      grade: fakeGrade,
    });
  });

  it("throws if wallet is not found", async () => {
    // -----------------------
    // Arrange
    // -----------------------
    const payload: CreateGradePayload = {
      walletNumber: "non-existing-wallet",
      product: {
        name: "Dummy Product",
        description: "Temp",
        brand: "Unknown",
        gender: "unisex",
        size: "M",
        category: "jeans",
        color: "black",
        price: 40,
        address: "Test Location",
      },
      grading: {
        condition: "LIKE_NEW" as any,
        defectLevel: "NONE" as any,
        fabricTier: "TIER_2" as any,
        brandTier: "B" as any,
        productState: "GRADED" as any,
        basePoints: 38,
        totalMultiplier: 1.15,
        finalScore: 43.7,
        formula: "38 * 1.15",
        answers: {},
        selections: [],
      },
    };

    mockedPrisma.wallet.findUnique.mockResolvedValue(null);

    // -----------------------
    // Act + Assert
    // -----------------------
    await expect(
      service.createGrade(payload, "admin-user-1")
    ).rejects.toThrow("Wallet not found");

    expect(mockedPrisma.product.create).not.toHaveBeenCalled();
    expect(mockedPrisma.grade.create).not.toHaveBeenCalled();
  });
});
