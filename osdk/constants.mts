export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp.go.meti.enecho" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-go-meti-enecho-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.enechoenergystatistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpGoMetiEnecho" as const;
export const ONTOLOGY_DISPLAY_NAME = "METI Energy Statistics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving, tracing, and analyzing Japan's energy statistics published by the Ministry of Economy, Trade and Industry (METI) via the Agency for Natural Resources and Energy (ENECHO)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/enecho-energy-statistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourceDocument": "entityId",
  "EnergyTimeSeries": "entityId",
  "ConsumptionBreakdown": "entityId",
  "AnalyticalReview": "entityId",
  "SourceCatalogEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-document": {
    "objectType": "SourceDocument",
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
  },
  "update-source-catalog-entry": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
