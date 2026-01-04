/**
 * Actor "user" is handled within the admin app.
 * Actor "customer" is handled within the member app.
 */
export type ActorType = "user" | "customer";

export enum Actor {
    CUSTOMER = "customer",
    USER = "user"
}