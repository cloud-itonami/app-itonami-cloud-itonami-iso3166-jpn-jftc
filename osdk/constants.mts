export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-jftc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jftcantitrustcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnJftc" as const;
export const ONTOLOGY_DISPLAY_NAME = "JFTC Antitrust & Bid-Rigging Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for independent antitrust compliance navigation under the Antimonopoly Act and Subcontract Act for operators operating in the Japanese public-sector procurement ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jftc-antitrust-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceOperator": "entityId",
  "AntitrustRegulation": "regulationId",
  "ComplianceAssessment": "assessmentId",
  "ProcurementContract": "contractId",
  "ComplianceFinding": "findingId",
  "RemediationPlan": "remediationId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-compliance-assessment": {
    "objectType": "ComplianceAssessment",
    "primaryKey": "assessmentId"
  },
  "record-compliance-finding": {
    "objectType": "ComplianceFinding",
    "primaryKey": "findingId"
  },
  "generate-remediation-plan": {
    "objectType": "RemediationPlan",
    "primaryKey": "remediationId"
  },
  "resolve-compliance-finding": {
    "objectType": "ComplianceFinding",
    "primaryKey": "findingId"
  },
  "register-procurement-contract": {
    "objectType": "ProcurementContract",
    "primaryKey": "contractId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
