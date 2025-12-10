import { LikeService } from "../like.service";
import { LikeRepositoryInterface } from "../../repositories/interfaces/like.repository.interface";
import { LikedProduct } from "@prisma/client";

describe("LikeService", () => {
    let likeService: LikeService;
    let mockLikeRepository: jest.Mocked<LikeRepositoryInterface>;

    beforeEach(() => {
        // ISP: Interface Segregation Principle
        // The mock conforms to LikeRepositoryInterface, ensuring the service uses only the methods defined in the contract.
        mockLikeRepository = {
            addLike: jest.fn(),
            removeLike: jest.fn(),
            getLikesByCustomer: jest.fn(),
            getLike: jest.fn(),
        };

        // DIP: Dependency Inversion Principle
        // We inject the dependency (mock repository) into the service, decoupled from the concrete implementation.
        likeService = new LikeService(mockLikeRepository);
    });

    // SRP: Single Responsibility Principle
    // The toggleLike method has a single responsibility: deciding whether to add or remove a like based on existence.
    describe("toggleLike", () => {
        it("should add a like if it does not exist", async () => {
            const customerId = "customer1";
            const productLicensePlate = "prod1";
            const newLike: LikedProduct = { customerId, productLicensePlate, createdAt: new Date() } as any; // Cast as any because actual Like type might not be fully updated in test context or missing props

            // LSP: Liskov Substitution Principle
            // The mock behaves interchangeably with the real repository (e.g. returning null), honoring the contract.
            mockLikeRepository.getLike.mockResolvedValue(null);
            mockLikeRepository.addLike.mockResolvedValue(newLike);

            const result = await likeService.toggleLike(customerId, productLicensePlate);

            expect(mockLikeRepository.getLike).toHaveBeenCalledWith(customerId, productLicensePlate);
            expect(mockLikeRepository.addLike).toHaveBeenCalledWith(customerId, productLicensePlate);
            expect(mockLikeRepository.removeLike).not.toHaveBeenCalled();
            expect(result).toEqual({ liked: true, like: newLike });
        });

        it("should remove a like if it exists", async () => {
            const customerId = "customer1";
            const productLicensePlate = "prod1";
            const existingLike: LikedProduct = { customerId, productLicensePlate, createdAt: new Date() } as any;

            mockLikeRepository.getLike.mockResolvedValue(existingLike);
            mockLikeRepository.removeLike.mockResolvedValue(existingLike);

            const result = await likeService.toggleLike(customerId, productLicensePlate);

            expect(mockLikeRepository.getLike).toHaveBeenCalledWith(customerId, productLicensePlate);
            expect(mockLikeRepository.removeLike).toHaveBeenCalledWith(customerId, productLicensePlate);
            expect(mockLikeRepository.addLike).not.toHaveBeenCalled();
            expect(result).toEqual({ liked: false });
        });
    });

    // OCP: Open/Closed Principle
    // The service is closed for modification but open for extension; we can swap the repository or add new methods without breaking existing logic.
    describe("getLikesByCustomer", () => {
        it("should return a list of likes for a customer", async () => {
            const customerId = "customer1";
            const likes: LikedProduct[] = [
                { customerId, productLicensePlate: "prod1", createdAt: new Date() } as any,
                { customerId, productLicensePlate: "prod2", createdAt: new Date() } as any,
            ];

            mockLikeRepository.getLikesByCustomer.mockResolvedValue(likes);

            const result = await likeService.getLikesByCustomer(customerId);

            expect(mockLikeRepository.getLikesByCustomer).toHaveBeenCalledWith(customerId);
            expect(result).toEqual(likes);
        });
    });
});
