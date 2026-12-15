import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerInspectionRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationDate: {
      displayName: 'CalibrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorCount: {
      displayName: 'SensorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Register a new field-inspection robot unit into the ontology with initial calibration and sensor configuration.
   */
  export interface Params {
    readonly calibrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly sensorCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new field-inspection robot unit into the ontology with initial calibration and sensor configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerInspectionRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerInspectionRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new field-inspection robot unit into the ontology with initial calibration and sensor configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"integer">} sensorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerInspectionRobot extends ActionDefinition<registerInspectionRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerInspectionRobot';
    description: 'Register a new field-inspection robot unit into the ontology with initial calibration and sensor configuration.';
    displayName: 'Register Inspection Robot';
    modifiedEntities: {
      InspectionRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: registerInspectionRobot.ParamsDefinition;
    rid: 'ri.action.register-inspection-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-inspection-robot';

    signatures: registerInspectionRobot.Signatures;
  };
  apiName: 'registerInspectionRobot';
  type: 'action';
  unsanitizedApiName: 'register-inspection-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerInspectionRobot: registerInspectionRobot = {
  apiName: 'registerInspectionRobot',
  type: 'action',
  unsanitizedApiName: 'register-inspection-robot',
  osdkMetadata: $osdkMetadata,
};
