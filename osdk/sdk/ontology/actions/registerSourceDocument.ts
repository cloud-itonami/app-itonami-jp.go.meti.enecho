import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSourceDocument {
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
    isProvisional: {
      displayName: 'IsProvisional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseVersion: {
      displayName: 'ReleaseVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retrievalDate: {
      displayName: 'RetrievalDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sha256Hash: {
      displayName: 'Sha256Hash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Register a newly retrieved ENECHO publication with its URL, SHA-256 hash, release version, and provisional/final flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProvisional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly retrievalDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly sha256Hash?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a newly retrieved ENECHO publication with its URL, SHA-256 hash, release version, and provisional/final flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSourceDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSourceDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a newly retrieved ENECHO publication with its URL, SHA-256 hash, release version, and provisional/final flag.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisional]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} [releaseVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} retrievalDate
 * @param {ActionParam.PrimitiveType<"string">} [sha256Hash]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSourceDocument extends ActionDefinition<registerSourceDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSourceDocument';
    description: 'Register a newly retrieved ENECHO publication with its URL, SHA-256 hash, release version, and provisional/final flag.';
    displayName: 'Register Source Document';
    modifiedEntities: {
      SourceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSourceDocument.ParamsDefinition;
    rid: 'ri.action.register-source-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-source-document';

    signatures: registerSourceDocument.Signatures;
  };
  apiName: 'registerSourceDocument';
  type: 'action';
  unsanitizedApiName: 'register-source-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSourceDocument: registerSourceDocument = {
  apiName: 'registerSourceDocument',
  type: 'action',
  unsanitizedApiName: 'register-source-document',
  osdkMetadata: $osdkMetadata,
};
