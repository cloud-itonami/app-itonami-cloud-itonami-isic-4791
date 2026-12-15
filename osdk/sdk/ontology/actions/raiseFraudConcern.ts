import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace raiseFraudConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    flagCode: {
      displayName: 'FlagCode';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolutionNotes: {
      displayName: 'ResolutionNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Flags an order or payment event for suspected fraud, chargeback, or payment dispute investigation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolutionNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an order or payment event for suspected fraud, chargeback, or payment dispute investigation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: raiseFraudConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<raiseFraudConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an order or payment event for suspected fraud, chargeback, or payment dispute investigation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"string">} [resolutionNotes]
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface raiseFraudConcern extends ActionDefinition<raiseFraudConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'raiseFraudConcern';
    description: 'Flags an order or payment event for suspected fraud, chargeback, or payment dispute investigation.';
    displayName: 'Raise Fraud Concern';
    modifiedEntities: {
      FraudConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: raiseFraudConcern.ParamsDefinition;
    rid: 'ri.action.raise-fraud-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'raise-fraud-concern';

    signatures: raiseFraudConcern.Signatures;
  };
  apiName: 'raiseFraudConcern';
  type: 'action';
  unsanitizedApiName: 'raise-fraud-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const raiseFraudConcern: raiseFraudConcern = {
  apiName: 'raiseFraudConcern',
  type: 'action',
  unsanitizedApiName: 'raise-fraud-concern',
  osdkMetadata: $osdkMetadata,
};
