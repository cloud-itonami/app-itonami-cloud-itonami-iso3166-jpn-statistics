export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-statistics" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jpnstatisticsreportingcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnStat" as const;
export const ONTOLOGY_DISPLAY_NAME = "Statistics Japan Reporting-Obligation Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating official-statistics reporting obligations under the Statistics Act (統計法) for operators contracted with Statistics Japan (総務省統計局)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jpn-statistics-reporting-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReportingObligation": "entityId",
  "ComplianceOperator": "entityId",
  "SurveySubmission": "entityId",
  "ComplianceGovernor": "entityId",
  "AuditLedgerEntry": "entityId",
  "StatisticsActProvision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-reporting-obligation": {
    "objectType": "ReportingObligation",
    "primaryKey": "entityId"
  },
  "submit-survey-data": {
    "objectType": "SurveySubmission",
    "primaryKey": "entityId"
  },
  "appoint-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
