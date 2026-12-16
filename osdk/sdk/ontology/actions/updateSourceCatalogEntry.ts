import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSourceCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogPublicationDate: {
      displayName: 'CatalogPublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    catalogRetrievalDate: {
      displayName: 'CatalogRetrievalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    catalogSha256: {
      displayName: 'CatalogSha256';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogUrl: {
      displayName: 'CatalogUrl';
      multiplicity: false;
      nullable: false;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revisionPolicy: {
      displayName: 'RevisionPolicy';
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
  };

  /**
   * Update an existing source catalog entry with revised URL, retrieval date, or revision policy when a new release of the source document is detected.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogPublicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly catalogRetrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly catalogSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionPolicy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update an existing source catalog entry with revised URL, retrieval date, or revision policy when a new release of the source document is detected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSourceCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSourceCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update an existing source catalog entry with revised URL, retrieval date, or revision policy when a new release of the source document is detected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} catalogPublicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} catalogRetrievalDate
 * @param {ActionParam.PrimitiveType<"string">} [catalogSha256]
 * @param {ActionParam.PrimitiveType<"string">} catalogUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [revisionPolicy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSourceCatalogEntry extends ActionDefinition<updateSourceCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSourceCatalogEntry';
    description: 'Update an existing source catalog entry with revised URL, retrieval date, or revision policy when a new release of the source document is detected.';
    displayName: 'Update Source Catalog Entry';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSourceCatalogEntry.ParamsDefinition;
    rid: 'ri.action.update-source-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-source-catalog-entry';

    signatures: updateSourceCatalogEntry.Signatures;
  };
  apiName: 'updateSourceCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'update-source-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSourceCatalogEntry: updateSourceCatalogEntry = {
  apiName: 'updateSourceCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'update-source-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
