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

export namespace AntitrustRegulation {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'enforcementSeverity'
    | 'executionMode'
    | 'governanceStatus'
    | 'isBidRiggingRelated'
    | 'lastAmendmentDate'
    | 'regulationId'
    | 'regulationName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly findingRecords: ComplianceFinding.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcementSeverity'
     */
    readonly enforcementSeverity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBidRiggingRelated'
     */
    readonly isBidRiggingRelated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAmendmentDate'
     */
    readonly lastAmendmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationId'
     */
    readonly regulationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegulationName'
     */
    readonly regulationName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AntitrustRegulation, AntitrustRegulation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AntitrustRegulation.Props = keyof AntitrustRegulation.Props,
  > = $Osdk.Instance<AntitrustRegulation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AntitrustRegulation.Props = keyof AntitrustRegulation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AntitrustRegulation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AntitrustRegulation';
  primaryKeyApiName: 'regulationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AntitrustRegulation.ObjectSet;
    props: AntitrustRegulation.Props;
    linksType: AntitrustRegulation.Links;
    strictProps: AntitrustRegulation.StrictProps;
    requiredProps: 'regulationId';
    apiName: 'AntitrustRegulation';
    description: 'A statutory instrument under the Antimonopoly Act (独占禁止法) or Subcontract Act (下請法) that governs compliance obligations.';
    displayName: 'Antitrust Regulation';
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
      findingRecords: $ObjectMetadata.Link<ComplianceFinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'regulationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementSeverity'
       */
      enforcementSeverity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBidRiggingRelated'
       */
      isBidRiggingRelated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAmendmentDate'
       */
      lastAmendmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationId'
       */
      regulationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationName'
       */
      regulationName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AntitrustRegulation';
    status: 'ACTIVE';
    titleProperty: 'regulationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AntitrustRegulation = {
  type: 'object',
  apiName: 'AntitrustRegulation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'regulationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AntitrustRegulation',
  },
} satisfies AntitrustRegulation & { internalDoNotUseMetadata: { rid: string } } as AntitrustRegulation;
