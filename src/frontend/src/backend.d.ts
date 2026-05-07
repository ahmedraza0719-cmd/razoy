import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type SignupResult = {
    __kind__: "ok";
    ok: {
        count: bigint;
    };
} | {
    __kind__: "invalidEmail";
    invalidEmail: null;
} | {
    __kind__: "duplicate";
    duplicate: null;
};
export interface backendInterface {
    getWaitlistCount(): Promise<bigint>;
    joinWaitlist(email: string): Promise<SignupResult>;
}
