import {Customer, EventActivity, Wallet} from "@prisma/client";

export interface CustomerProfileDto {
    customerId: string;
    customerName: string;
    email: string;
    phoneNumber: string | null,
    dateCreated: string,
    wallet: {
        walletNumber: string;
        points: number;
    };
    eventActivities: EventActivity[];
}

export type CustomerWithWallet = Customer & { wallet: Wallet } & { eventActivities: EventActivity[] };

/**
 * Mapper function which creates a DTO for the customer.
 * This is used to not send sensitive data such as the password of the customer.
 * @param customer is the customer object with a wallet retrieved from the database.
 * @author Rowen Zaal.
 */
export const toCustomerProfileDto = (
    customer: CustomerWithWallet
): CustomerProfileDto => ({
    customerId: customer.customerId,
    customerName: customer.customerName,
    email: customer.email,
    phoneNumber: customer.phoneNumber,
    dateCreated: customer.dateCreated.toISOString(),
    wallet: {
        walletNumber: customer.walletNumber,
        points: customer.wallet.points,
    },
    eventActivities: customer.eventActivities ?? [],
});