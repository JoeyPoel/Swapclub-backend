import { PointActivityType } from "@prisma/client";
import { WalletStatsReadModel } from "../../dto/wallet/wallet.stats.read.model";
import { WalletService } from "../wallet.service";
import { WalletStats } from "../../dto/wallet/wallet.stats";
import {BadRequestError, NotFoundError } from "../../errors/AppError";

/**
 * Mock repository.
 */
const mockRepo = {
    findWalletWithActivitiesForStats : jest.fn(),
};

// Instantiate service with mock repository
const walletService = new WalletService(mockRepo as any);

// Clear mocks before each test to maintain test independence (FIRST: Independent, Repeatable)
beforeEach(() => {
    jest.clearAllMocks();
});

describe("WalletService", () => {

    /**
     * Unit tests for WalletService#getWalletStatsById
     *
     * Principles applied:
     *
     * AAA (Arrange, Act, Assert):
     *   - Clearly separates setup, action, and assertions in each test.
     *
     * FIRST:
     *   - Fast: no real DB calls, repository is mocked
     *   - Independent: tests do not depend on each other
     *   - Repeatable: always produce same results
     *   - Self-validating: uses expect statements
     *   - Timely: written alongside service feature
     *
     * RIGHT-BICEP:
     *   - Results-oriented: validate returned stats
     *   - Isolated: mocks external dependencies
     *   - Guarded: edge cases tested (empty wallet, missing wallet, bonus points)
     *   - Honest: tests business logic, not Prisma internals
     *   - Timed: tests are immediate and relevant to feature
     *   - Business logic tested directly
     *   - Independent & Clear
     *   - Edge cases handled
     *   - Predictable outcomes
     */
    describe("getWalletStatsById", () => {
        it("returns calculated wallet stats when wallet exists", async () => {
            // ARRANGE
            const wallet: WalletStatsReadModel = {
                walletNumber: "wallet-123",
                pointActivities: [
                    { points: 100, type: PointActivityType.CONTRIBUTION },
                    { points: -40, type: PointActivityType.CLAIM },
                    { points: 25, type: PointActivityType.BONUS },
                ],
            };

            mockRepo.findWalletWithActivitiesForStats.mockResolvedValue(wallet);

            // ACT
            const result: WalletStats = await walletService.getWalletStatsById("wallet-123");

            // ASSERT
            expect(result).toEqual({
                walletNumber: "wallet-123",
                totalEarned: 125,
                totalSpent: 40,
                itemsGiven: 1,
                itemsTaken: 1,
            });

            expect(mockRepo.findWalletWithActivitiesForStats).toHaveBeenCalledWith("wallet-123");
        });

        it("throws BadRequestError when walletNumber is missing", async () => {
            // ACT + ASSERT
            await expect(walletService.getWalletStatsById("")).rejects.toThrow(BadRequestError);
        });

        it("throws NotFoundError when wallet does not exist", async () => {
            // ARRANGE
            mockRepo.findWalletWithActivitiesForStats.mockResolvedValue(null);

            // ACT + ASSERT
            await expect(walletService.getWalletStatsById("missing-wallet")).rejects.toThrow(NotFoundError);
        });

        it("returns zero stats when wallet has no activities", async () => {
            // ARRANGE
            mockRepo.findWalletWithActivitiesForStats.mockResolvedValue({
                walletNumber: "empty-wallet",
                pointActivities: [],
            });

            // ACT
            const result: WalletStats = await walletService.getWalletStatsById("empty-wallet");

            // ASSERT
            expect(result).toEqual({
                walletNumber: "empty-wallet",
                totalEarned: 0,
                totalSpent: 0,
                itemsGiven: 0,
                itemsTaken: 0,
            });
        });

        it("counts bonus points as earned but not as items given", async () => {
            // ARRANGE
            mockRepo.findWalletWithActivitiesForStats.mockResolvedValue({
                walletNumber: "bonus-wallet",
                pointActivities: [
                    { points: 50, type: PointActivityType.BONUS },
                ],
            });

            // ACT
            const result = await walletService.getWalletStatsById("bonus-wallet");

            // ASSERT
            expect(result.totalEarned).toBe(50);
            expect(result.itemsGiven).toBe(0);
        });
    })
});