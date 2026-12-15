import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-jp.go.meti.enecho under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceDocument = defineObject({
  apiName: "SourceDocument",
  displayName: "Source Document",
  pluralDisplayName: "Source Documents",
  description: "A published PDF or data file from ENECHO (enecho.meti.go.jp), tracked by URL, retrieval date, SHA-256 hash, and release version.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    publicationDate: ts(),
    retrievalDate: ts(),
    sha256Hash: str(),
    releaseVersion: str(),
    isProvisional: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergyTimeSeries = defineObject({
  apiName: "EnergyTimeSeries",
  displayName: "Energy Time Series",
  pluralDisplayName: "Energy Time Serieses",
  description: "A small reusable time-series dataset extracted from a source document, covering metrics like electricity output, consumption, or fuel mix.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    seriesName: str(),
    unitOfMeasure: str(),
    observationCount: int(),
    referenceYear: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsumptionBreakdown = defineObject({
  apiName: "ConsumptionBreakdown",
  displayName: "Consumption Breakdown",
  pluralDisplayName: "Consumption Breakdowns",
  description: "A derived analysis record showing final energy consumption by sector or by energy source, with computed totals and shares.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    breakdownDimension: str(),
    categoryLabel: str(),
    consumptionValue: dbl(),
    sharePercent: dbl(),
    referenceYear: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnalyticalReview = defineObject({
  apiName: "AnalyticalReview",
  displayName: "Analytical Review",
  pluralDisplayName: "Analytical Reviews",
  description: "An EDN-based analysis document containing derivation formulas, statistical conclusions, and data-quality caveats for a given fiscal year.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewTitle: str(),
    fiscalYear: int(),
    derivationFormula: str(),
    dataQualityNote: str(),
    reviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A metadata record in source-catalog.edn tracking URL, issue date, retrieval date, hash, and revision-handling policy for each ENECHO publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalogUrl: str(),
    issueDate: ts(),
    retrievalDate: ts(),
    revisionPolicy: str(),
    annexBackend: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceDocumentYieldsTimeSeries = defineLink({
  apiName: "sourceDocumentYieldsTimeSeries",
  one: {
    object: objSourceDocument,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergyTimeSeries,
    metadata: {
      apiName: "extractedTimeSeries",
      displayName: "extractedTimeSeries",
      pluralDisplayName: "extractedTimeSeries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimeSeriesFeedsConsumptionBreakdown = defineLink({
  apiName: "timeSeriesFeedsConsumptionBreakdown",
  one: {
    object: objEnergyTimeSeries,
    metadata: {
      apiName: "timeSeries",
      displayName: "timeSeries",
      pluralDisplayName: "timeSeries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsumptionBreakdown,
    metadata: {
      apiName: "breakdownRecords",
      displayName: "breakdownRecords",
      pluralDisplayName: "breakdownRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnalyticalReviewCitesSourceDocument = defineLink({
  apiName: "analyticalReviewCitesSourceDocument",
  one: {
    object: objAnalyticalReview,
    metadata: {
      apiName: "analyticalReview",
      displayName: "analyticalReview",
      pluralDisplayName: "analyticalReview",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "citedSourceDocuments",
      displayName: "citedSourceDocuments",
      pluralDisplayName: "citedSourceDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceCatalogEntryTracksSourceDocument = defineLink({
  apiName: "sourceCatalogEntryTracksSourceDocument",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "sourceCatalogEntry",
      displayName: "sourceCatalogEntry",
      pluralDisplayName: "sourceCatalogEntry",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceDocument,
    metadata: {
      apiName: "trackedSourceDocuments",
      displayName: "trackedSourceDocuments",
      pluralDisplayName: "trackedSourceDocuments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsumptionBreakdownInformedByReview = defineLink({
  apiName: "consumptionBreakdownInformedByReview",
  one: {
    object: objConsumptionBreakdown,
    metadata: {
      apiName: "consumptionBreakdown",
      displayName: "consumptionBreakdown",
      pluralDisplayName: "consumptionBreakdown",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnalyticalReview,
    metadata: {
      apiName: "supportingReviews",
      displayName: "supportingReviews",
      pluralDisplayName: "supportingReviews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSourceDocument = defineCreateObjectAction({
  objectType: objSourceDocument,
  apiName: "register-source-document",
  displayName: "Register Source Document",
  description: "Register a newly retrieved ENECHO publication with its URL, SHA-256 hash, release version, and provisional/final flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    publicationDate: reqTs(),
    retrievalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtractEnergyTimeSeries = defineCreateObjectAction({
  objectType: objEnergyTimeSeries,
  apiName: "extract-energy-time-series",
  displayName: "Extract Energy Time Series",
  description: "Extract a reusable time series from a source document, recording the unit of measure, observation count, and reference year.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    seriesName: reqStr(),
    unitOfMeasure: reqStr(),
    observationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeConsumptionBreakdown = defineCreateObjectAction({
  objectType: objConsumptionBreakdown,
  apiName: "compute-consumption-breakdown",
  displayName: "Compute Consumption Breakdown",
  description: "Derive a consumption breakdown by sector or source from linked time series, computing absolute values and percentage shares.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    breakdownDimension: reqStr(),
    categoryLabel: reqStr(),
    consumptionValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorAnalyticalReview = defineCreateObjectAction({
  objectType: objAnalyticalReview,
  apiName: "author-analytical-review",
  displayName: "Author Analytical Review",
  description: "Create or update an analytical review document with derivation formulas, statistical conclusions, and data-quality caveats.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewTitle: reqStr(),
    fiscalYear: reqInt(),
    derivationFormula: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSourceCatalogEntry = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "update-source-catalog-entry",
  displayName: "Update Source Catalog Entry",
  description: "Add or revise a catalog entry tracking a source's URL, issue date, retrieval date, hash, and revision-handling policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalogUrl: reqStr(),
    issueDate: reqTs(),
    retrievalDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
