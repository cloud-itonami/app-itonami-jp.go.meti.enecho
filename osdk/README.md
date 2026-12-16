<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jp.go.meti.enecho — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-go-meti-enecho-v1`
- **Display Name**: METI Energy Statistics Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `metiEnechoEnergyStatisticsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `metiEnechoEnergyStatisticsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SourceDocument` (PK: `entityId`) — A published METI/ENECHO energy statistics document (PDF or EDN) that serves as the authoritative primary source for downstream extraction.
- `SourceCatalogEntry` (PK: `entityId`) — A metadata record in the source catalog that tracks URL, publication date, retrieval date, SHA-256 digest, and revision handling policy for each source document.
- `EnergyTimeSeries` (PK: `entityId`) — A small reusable time series extracted from source documents, representing energy consumption or production data points by sector, source, or period.
- `ConsumptionBreakdown` (PK: `entityId`) — A derived analytical record computing final energy consumption by sector or by source, with associated formulas and statistical results.
- `AnalyticalReview` (PK: `entityId`) — An analytical review document containing derived formulas, statistical values, interpretations, and data quality notes for a given fiscal year.
