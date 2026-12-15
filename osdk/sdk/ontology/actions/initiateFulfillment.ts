import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFulfillment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    fulfillmentCode: {
      displayName: 'FulfillmentCode';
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
    isShipped: {
      displayName: 'IsShipped';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    packCount: {
      displayName: 'PackCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    pickCount: {
      displayName: 'PickCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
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
  };

  /**
   * Creates a fulfillment job linked to an order, beginning the pick-pack-ship workflow.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfillmentCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isShipped?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly packCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly pickCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a fulfillment job linked to an order, beginning the pick-pack-ship workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFulfillment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFulfillment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a fulfillment job linked to an order, beginning the pick-pack-ship workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fulfillmentCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isShipped]
 * @param {ActionParam.PrimitiveType<"integer">} [packCount]
 * @param {ActionParam.PrimitiveType<"integer">} [pickCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFulfillment extends ActionDefinition<initiateFulfillment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFulfillment';
    description: 'Creates a fulfillment job linked to an order, beginning the pick-pack-ship workflow.';
    displayName: 'Initiate Warehouse Fulfillment';
    modifiedEntities: {
      WarehouseFulfillment: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFulfillment.ParamsDefinition;
    rid: 'ri.action.initiate-fulfillment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-fulfillment';

    signatures: initiateFulfillment.Signatures;
  };
  apiName: 'initiateFulfillment';
  type: 'action';
  unsanitizedApiName: 'initiate-fulfillment';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFulfillment: initiateFulfillment = {
  apiName: 'initiateFulfillment',
  type: 'action',
  unsanitizedApiName: 'initiate-fulfillment',
  osdkMetadata: $osdkMetadata,
};
