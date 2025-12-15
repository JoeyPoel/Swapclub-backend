import { PointActivityService } from "../pointActivity.service";
import { BadRequestError } from "../../errors/AppError";

/**
 * FIRST:
 * - Fast
 * - Isolated
 * - Repeatable
 * - Self-Validating
 * - Timely
 */

// Mock repository (FAST, REPEATABLE – FIRST)
const mockRepo = {
    getActivitiesByWalletId: jest.fn(),
};

describe("PointActivityService", () => {

    // RIGHT: Test correct functional behavior
    // BICEP: Boundary = missing walletNumber
    test("should throw BadRequestError when walletNumber is missing", async () => {
        // AAA: Arrange
        const service = new PointActivityService(mockRepo);

        // AAA: Act + Assert (self-validating)
        await expect(service.getActivitiesByWalletId(""))
            .rejects.toThrow(BadRequestError);
    });

    // RIGHT: Happy path (Good path)
    test("should return activities for a valid walletNumber", async () => {
        // AAA: Arrange
        const service = new PointActivityService(mockRepo);
        const fakeActivities = [
            { id: "1", walletNumber: "abc", points: 20, createdAt: new Date() },
        ];

        // BICEP: Cross-check through mock return
        mockRepo.getActivitiesByWalletId.mockResolvedValue(fakeActivities);

        // AAA: Act
        const result = await service.getActivitiesByWalletId("abc");

        // AAA: Assert
        expect(result).toEqual(fakeActivities);
        expect(mockRepo.getActivitiesByWalletId).toHaveBeenCalledWith("abc"); // INVERSE CHECK
    });

    // RIGHT: Hard path (error from repository)
    // BICEP: Error case
    test("should rethrow repository errors", async () => {
        // AAA: Arrange
        const service = new PointActivityService(mockRepo);

        mockRepo.getActivitiesByWalletId.mockRejectedValue(
            new Error("DB exploded")
        );

        // AAA: Act + Assert
        await expect(service.getActivitiesByWalletId("abc"))
            .rejects.toThrow("DB exploded");
    });
});
