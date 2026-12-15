export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4791" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-479-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mailorderretailops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4791" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mail Order Retail Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for mail-order and e-commerce retail operations coordination covering order lifecycle, warehouse fulfillment, inventory supply, vendor management, and fraud/chargeback monitoring." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mail-order-retail-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RetailOrder": "entityId",
  "WarehouseFulfillment": "entityId",
  "InventorySupplyOrder": "entityId",
  "RegisteredVendor": "entityId",
  "FraudConcernFlag": "entityId",
  "ReturnShipment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "place-retail-order": {
    "objectType": "RetailOrder",
    "primaryKey": "entityId"
  },
  "initiate-fulfillment": {
    "objectType": "WarehouseFulfillment",
    "primaryKey": "entityId"
  },
  "issue-supply-order": {
    "objectType": "InventorySupplyOrder",
    "primaryKey": "entityId"
  },
  "raise-fraud-concern": {
    "objectType": "FraudConcernFlag",
    "primaryKey": "entityId"
  },
  "process-return-shipment": {
    "objectType": "ReturnShipment",
    "primaryKey": "entityId"
  },
  "register-vendor": {
    "objectType": "RegisteredVendor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
