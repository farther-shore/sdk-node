import type { CreatePromoCodeInput, PromoCodeStatus } from "../types.js";
type BusinessRef = {
    businessId: string;
};
type PromoCodeRef = BusinessRef & {
    promoCodeId: string;
};
export declare const promoCodeOperations: {
    "promoCodes.read": import("./define.js").OperationEntry<BusinessRef, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }[], {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }[], false>;
    "promoCodes.create": import("./define.js").OperationEntry<BusinessRef & CreatePromoCodeInput, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.update": import("./define.js").OperationEntry<BusinessRef & {
        promoCodeId: string;
    } & Partial<CreatePromoCodeInput> & {
        status?: PromoCodeStatus;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.archive": import("./define.js").OperationEntry<PromoCodeRef, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
    "promoCodes.reactivate": import("./define.js").OperationEntry<PromoCodeRef, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, {
        id: string;
        unreadable: boolean;
        code: string;
        kind: ("percent_off" | "amount_off" | "free_months") | null;
        amount: number | null;
        durationMonths: number | null;
        applicablePlanIds: string[];
        maxRedemptions: number | null;
        redemptionCount: number;
        activeUntil: string | null;
        status: "ACTIVE" | "ARCHIVED";
        createdAt: string;
    }, false>;
};
export {};
