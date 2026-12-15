import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateRemediationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedGovernor: {
      displayName: 'AssignedGovernor';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planTitle: {
      displayName: 'PlanTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remediationId: {
      displayName: 'RemediationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stepsCount: {
      displayName: 'StepsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetCompletionDate: {
      displayName: 'TargetCompletionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produces a corrective action plan to address one or more open compliance findings.
   */
  export interface Params {
    readonly assignedGovernor?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planTitle: ActionParam.PrimitiveType<'string'>;

    readonly remediationId: ActionParam.PrimitiveType<'string'>;

    readonly stepsCount: ActionParam.PrimitiveType<'integer'>;

    readonly targetCompletionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a corrective action plan to address one or more open compliance findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateRemediationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateRemediationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a corrective action plan to address one or more open compliance findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedGovernor]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [findingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} planTitle
 * @param {ActionParam.PrimitiveType<"string">} remediationId
 * @param {ActionParam.PrimitiveType<"integer">} stepsCount
 * @param {ActionParam.PrimitiveType<"timestamp">} targetCompletionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRemediationPlan extends ActionDefinition<generateRemediationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRemediationPlan';
    description: 'Produces a corrective action plan to address one or more open compliance findings.';
    displayName: 'Generate Remediation Plan';
    modifiedEntities: {
      RemediationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateRemediationPlan.ParamsDefinition;
    rid: 'ri.action.generate-remediation-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-remediation-plan';

    signatures: generateRemediationPlan.Signatures;
  };
  apiName: 'generateRemediationPlan';
  type: 'action';
  unsanitizedApiName: 'generate-remediation-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateRemediationPlan: generateRemediationPlan = {
  apiName: 'generateRemediationPlan',
  type: 'action',
  unsanitizedApiName: 'generate-remediation-plan',
  osdkMetadata: $osdkMetadata,
};
