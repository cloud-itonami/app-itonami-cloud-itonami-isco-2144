import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decommissionEquipmentAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetTag: {
      displayName: 'AssetTag';
      multiplicity: false;
      nullable: false;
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
    installationDate: {
      displayName: 'InstallationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isDecommissioned: {
      displayName: 'IsDecommissioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatingHours: {
      displayName: 'OperatingHours';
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
   * Mark an equipment asset as decommissioned and halt further inspection scheduling.
   */
  export interface Params {
    readonly assetTag: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly installationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isDecommissioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatingHours: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an equipment asset as decommissioned and halt further inspection scheduling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decommissionEquipmentAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decommissionEquipmentAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an equipment asset as decommissioned and halt further inspection scheduling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetTag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} installationDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isDecommissioned]
 * @param {ActionParam.PrimitiveType<"integer">} operatingHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionEquipmentAsset extends ActionDefinition<decommissionEquipmentAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionEquipmentAsset';
    description: 'Mark an equipment asset as decommissioned and halt further inspection scheduling.';
    displayName: 'Decommission Equipment Asset';
    modifiedEntities: {
      EquipmentAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: decommissionEquipmentAsset.ParamsDefinition;
    rid: 'ri.action.decommission-equipment-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decommission-equipment-asset';

    signatures: decommissionEquipmentAsset.Signatures;
  };
  apiName: 'decommissionEquipmentAsset';
  type: 'action';
  unsanitizedApiName: 'decommission-equipment-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const decommissionEquipmentAsset: decommissionEquipmentAsset = {
  apiName: 'decommissionEquipmentAsset',
  type: 'action',
  unsanitizedApiName: 'decommission-equipment-asset',
  osdkMetadata: $osdkMetadata,
};
