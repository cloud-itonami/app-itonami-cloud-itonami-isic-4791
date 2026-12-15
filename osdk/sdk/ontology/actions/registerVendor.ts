import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerVendor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contactEmail: {
      displayName: 'ContactEmail';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorCode: {
      displayName: 'VendorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vendorName: {
      displayName: 'VendorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new supplier to the vendor directory for inventory supply-order coordination.
   */
  export interface Params {
    readonly contactEmail?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vendorCode: ActionParam.PrimitiveType<'string'>;

    readonly vendorName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new supplier to the vendor directory for inventory supply-order coordination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerVendor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerVendor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new supplier to the vendor directory for inventory supply-order coordination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contactEmail]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vendorCode
 * @param {ActionParam.PrimitiveType<"string">} vendorName
 */
export interface registerVendor extends ActionDefinition<registerVendor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerVendor';
    description: 'Adds a new supplier to the vendor directory for inventory supply-order coordination.';
    displayName: 'Register Vendor';
    modifiedEntities: {
      RegisteredVendor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerVendor.ParamsDefinition;
    rid: 'ri.action.register-vendor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-vendor';

    signatures: registerVendor.Signatures;
  };
  apiName: 'registerVendor';
  type: 'action';
  unsanitizedApiName: 'register-vendor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerVendor: registerVendor = {
  apiName: 'registerVendor',
  type: 'action',
  unsanitizedApiName: 'register-vendor',
  osdkMetadata: $osdkMetadata,
};
