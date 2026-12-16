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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    periodLabel: {
      displayName: 'PeriodLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seriesName: {
      displayName: 'SeriesName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCode: {
      displayName: 'SourceCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unit: {
      displayName: 'Unit';
      multiplicity: false;
      nullable: true;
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
    value: {
      displayName: 'Value';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Extract individual time series data points from a source document, recording period, value, unit, sector, and source codes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly periodLabel: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly seriesName: ActionParam.PrimitiveType<'string'>;

    readonly sourceCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly unit?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly value: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Extract individual time series data points from a source document, recording period, value, unit, sector, and source codes.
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
 * Extract individual time series data points from a source document, recording period, value, unit, sector, and source codes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} periodLabel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"string">} seriesName
 * @param {ActionParam.PrimitiveType<"string">} [sourceCode]
 * @param {ActionParam.PrimitiveType<"string">} [unit]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} value
 */
export interface extractEnergyTimeSeries extends ActionDefinition<extractEnergyTimeSeries.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extractEnergyTimeSeries';
    description: 'Extract individual time series data points from a source document, recording period, value, unit, sector, and source codes.';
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
