import { Request, Response, NextFunction } from "express";
import { CustomerLookupByWalletHandler } from "./customer.controller";
import { GetCustomerByWallet } from "../services/customer.service";

/**
 * Mock the customer service layer.
 * This ensures the controller logic is tested in isolation.
 */
jest.mock("../services/customer.service");

describe("CustomerLookupByWalletHandler", () => {
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: NextFunction;

    /**
     * Reset mocks before each test
     * -> This ensures tests are independent (F in FIRST: Fast, Independent)
     */
    beforeEach(() => {
        req = {};
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        next = jest.fn();
    });

    /**
     * AAA principle: Arrange-Act-Assert
     * FIRST principles:
     * - F: Fast (these tests zijn snel)
     * - I: Independent (beforeEach reset zorgt voor isolatie)
     * - R: Repeatable (zelfde input ->zelfde output)
     * - S: Self-Validating (expect statements)
     * - T: Timely (testen tijdens ontwikkeling)
     */
    it("returns customer data when wallet is provided", async () => {
        // Arrange: prepare request body en mock
        req.body = { wallet: "WALLET123" };
        (GetCustomerByWallet as jest.Mock).mockResolvedValue({
            customerId: "1",
            walletNumber: "WALLET123",
        });

        // Act: voer de controller uit
        await CustomerLookupByWalletHandler(
            req as Request,
            res as Response,
            next
        );

        // Assert: controleer dat de service werd aangeroepen en response correct is
        expect(GetCustomerByWallet).toHaveBeenCalledWith({
            wallet: "WALLET123",
        });
        expect(res.json).toHaveBeenCalledWith({
            customerId: "1",
            walletNumber: "WALLET123",
        });
    });

    /**
     * Test case: wallet ontbreekt
     * AAA: Arrange-Act-Assert
     * RIGHT-BICEP principles:
     * - R: Reliable (verwachte fout wordt correct afgehandeld)
     * - I: Independent
     * - G: Generic (controller behandelt alle input types)
     * - H: Human-readable (duidelijke foutmelding)
     */
    it("returns 400 when wallet is missing", async () => {
        // Arrange
        req.body = {};

        // Act
        await CustomerLookupByWalletHandler(
            req as Request,
            res as Response,
            next
        );

        // Assert
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            error: "The wallet is required",
        });
    });

    /**
     * Test case: service gooit een fout
     * AAA: Arrange-Act-Assert
     * FIRST principles:
     * - I: Independent (mocked service error)
     * - S: Self-validating (expect next te zijn aangeroepen met error)
     */
    it("calls next when service throws an error", async () => {
        // Arrange
        req.body = { wallet: "WALLET123" };
        const error = new Error("Service failed");
        (GetCustomerByWallet as jest.Mock).mockRejectedValue(error);

        // Act
        await CustomerLookupByWalletHandler(
            req as Request,
            res as Response,
            next
        );

        // Assert
        expect(next).toHaveBeenCalledWith(error);
    });
});
