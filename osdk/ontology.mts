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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-jftc under ADR-2608130100 and ADR-0093.",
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

export const objComplianceOperator = defineObject({
  apiName: "ComplianceOperator",
  displayName: "Compliance Operator",
  pluralDisplayName: "Compliance Operators",
  description: "An already-incorporated entity that engages the JFTC compliance service for bid-rigging prevention and subcontractor fair-dealing navigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    incorporationDate: ts(),
    iso3166Code: str(),
    priorFilingCount: int(),
    activeComplianceStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAntitrustRegulation = defineObject({
  apiName: "AntitrustRegulation",
  displayName: "Antitrust Regulation",
  pluralDisplayName: "Antitrust Regulations",
  description: "A statutory instrument under the Antimonopoly Act (独占禁止法) or Subcontract Act (下請法) that governs compliance obligations.",
  primaryKeyPropertyApiName: "regulationId",
  titlePropertyApiName: "regulationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regulationId: str(),
    regulationName: str(),
    effectiveDate: ts(),
    enforcementSeverity: dbl(),
    isBidRiggingRelated: bool(),
    lastAmendmentDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAssessment = defineObject({
  apiName: "ComplianceAssessment",
  displayName: "Compliance Assessment",
  pluralDisplayName: "Compliance Assessments",
  description: "A structured evaluation of an operator's adherence to applicable antitrust and subcontract regulations.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessmentDate: ts(),
    overallRiskScore: dbl(),
    findingsCount: int(),
    isRemediationRequired: bool(),
    assessmentNotes: str(),
    entityId: str(),
    contractId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementContract = defineObject({
  apiName: "ProcurementContract",
  displayName: "Procurement Contract",
  pluralDisplayName: "Procurement Contracts",
  description: "A public-sector procurement contract that may be subject to bid-rigging scrutiny and subcontractor fairness obligations.",
  primaryKeyPropertyApiName: "contractId",
  titlePropertyApiName: "contractId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contractId: str(),
    contractTitle: str(),
    awardingAgency: str(),
    contractValue: dbl(),
    awardDate: ts(),
    isSubcontracted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFinding = defineObject({
  apiName: "ComplianceFinding",
  displayName: "Compliance Finding",
  pluralDisplayName: "Compliance Findings",
  description: "An individual finding or violation identified during a compliance assessment under applicable antitrust regulation.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    findingCategory: str(),
    severityLevel: int(),
    identifiedDate: ts(),
    isResolved: bool(),
    evidenceReference: str(),
    assessmentId: str(),
    regulationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRemediationPlan = defineObject({
  apiName: "RemediationPlan",
  displayName: "Remediation Plan",
  pluralDisplayName: "Remediation Plans",
  description: "A corrective action plan to address compliance findings and restore regulatory adherence.",
  primaryKeyPropertyApiName: "remediationId",
  titlePropertyApiName: "remediationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    remediationId: str(),
    planTitle: str(),
    targetCompletionDate: ts(),
    stepsCount: int(),
    isCompleted: bool(),
    assignedGovernor: str(),
    findingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorAssessment = defineLink({
  apiName: "operatorAssessment",
  one: {
    object: objComplianceOperator,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "assessedOperator",
      displayName: "assessedOperator",
      pluralDisplayName: "assessedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentFinding = defineLink({
  apiName: "assessmentFinding",
  one: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "findingRecords",
      displayName: "findingRecords",
      pluralDisplayName: "findingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFinding,
    metadata: {
      apiName: "assessedBy",
      displayName: "assessedBy",
      pluralDisplayName: "assessedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkFindingRemediation = defineLink({
  apiName: "findingRemediation",
  one: {
    object: objComplianceFinding,
    metadata: {
      apiName: "remediationRecords",
      displayName: "remediationRecords",
      pluralDisplayName: "remediationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRemediationPlan,
    metadata: {
      apiName: "addressedBy",
      displayName: "addressedBy",
      pluralDisplayName: "addressedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkContractAssessment = defineLink({
  apiName: "contractAssessment",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAssessment,
    metadata: {
      apiName: "assessedContract",
      displayName: "assessedContract",
      pluralDisplayName: "assessedContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contractId",
});

export const linkRegulationFinding = defineLink({
  apiName: "regulationFinding",
  one: {
    object: objAntitrustRegulation,
    metadata: {
      apiName: "findingRecords",
      displayName: "findingRecords",
      pluralDisplayName: "findingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceFinding,
    metadata: {
      apiName: "governedBy",
      displayName: "governedBy",
      pluralDisplayName: "governedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regulationId",
});

export const actionInitiateComplianceAssessment = defineCreateObjectAction({
  objectType: objComplianceAssessment,
  apiName: "initiate-compliance-assessment",
  displayName: "Initiate Compliance Assessment",
  description: "Creates a new compliance assessment for an operator against applicable antitrust regulations.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    assessmentDate: reqTs(),
    overallRiskScore: reqDbl(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFinding,
  apiName: "record-compliance-finding",
  displayName: "Record Compliance Finding",
  description: "Logs a new finding identified during an active compliance assessment.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingCategory: reqStr(),
    severityLevel: reqInt(),
    identifiedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRemediationPlan = defineCreateObjectAction({
  objectType: objRemediationPlan,
  apiName: "generate-remediation-plan",
  displayName: "Generate Remediation Plan",
  description: "Produces a corrective action plan to address one or more open compliance findings.",
  status: "active",
  parameterConfiguration: {
    remediationId: reqStr(),
    planTitle: reqStr(),
    targetCompletionDate: reqTs(),
    stepsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceFinding = defineCreateObjectAction({
  objectType: objComplianceFinding,
  apiName: "resolve-compliance-finding",
  displayName: "Resolve Compliance Finding",
  description: "Marks a compliance finding as resolved after verified remediation.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    findingCategory: reqStr(),
    severityLevel: reqInt(),
    identifiedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterProcurementContract = defineCreateObjectAction({
  objectType: objProcurementContract,
  apiName: "register-procurement-contract",
  displayName: "Register Procurement Contract",
  description: "Registers a new public-sector procurement contract for compliance monitoring.",
  status: "active",
  parameterConfiguration: {
    contractId: reqStr(),
    contractTitle: reqStr(),
    awardingAgency: reqStr(),
    contractValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
