import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceAssessment } from './ComplianceAssessment.js';
import type { RemediationPlan } from './RemediationPlan.js';
import type { AntitrustRegulation } from './AntitrustRegulation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ComplianceFinding {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceReference'
    | 'executionMode'
    | 'findingCategory'
    | 'findingId'
    | 'governanceStatus'
    | 'identifiedDate'
    | 'isResolved'
    | 'regulationId'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessedBy: $SingleLinkAccessor<ComplianceAssessment>;
    readonly governedBy: $SingleLinkAccessor<AntitrustRegulation>;
    readonly remediationRecords: RemediationPlan.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvidenceReference'
     */
    readonly evidenceReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingCategory'
     */
    readonly findingCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentifiedDate'
     */
    readonly identifiedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationId'
     */
    readonly regulationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceFinding, ComplianceFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceFinding.Props = keyof ComplianceFinding.Props,
  > = $Osdk.Instance<ComplianceFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceFinding.Props = keyof ComplianceFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceFinding';
  primaryKeyApiName: 'findingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceFinding.ObjectSet;
    props: ComplianceFinding.Props;
    linksType: ComplianceFinding.Links;
    strictProps: ComplianceFinding.StrictProps;
    requiredProps: 'findingId';
    apiName: 'ComplianceFinding';
    description: 'An individual finding or violation identified during a compliance assessment under applicable antitrust regulation.';
    displayName: 'Compliance Finding';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assessedBy: $ObjectMetadata.Link<ComplianceAssessment, false>;
      governedBy: $ObjectMetadata.Link<AntitrustRegulation, false>;
      remediationRecords: $ObjectMetadata.Link<RemediationPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'findingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceReference'
       */
      evidenceReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingCategory'
       */
      findingCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentifiedDate'
       */
      identifiedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationId'
       */
      regulationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ComplianceFinding';
    status: 'ACTIVE';
    titleProperty: 'findingId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceFinding = {
  type: 'object',
  apiName: 'ComplianceFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'findingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceFinding',
  },
} satisfies ComplianceFinding & { internalDoNotUseMetadata: { rid: string } } as ComplianceFinding;
