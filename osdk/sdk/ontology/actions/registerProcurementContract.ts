import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    awardDate: {
      displayName: 'AwardDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    awardingAgency: {
      displayName: 'AwardingAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractId: {
      displayName: 'ContractId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractTitle: {
      displayName: 'ContractTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractValue: {
      displayName: 'ContractValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isSubcontracted: {
      displayName: 'IsSubcontracted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new public-sector procurement contract for compliance monitoring.
   */
  export interface Params {
    readonly awardDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly awardingAgency: ActionParam.PrimitiveType<'string'>;

    readonly contractId: ActionParam.PrimitiveType<'string'>;

    readonly contractTitle: ActionParam.PrimitiveType<'string'>;

    readonly contractValue: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSubcontracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new public-sector procurement contract for compliance monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new public-sector procurement contract for compliance monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [awardDate]
 * @param {ActionParam.PrimitiveType<"string">} awardingAgency
 * @param {ActionParam.PrimitiveType<"string">} contractId
 * @param {ActionParam.PrimitiveType<"string">} contractTitle
 * @param {ActionParam.PrimitiveType<"double">} contractValue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSubcontracted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementContract extends ActionDefinition<registerProcurementContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementContract';
    description: 'Registers a new public-sector procurement contract for compliance monitoring.';
    displayName: 'Register Procurement Contract';
    modifiedEntities: {
      ProcurementContract: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementContract.ParamsDefinition;
    rid: 'ri.action.register-procurement-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-contract';

    signatures: registerProcurementContract.Signatures;
  };
  apiName: 'registerProcurementContract';
  type: 'action';
  unsanitizedApiName: 'register-procurement-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementContract: registerProcurementContract = {
  apiName: 'registerProcurementContract',
  type: 'action',
  unsanitizedApiName: 'register-procurement-contract',
  osdkMetadata: $osdkMetadata,
};
