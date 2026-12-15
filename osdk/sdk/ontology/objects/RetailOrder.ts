import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WarehouseFulfillment } from './WarehouseFulfillment.js';
import type { FraudConcernFlag } from './FraudConcernFlag.js';
import type { ReturnShipment } from './ReturnShipment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RetailOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'currencyCode'
    | 'currentPhase'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFraudSuspected'
    | 'orderNumber'
    | 'placedAt'
    | 'totalAmount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fraudFlags: FraudConcernFlag.ObjectSet;
    readonly fulfillments: WarehouseFulfillment.ObjectSet;
    readonly returns: ReturnShipment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentPhase'
     */
    readonly currentPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsFraudSuspected'
     */
    readonly isFraudSuspected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderNumber'
     */
    readonly orderNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlacedAt'
     */
    readonly placedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RetailOrder, RetailOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailOrder.Props = keyof RetailOrder.Props,
  > = $Osdk.Instance<RetailOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RetailOrder.Props = keyof RetailOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RetailOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RetailOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RetailOrder.ObjectSet;
    props: RetailOrder.Props;
    linksType: RetailOrder.Links;
    strictProps: RetailOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'RetailOrder';
    description: 'A single mail-order or e-commerce purchase transaction tracked from placement through delivery or return.';
    displayName: 'Retail Order';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      fraudFlags: $ObjectMetadata.Link<FraudConcernFlag, true>;
      fulfillments: $ObjectMetadata.Link<WarehouseFulfillment, true>;
      returns: $ObjectMetadata.Link<ReturnShipment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentPhase'
       */
      currentPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFraudSuspected'
       */
      isFraudSuspected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderNumber'
       */
      orderNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlacedAt'
       */
      placedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RetailOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const RetailOrder = {
  type: 'object',
  apiName: 'RetailOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RetailOrder',
  },
} satisfies RetailOrder & { internalDoNotUseMetadata: { rid: string } } as RetailOrder;
