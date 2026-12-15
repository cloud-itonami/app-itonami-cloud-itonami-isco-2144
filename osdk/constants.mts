export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2144" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco2144mechanicalengineering" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2144" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-2144 Mechanical Engineering Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent mechanical engineering practice where a field-inspection robot performs measurement and vibration sensing under a governor-gated actor, preserving design and sign-" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-2144-mechanical-engineering-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InspectionRobot": "entityId",
  "MeasurementRecord": "entityId",
  "DesignSignOff": "entityId",
  "GovernorPolicy": "entityId",
  "ActorProposal": "entityId",
  "EquipmentAsset": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-inspection-robot": {
    "objectType": "InspectionRobot",
    "primaryKey": "entityId"
  },
  "record-vibration-measurement": {
    "objectType": "MeasurementRecord",
    "primaryKey": "entityId"
  },
  "submit-actor-proposal": {
    "objectType": "ActorProposal",
    "primaryKey": "entityId"
  },
  "approve-design-sign-off": {
    "objectType": "DesignSignOff",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "decommission-equipment-asset": {
    "objectType": "EquipmentAsset",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
