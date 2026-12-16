export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp.go.meti.enecho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-go-meti-enecho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.metienechoenergystatistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpGoMetiEnecho" as const;
export const ONTOLOGY_DISPLAY_NAME = "METI Energy Statistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving, extracting, and analyzing Japanese energy statistics published by the Ministry of Economy, Trade and Industry (METI) Agency for Natural Resources and Energy." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "metiEnechoEnergyStatisticsToRepositoryAnchor",
    "fromObject": "SourceDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "metiEnechoEnergyStatisticsToCanonicalParent",
    "fromObject": "SourceDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/meti-enecho-energy-statistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourceDocument": "entityId",
  "SourceCatalogEntry": "entityId",
  "EnergyTimeSeries": "entityId",
  "ConsumptionBreakdown": "entityId",
  "AnalyticalReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-document": {
    "objectType": "SourceDocument",
    "primaryKey": "entityId"
  },
  "update-source-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "extract-energy-time-series": {
    "objectType": "EnergyTimeSeries",
    "primaryKey": "entityId"
  },
  "compute-consumption-breakdown": {
    "objectType": "ConsumptionBreakdown",
    "primaryKey": "entityId"
  },
  "author-analytical-review": {
    "objectType": "AnalyticalReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
