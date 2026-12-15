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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2144 under ADR-2608130100 and ADR-0093.",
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

export const objInspectionRobot = defineObject({
  apiName: "InspectionRobot",
  displayName: "Field Inspection Robot",
  pluralDisplayName: "Field Inspection Robots",
  description: "Autonomous robot unit that performs equipment measurement, vibration sensing, and physical component inspection under actor governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    calibrationDate: ts(),
    sensorCount: int(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementRecord = defineObject({
  apiName: "MeasurementRecord",
  displayName: "Measurement Record",
  pluralDisplayName: "Measurement Records",
  description: "A single measurement event captured by the inspection robot during field work, including vibration and physical component data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measurementTimestamp: ts(),
    isAnomaly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDesignSignOff = defineObject({
  apiName: "DesignSignOff",
  displayName: "Design Sign-Off",
  pluralDisplayName: "Design Sign-Offs",
  description: "A human-gated approval record for a load-bearing design change or safety certification, required for high-risk actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signOffAuthority: str(),
    signOffTimestamp: ts(),
    riskLevel: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A rule set defining which actor-proposed actions require human sign-off and which are auto-approved by the Mechanical Engineering Governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    governanceLevel: str(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "An action proposed by the actor agent for execution, pending governor evaluation and potential human sign-off.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedAction: str(),
    proposalTimestamp: ts(),
    confidenceScore: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentAsset = defineObject({
  apiName: "EquipmentAsset",
  displayName: "Equipment Asset",
  pluralDisplayName: "Equipment Assets",
  description: "A physical piece of mechanical equipment under inspection by the field robot, tracked across measurement cycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    installationDate: ts(),
    operatingHours: int(),
    isDecommissioned: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRobotPerformsMeasurement = defineLink({
  apiName: "robotPerformsMeasurement",
  one: {
    object: objInspectionRobot,
    metadata: {
      apiName: "measurementRecords",
      displayName: "measurementRecords",
      pluralDisplayName: "measurementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "performingRobot",
      displayName: "performingRobot",
      pluralDisplayName: "performingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposesAction = defineLink({
  apiName: "actorProposesAction",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "governorPolicies",
      displayName: "governorPolicies",
      pluralDisplayName: "governorPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorGatesSignOff = defineLink({
  apiName: "governorGatesSignOff",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "designSignOffs",
      displayName: "designSignOffs",
      pluralDisplayName: "designSignOffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignSignOff,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotInspectsEquipment = defineLink({
  apiName: "robotInspectsEquipment",
  one: {
    object: objInspectionRobot,
    metadata: {
      apiName: "equipmentAssets",
      displayName: "equipmentAssets",
      pluralDisplayName: "equipmentAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentAsset,
    metadata: {
      apiName: "inspectingRobot",
      displayName: "inspectingRobot",
      pluralDisplayName: "inspectingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasurementSupportsSignOff = defineLink({
  apiName: "measurementSupportsSignOff",
  one: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "designSignOffs",
      displayName: "designSignOffs",
      pluralDisplayName: "designSignOffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDesignSignOff,
    metadata: {
      apiName: "supportingMeasurement",
      displayName: "supportingMeasurement",
      pluralDisplayName: "supportingMeasurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterInspectionRobot = defineCreateObjectAction({
  objectType: objInspectionRobot,
  apiName: "register-inspection-robot",
  displayName: "Register Inspection Robot",
  description: "Register a new field-inspection robot unit into the ontology with initial calibration and sensor configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    calibrationDate: reqTs(),
    sensorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordVibrationMeasurement = defineCreateObjectAction({
  objectType: objMeasurementRecord,
  apiName: "record-vibration-measurement",
  displayName: "Record Vibration Measurement",
  description: "Log a new vibration or physical measurement captured by the inspection robot during field work.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitActorProposal = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "submit-actor-proposal",
  displayName: "Submit Actor Proposal",
  description: "Submit an action proposal from the actor agent for governor evaluation and routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedAction: reqStr(),
    proposalTimestamp: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDesignSignOff = defineCreateObjectAction({
  objectType: objDesignSignOff,
  apiName: "approve-design-sign-off",
  displayName: "Approve Design Sign-Off",
  description: "Grant human sign-off approval for a high-risk or safety-critical design change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signOffAuthority: reqStr(),
    signOffTimestamp: reqTs(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernorPolicy = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "activate-governor-policy",
  displayName: "Activate Governor Policy",
  description: "Activate or deactivate a governor policy rule set to control action gating behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    governanceLevel: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionEquipmentAsset = defineCreateObjectAction({
  objectType: objEquipmentAsset,
  apiName: "decommission-equipment-asset",
  displayName: "Decommission Equipment Asset",
  description: "Mark an equipment asset as decommissioned and halt further inspection scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetTag: reqStr(),
    installationDate: reqTs(),
    operatingHours: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
