import prisma from "../config/prisma";


export interface CustomerLookupByWalletInput {
  wallet: string;
}

export async function GetCustomerByWallet(input: CustomerLookupByWalletInput) {

    console.log("Input: ");
    console.log(input.wallet);
    const customer = await prisma.customer.findUnique({
        where: {walletNumber: input.wallet},
        include: {
            wallet: true,
        }
    });
    
    if(!customer)
    { 
        const error = new Error("No customer found by the given wallet");
        (error as any).status = 404;
        throw error;
    }
    
    return customer;
}
