import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extractEnergyTimeSeries {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observationCount: {
      displayName: 'ObservationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    referenceYear: {
      displayName: 'ReferenceYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    seriesName: {
      displayName: 'SeriesName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Extract a reusable time series from a source document, recording the unit of measure, observation count, and reference year.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observationCount: ActionParam.PrimitiveType<'integer'>;

    readonly referenceYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly seriesName: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extract a reusable time series from a source document, recording the unit of measure, observation count, and reference year.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extractEnergyTimeSeries.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extractEnergyTimeSeries.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Extract a reusable time series from a source document, recording the unit of measure, observation count, and reference year.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} observationCount
 * @param {ActionParam.PrimitiveType<"integer">} [referenceYear]
 * @param {ActionParam.PrimitiveType<"string">} seriesName
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extractEnergyTimeSeries extends ActionDefinition<extractEnergyTimeSeries.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractEnergyTimeSeries';
    description: 'Extract a reusable time series from a source document, recording the unit of measure, observation count, and reference year.';
    displayName: 'Extract Energy Time Series';
    modifiedEntities: {
      EnergyTimeSeries: {
        created: true;
        modified: false;
      };
    };
    parameters: extractEnergyTimeSeries.ParamsDefinition;
    rid: 'ri.action.extract-energy-time-series';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extract-energy-time-series';

    signatures: extractEnergyTimeSeries.Signatures;
  };
  apiName: 'extractEnergyTimeSeries';
  type: 'action';
  unsanitizedApiName: 'extract-energy-time-series';
  osdkMetadata: typeof $osdkMetadata;
}

export const extractEnergyTimeSeries: extractEnergyTimeSeries = {
  apiName: 'extractEnergyTimeSeries',
  type: 'action',
  unsanitizedApiName: 'extract-energy-time-series',
  osdkMetadata: $osdkMetadata,
};
