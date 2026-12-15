import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4791 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRetailOrder = defineObject({
  apiName: "RetailOrder",
  displayName: "Retail Order",
  pluralDisplayName: "Retail Orders",
  description: "A single mail-order or e-commerce purchase transaction tracked from placement through delivery or return.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    placedAt: ts(),
    totalAmount: dbl(),
    currencyCode: str(),
    isFraudSuspected: bool(),
    currentPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseFulfillment = defineObject({
  apiName: "WarehouseFulfillment",
  displayName: "Warehouse Fulfillment",
  pluralDisplayName: "Warehouse Fulfillments",
  description: "A pick-pack-ship fulfillment job associated with one or more retail orders, tracking warehouse execution steps.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fulfillmentCode: str(),
    startedAt: ts(),
    completedAt: ts(),
    pickCount: int(),
    packCount: int(),
    isShipped: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInventorySupplyOrder = defineObject({
  apiName: "InventorySupplyOrder",
  displayName: "Inventory Supply Order",
  pluralDisplayName: "Inventory Supply Orders",
  description: "A purchase order placed with a registered vendor to replenish warehouse inventory for mail-order fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyOrderNumber: str(),
    issuedAt: ts(),
    expectedDeliveryAt: ts(),
    quantityOrdered: int(),
    unitCost: dbl(),
    isReceived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegisteredVendor = defineObject({
  apiName: "RegisteredVendor",
  displayName: "Registered Vendor",
  pluralDisplayName: "Registered Vendors",
  description: "An external supplier registered in the vendor directory for inventory supply-order coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    vendorCode: str(),
    registeredAt: ts(),
    isActive: bool(),
    contactEmail: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFraudConcernFlag = defineObject({
  apiName: "FraudConcernFlag",
  displayName: "Fraud Concern Flag",
  pluralDisplayName: "Fraud Concern Flags",
  description: "A flag raised on an order or payment event indicating suspected fraud, chargeback, or payment dispute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flagCode: str(),
    raisedAt: ts(),
    severity: int(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnShipment = defineObject({
  apiName: "ReturnShipment",
  displayName: "Return Shipment",
  pluralDisplayName: "Return Shipments",
  description: "A customer-initiated return of goods from a delivered order, tracked through receipt and disposition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnCode: str(),
    initiatedAt: ts(),
    receivedAt: ts(),
    refundAmount: dbl(),
    dispositionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasFulfillment = defineLink({
  apiName: "orderHasFulfillment",
  one: {
    object: objRetailOrder,
    metadata: {
      apiName: "fulfillments",
      displayName: "fulfillments",
      pluralDisplayName: "fulfillments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseFulfillment,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFulfillmentDrawsFromSupply = defineLink({
  apiName: "fulfillmentDrawsFromSupply",
  one: {
    object: objInventorySupplyOrder,
    metadata: {
      apiName: "fulfillments",
      displayName: "fulfillments",
      pluralDisplayName: "fulfillments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseFulfillment,
    metadata: {
      apiName: "supplyOrder",
      displayName: "supplyOrder",
      pluralDisplayName: "supplyOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorSuppliesOrder = defineLink({
  apiName: "vendorSuppliesOrder",
  one: {
    object: objRegisteredVendor,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInventorySupplyOrder,
    metadata: {
      apiName: "vendor",
      displayName: "vendor",
      pluralDisplayName: "vendor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderCarriesFraudFlag = defineLink({
  apiName: "orderCarriesFraudFlag",
  one: {
    object: objRetailOrder,
    metadata: {
      apiName: "fraudFlags",
      displayName: "fraudFlags",
      pluralDisplayName: "fraudFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFraudConcernFlag,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderHasReturn = defineLink({
  apiName: "orderHasReturn",
  one: {
    object: objRetailOrder,
    metadata: {
      apiName: "returns",
      displayName: "returns",
      pluralDisplayName: "returns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnShipment,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPlaceRetailOrder = defineCreateObjectAction({
  objectType: objRetailOrder,
  apiName: "place-retail-order",
  displayName: "Place Retail Order",
  description: "Creates a new retail order record when a customer places a mail-order or e-commerce purchase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    placedAt: reqTs(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateFulfillment = defineCreateObjectAction({
  objectType: objWarehouseFulfillment,
  apiName: "initiate-fulfillment",
  displayName: "Initiate Warehouse Fulfillment",
  description: "Creates a fulfillment job linked to an order, beginning the pick-pack-ship workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fulfillmentCode: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSupplyOrder = defineCreateObjectAction({
  objectType: objInventorySupplyOrder,
  apiName: "issue-supply-order",
  displayName: "Issue Inventory Supply Order",
  description: "Creates a new supply order to a registered vendor for inventory replenishment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyOrderNumber: reqStr(),
    issuedAt: reqTs(),
    expectedDeliveryAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseFraudConcern = defineCreateObjectAction({
  objectType: objFraudConcernFlag,
  apiName: "raise-fraud-concern",
  displayName: "Raise Fraud Concern",
  description: "Flags an order or payment event for suspected fraud, chargeback, or payment dispute investigation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flagCode: reqStr(),
    raisedAt: reqTs(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessReturnShipment = defineCreateObjectAction({
  objectType: objReturnShipment,
  apiName: "process-return-shipment",
  displayName: "Process Return Shipment",
  description: "Records a customer-initiated return against an order and tracks receipt and disposition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnCode: reqStr(),
    initiatedAt: reqTs(),
    receivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterVendor = defineCreateObjectAction({
  objectType: objRegisteredVendor,
  apiName: "register-vendor",
  displayName: "Register Vendor",
  description: "Adds a new supplier to the vendor directory for inventory supply-order coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    vendorCode: reqStr(),
    registeredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
