import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorAnalyticalReview {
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
    fiscalYear: {
      displayName: 'FiscalYear';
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
    interpretation: {
      displayName: 'Interpretation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isFinalized: {
      displayName: 'IsFinalized';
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
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewTitle: {
      displayName: 'ReviewTitle';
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
   * Author or update an analytical review document that synthesizes consumption breakdowns with interpretations, formulas, and data quality notes.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interpretation?: ActionParam.PrimitiveType<'string'> | null;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Author or update an analytical review document that synthesizes consumption breakdowns with interpretations, formulas, and data quality notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorAnalyticalReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorAnalyticalReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Author or update an analytical review document that synthesizes consumption breakdowns with interpretations, formulas, and data quality notes.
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
 * @param {ActionParam.PrimitiveType<"string">} fiscalYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [interpretation]
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"string">} reviewTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorAnalyticalReview extends ActionDefinition<authorAnalyticalReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorAnalyticalReview';
    description: 'Author or update an analytical review document that synthesizes consumption breakdowns with interpretations, formulas, and data quality notes.';
    displayName: 'Author Analytical Review';
    modifiedEntities: {
      AnalyticalReview: {
        created: true;
        modified: false;
      };
    };
    parameters: authorAnalyticalReview.ParamsDefinition;
    rid: 'ri.action.author-analytical-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'author-analytical-review';

    signatures: authorAnalyticalReview.Signatures;
  };
  apiName: 'authorAnalyticalReview';
  type: 'action';
  unsanitizedApiName: 'author-analytical-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorAnalyticalReview: authorAnalyticalReview = {
  apiName: 'authorAnalyticalReview',
  type: 'action',
  unsanitizedApiName: 'author-analytical-review',
  osdkMetadata: $osdkMetadata,
};
