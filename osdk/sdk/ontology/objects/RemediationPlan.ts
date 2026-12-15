import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceFinding } from './ComplianceFinding.js';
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

export namespace RemediationPlan {
  export type PropertyKeys =
    | 'assignedGovernor'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingId'
    | 'governanceStatus'
    | 'isCompleted'
    | 'planTitle'
    | 'remediationId'
    | 'stepsCount'
    | 'targetCompletionDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly addressedBy: $SingleLinkAccessor<ComplianceFinding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedGovernor'
     */
    readonly assignedGovernor: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanTitle'
     */
    readonly planTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemediationId'
     */
    readonly remediationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StepsCount'
     */
    readonly stepsCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCompletionDate'
     */
    readonly targetCompletionDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RemediationPlan, RemediationPlan.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationPlan.Props = keyof RemediationPlan.Props,
  > = $Osdk.Instance<RemediationPlan, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RemediationPlan.Props = keyof RemediationPlan.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RemediationPlan extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RemediationPlan';
  primaryKeyApiName: 'remediationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RemediationPlan.ObjectSet;
    props: RemediationPlan.Props;
    linksType: RemediationPlan.Links;
    strictProps: RemediationPlan.StrictProps;
    requiredProps: 'remediationId';
    apiName: 'RemediationPlan';
    description: 'A corrective action plan to address compliance findings and restore regulatory adherence.';
    displayName: 'Remediation Plan';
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
      addressedBy: $ObjectMetadata.Link<ComplianceFinding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'remediationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedGovernor'
       */
      assignedGovernor: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanTitle'
       */
      planTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemediationId'
       */
      remediationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StepsCount'
       */
      stepsCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCompletionDate'
       */
      targetCompletionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.RemediationPlan';
    status: 'ACTIVE';
    titleProperty: 'remediationId';
    type: 'object';
    visibility: undefined;
  };
}

export const RemediationPlan = {
  type: 'object',
  apiName: 'RemediationPlan',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'remediationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RemediationPlan',
  },
} satisfies RemediationPlan & { internalDoNotUseMetadata: { rid: string } } as RemediationPlan;
