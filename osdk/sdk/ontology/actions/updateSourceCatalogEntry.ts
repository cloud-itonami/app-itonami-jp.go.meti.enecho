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
    annexBackend: {
      displayName: 'AnnexBackend';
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
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    retrievalDate: {
      displayName: 'RetrievalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Add or revise a catalog entry tracking a source's URL, issue date, retrieval date, hash, and revision-handling policy.
   */
  export interface Params {
    readonly annexBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly retrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly revisionPolicy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or revise a catalog entry tracking a source's URL, issue date, retrieval date, hash, and revision-handling policy.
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
 * Add or revise a catalog entry tracking a source's URL, issue date, retrieval date, hash, and revision-handling policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [annexBackend]
 * @param {ActionParam.PrimitiveType<"string">} catalogUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalDate
 * @param {ActionParam.PrimitiveType<"string">} [revisionPolicy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSourceCatalogEntry extends ActionDefinition<updateSourceCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSourceCatalogEntry';
    description: "Add or revise a catalog entry tracking a source's URL, issue date, retrieval date, hash, and revision-handling policy.";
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
