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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataQualityNote: {
      displayName: 'DataQualityNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    derivationFormula: {
      displayName: 'DerivationFormula';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Create or update an analytical review document with derivation formulas, statistical conclusions, and data-quality caveats.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataQualityNote?: ActionParam.PrimitiveType<'string'> | null;

    readonly derivationFormula: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update an analytical review document with derivation formulas, statistical conclusions, and data-quality caveats.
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
 * Create or update an analytical review document with derivation formulas, statistical conclusions, and data-quality caveats.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dataQualityNote]
 * @param {ActionParam.PrimitiveType<"string">} derivationFormula
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fiscalYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewDate]
 * @param {ActionParam.PrimitiveType<"string">} reviewTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorAnalyticalReview extends ActionDefinition<authorAnalyticalReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorAnalyticalReview';
    description: 'Create or update an analytical review document with derivation formulas, statistical conclusions, and data-quality caveats.';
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
