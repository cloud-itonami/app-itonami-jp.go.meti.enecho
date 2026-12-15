import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EnergyTimeSeries } from './EnergyTimeSeries.js';
import type { AnalyticalReview } from './AnalyticalReview.js';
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

export namespace ConsumptionBreakdown {
  export type PropertyKeys =
    | 'breakdownDimension'
    | 'categoryLabel'
    | 'consumptionValue'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'referenceYear'
    | 'sharePercent'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly breakdownRecords: $SingleLinkAccessor<EnergyTimeSeries>;
    readonly consumptionBreakdown: AnalyticalReview.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BreakdownDimension'
     */
    readonly breakdownDimension: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CategoryLabel'
     */
    readonly categoryLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsumptionValue'
     */
    readonly consumptionValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'ReferenceYear'
     */
    readonly referenceYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SharePercent'
     */
    readonly sharePercent: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ConsumptionBreakdown, ConsumptionBreakdown.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsumptionBreakdown.Props = keyof ConsumptionBreakdown.Props,
  > = $Osdk.Instance<ConsumptionBreakdown, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsumptionBreakdown.Props = keyof ConsumptionBreakdown.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConsumptionBreakdown extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConsumptionBreakdown';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConsumptionBreakdown.ObjectSet;
    props: ConsumptionBreakdown.Props;
    linksType: ConsumptionBreakdown.Links;
    strictProps: ConsumptionBreakdown.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ConsumptionBreakdown';
    description: 'A derived analysis record showing final energy consumption by sector or by energy source, with computed totals and shares.';
    displayName: 'Consumption Breakdown';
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
      breakdownRecords: $ObjectMetadata.Link<EnergyTimeSeries, false>;
      consumptionBreakdown: $ObjectMetadata.Link<AnalyticalReview, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BreakdownDimension'
       */
      breakdownDimension: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CategoryLabel'
       */
      categoryLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsumptionValue'
       */
      consumptionValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'ReferenceYear'
       */
      referenceYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SharePercent'
       */
      sharePercent: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ConsumptionBreakdown';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ConsumptionBreakdown = {
  type: 'object',
  apiName: 'ConsumptionBreakdown',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConsumptionBreakdown',
  },
} satisfies ConsumptionBreakdown & { internalDoNotUseMetadata: { rid: string } } as ConsumptionBreakdown;
