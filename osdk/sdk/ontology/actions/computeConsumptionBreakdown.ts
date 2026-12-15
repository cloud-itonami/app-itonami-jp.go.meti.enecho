import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeConsumptionBreakdown {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    breakdownDimension: {
      displayName: 'BreakdownDimension';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    categoryLabel: {
      displayName: 'CategoryLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consumptionValue: {
      displayName: 'ConsumptionValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    referenceYear: {
      displayName: 'ReferenceYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sharePercent: {
      displayName: 'SharePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Derive a consumption breakdown by sector or source from linked time series, computing absolute values and percentage shares.
   */
  export interface Params {
    readonly breakdownDimension: ActionParam.PrimitiveType<'string'>;

    readonly categoryLabel: ActionParam.PrimitiveType<'string'>;

    readonly consumptionValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly referenceYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sharePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Derive a consumption breakdown by sector or source from linked time series, computing absolute values and percentage shares.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeConsumptionBreakdown.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeConsumptionBreakdown.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Derive a consumption breakdown by sector or source from linked time series, computing absolute values and percentage shares.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} breakdownDimension
 * @param {ActionParam.PrimitiveType<"string">} categoryLabel
 * @param {ActionParam.PrimitiveType<"double">} consumptionValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [referenceYear]
 * @param {ActionParam.PrimitiveType<"double">} [sharePercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeConsumptionBreakdown extends ActionDefinition<computeConsumptionBreakdown.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeConsumptionBreakdown';
    description: 'Derive a consumption breakdown by sector or source from linked time series, computing absolute values and percentage shares.';
    displayName: 'Compute Consumption Breakdown';
    modifiedEntities: {
      ConsumptionBreakdown: {
        created: true;
        modified: false;
      };
    };
    parameters: computeConsumptionBreakdown.ParamsDefinition;
    rid: 'ri.action.compute-consumption-breakdown';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-consumption-breakdown';

    signatures: computeConsumptionBreakdown.Signatures;
  };
  apiName: 'computeConsumptionBreakdown';
  type: 'action';
  unsanitizedApiName: 'compute-consumption-breakdown';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeConsumptionBreakdown: computeConsumptionBreakdown = {
  apiName: 'computeConsumptionBreakdown',
  type: 'action',
  unsanitizedApiName: 'compute-consumption-breakdown',
  osdkMetadata: $osdkMetadata,
};
