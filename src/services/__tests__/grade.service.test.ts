/**
 * GradeService Unit Tests
 * -------------------------------------------------------
 * TESTING PRINCIPLES USED:
 * - AAA (Arrange, Act, Assert): each test is split into setup, execution, verification.
 * - FIRST: Fast (no DB), Independent (fresh mocks per test), Repeatable, Self-validating, Timely.
 * - RIGHT-BICEP coverage (partially):
 *    R = Right results (assert return value)
 *    H = Error conditions (wallet not found)
 *    T = (some) Typical/normal case (happy path)
 *    NOTE: You could add more for boundaries, inverse, concurrency, etc.
 *
 * Also: "Mocking external dependency" principle:
 * Prisma is an external dependency (DB layer), so we mock it to keep unit tests fast.
 */

import { GradingService, CreateGradePayload } from "../grade.service";
import prisma from "../../config/prisma";
import { GradeRepository } from "../../repositories/grade.repository";

/**
 * jest.mock(...) replaces the real prisma module import with a fake object.
 *
 * PRINCIPLE: Isolation / Fast unit tests
 * - We do NOT hit a real database.
 * - We control all responses with mockResolvedValue.
 *
 * PRINCIPLE: Test Doubles (Mocks/Spies)
 * - jest.fn() is both a stub (returns what we decide) and a spy (records calls).
 */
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

/**
 * TypeScript helper: we cast prisma into a typed object with jest.Mock methods.
 *
 * PRINCIPLE: Maintainability / clarity
 *
 */
const mockedPrisma = prisma as unknown as {
  wallet: { findUnique: jest.Mock };
  product: { create: jest.Mock };
  grade: { create: jest.Mock };
  brand: { findFirst: jest.Mock };
  color: { findFirst: jest.Mock };
};

/**
 * Test suite for ONE unit of behavior: createGrade
 *
 * PRINCIPLE: SRP for tests (Single Responsibility)
 * - describe(...) groups tests around one method/feature.
 */
describe("GradingService.createGrade", () => {
  let service: GradingService;

  beforeEach(() => {
    /**
     * Fresh service instance each test.
     *
     * PRINCIPLE: FIRST - Independent
     * - Each test starts from a clean state.
     *
     */
    service = new GradingService(new GradeRepository());

    /**
     * Clears calls + usage history of mocks before each test.
     *
     * PRINCIPLE: FIRST - Repeatable & Independent
     * - No test is affected by previous test calls.
     */
    jest.clearAllMocks();
  });

  it("creates a product and a grade and returns both", async () => {
    // AAA: ARRANGE (Setup)
    /**
     * The "actor" / metadata for who created the grade
     * (not part of payload).
     */
    const gradedByUserId = "admin-user-1";

    /**
     * Input payload (what the API/controller would pass to the service).
     *
     * PRINCIPLE: "Realistic inputs"
     * - Use data that resembles real use, so the test is meaningful.
     */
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
        // "as any" is used to bypass TS enum typing in test data.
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

    /**
     * Fake DB records returned by Prisma.
     * PRINCIPLE: Controlled test doubles
     * - We decide exactly what the DB "returns" so the test is deterministic.
     */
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

    /**
     * Lookups for relational mapping: brand -> brandId, color -> connect(id)
     */
    const fakeBrand = { id: "brand-id-1", name: "Unknown" };
    const fakeColor = { id: "color-id-1", name: "black" };

    /**
     * Define mock behavior (stubbing):
     * - when service calls prisma.wallet.findUnique(...), return fakeWallet, etc.
     *
     * PRINCIPLE: Isolation + determinism
     * - No network, no DB, no randomness.
     */
    mockedPrisma.wallet.findUnique.mockResolvedValue(fakeWallet);
    mockedPrisma.brand.findFirst.mockResolvedValue(fakeBrand);
    mockedPrisma.color.findFirst.mockResolvedValue(fakeColor);
    mockedPrisma.product.create.mockResolvedValue(fakeProduct);
    mockedPrisma.grade.create.mockResolvedValue(fakeGrade);

    // AAA: ACT (Operation)

    /**
     * Call the method under test.
     *
     * PRINCIPLE: "One main action per test"
     * - Keeps the test focused and easy to debug.
     */
    const result = await service.createGrade(payload, gradedByUserId);

    // AAA: ASSERT (Double-check)

    /**
     * Verify "reads" happened correctly first.
     *
     * RIGHT-BICEP:
     * - R (Right results) is partly here: correct interactions that lead to result.
     */
    expect(mockedPrisma.wallet.findUnique).toHaveBeenCalledTimes(1);
    expect(mockedPrisma.wallet.findUnique).toHaveBeenCalledWith({
      where: { walletNumber: payload.walletNumber },
    });

    /**
     * Verify product.create mapping.
     *
     * PRINCIPLE: "Behavior verification" (spy assertions)
     * - Confirms service maps input -> persistence shape correctly.
     *
     */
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

    /**
     * Verify grade.create mapping.
     *
     * RIGHT-BICEP:
     * - R (Right results): correct grade record built from payload + created product.
     */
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

    /**
     * Verify the returned composite output of the service.
     *
     * RIGHT-BICEP:
     * - R (Right results): result matches what we expect the service to return.
     *
     * PRINCIPLE: Self-validating
     * - clear pass/fail (no manual inspection).
     */
    expect(result).toEqual({
      product: fakeProduct,
      grade: fakeGrade,
    });
  });

  it("throws if wallet is not found", async () => {
    // AAA: ARRANGE

    /**
     * Similar payload, but wallet does not exist in our mocked DB.
     */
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

    /**
     * Set wallet lookup to return null.
     *
     * RIGHT-BICEP:
     * - H (Error conditions): simulate missing dependency / invalid state.
     */
    mockedPrisma.wallet.findUnique.mockResolvedValue(null);

    // AAA: ACT + ASSERT

    /**
     * Expect the service to reject (throw) with a specific message.
     *
     * PRINCIPLE: Assert the behavior that matters (error contract)
     * - The exact message is part of your API contract here.
     */
    await expect(service.createGrade(payload, "admin-user-1")).rejects.toThrow(
      "Wallet not found"
    );

    /**
     * Verify fail-fast: no writes should happen if wallet is missing.
     *
     * RIGHT-BICEP:
     * - H (Error conditions): ensure no side effects happen on error.
     *
     * PRINCIPLE: "No side effects on failure"
     * - This is a very good assertion for services that write to DB.
     */
    expect(mockedPrisma.product.create).not.toHaveBeenCalled();
    expect(mockedPrisma.grade.create).not.toHaveBeenCalled();
  });
});
