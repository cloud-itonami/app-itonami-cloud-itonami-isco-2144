import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDesignSignOff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffAuthority: {
      displayName: 'SignOffAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signOffTimestamp: {
      displayName: 'SignOffTimestamp';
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
   * Grant human sign-off approval for a high-risk or safety-critical design change.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly signOffAuthority: ActionParam.PrimitiveType<'string'>;

    readonly signOffTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grant human sign-off approval for a high-risk or safety-critical design change.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDesignSignOff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDesignSignOff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grant human sign-off approval for a high-risk or safety-critical design change.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"string">} signOffAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} signOffTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDesignSignOff extends ActionDefinition<approveDesignSignOff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDesignSignOff';
    description: 'Grant human sign-off approval for a high-risk or safety-critical design change.';
    displayName: 'Approve Design Sign-Off';
    modifiedEntities: {
      DesignSignOff: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDesignSignOff.ParamsDefinition;
    rid: 'ri.action.approve-design-sign-off';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-design-sign-off';

    signatures: approveDesignSignOff.Signatures;
  };
  apiName: 'approveDesignSignOff';
  type: 'action';
  unsanitizedApiName: 'approve-design-sign-off';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDesignSignOff: approveDesignSignOff = {
  apiName: 'approveDesignSignOff',
  type: 'action',
  unsanitizedApiName: 'approve-design-sign-off',
  osdkMetadata: $osdkMetadata,
};
