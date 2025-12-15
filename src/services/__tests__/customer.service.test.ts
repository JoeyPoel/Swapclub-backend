import { GetCustomerByWallet } from "../../services/customer.service";

//mock the prisma client
jest.mock("../../config/prisma", () => {
  return {
    __esModule: true,
    default: {
      customer: {
        findUnique: jest.fn(),
      },
    },
  };
});

import prisma from "../../config/prisma";

const mockedPrisma = prisma as unknown as { customer: { findUnique: jest.Mock } };

describe("GetCustomerByWallet", () => {
  const baseCustomer = {
    customerId: 1,
    walletNumber: "0x1234567890abcdef",
    customerName: "John Doe",
    username: "johndoe",
    email: "John@Doe.com",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns customer when found by wallet", async () => {
    mockedPrisma.customer.findUnique.mockResolvedValue(baseCustomer);

    const result = await GetCustomerByWallet({ walletNumber: baseCustomer.walletNumber });

    expect(mockedPrisma.customer.findUnique).toHaveBeenCalledWith({
      where: { walletNumber: baseCustomer.walletNumber },
      include: { wallet: true },
    });
    expect(result).toEqual(baseCustomer);
  });

  it("throws 404 error when customer not found", async () => {
    mockedPrisma.customer.findUnique.mockResolvedValue(null);

    await expect(GetCustomerByWallet({ walletNumber: "nonexistent" })).rejects.toMatchObject({
      message: "No customer found by the given wallet",
      status: 404,
    });

    expect(mockedPrisma.customer.findUnique).toHaveBeenCalledWith({
      where: { walletNumber: "nonexistent" },
      include: { wallet: true },
    });
  });
});