import { type RequestBody } from "./define.js";
type BusinessRef = {
    businessId: string;
};
export declare const billingOperations: {
    "gitConnections.read": import("./define.js").OperationEntry<void, {
        connected: false;
    } | {
        connected: true;
        accountLogin: string;
    }, {
        connected: false;
    } | {
        connected: true;
        accountLogin: string;
    }, false>;
    "billing.stripe.readOrganization": import("./define.js").OperationEntry<void, {
        connected: boolean;
    }, {
        connected: boolean;
    }, false>;
    "billing.stripe.read": import("./define.js").OperationEntry<BusinessRef, {
        connected: boolean;
        reconnectRequired?: true;
        source: "organization";
        chargesEnabled: boolean;
        cardPaymentsEnabled: boolean;
    }, {
        connected: boolean;
        reconnectRequired?: true;
        source: "organization";
        chargesEnabled: boolean;
        cardPaymentsEnabled: boolean;
    }, false>;
    "billing.taxSettings.read": import("./define.js").OperationEntry<BusinessRef, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, false>;
    "billing.taxSettings.update": import("./define.js").OperationEntry<BusinessRef & {
        body: RequestBody;
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, {
        status: "active" | "pending";
        defaults: {
            taxBehavior: ("exclusive" | "inclusive" | "inferred_by_currency") | null;
            taxCode: string | null;
        };
        headOffice: {
            address: import("../generated/schemas.js").components["schemas"]["TaxAddress"];
        } | null;
        missingFields: string[];
    }, false>;
};
export {};
