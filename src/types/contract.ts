export type ContractType = 'canonical' | 'integration' | 'export';
export type ContractStatus = 'draft' | 'active' | 'deprecated';
export type RelationshipType = 'one_to_one' | 'one_to_many' | 'many_to_many';
export type FieldType = 'string' | 'number' | 'boolean' | 'date' | 'enum';
export type DeliveryMode = 'batch' | 'api' | 'event';
export type TransportType = 'http' | 'kafka' | 'sftp';
export type DataClassification = 'public' | 'internal' | 'confidential';

export interface EntityRelationship {
  target: string;
  type: RelationshipType;
}

export interface Entity {
  name: string;
  description: string;
  relationships: (EntityRelationship | string)[];
}

export interface Field {
  name: string;
  description: string;
  type: FieldType | string;
  required: boolean;
  nullable: boolean;
  allowed_values?: string[];
  constraints?: string[];
}

export interface BusinessRule {
  id: string;
  rule: string;
}

export interface DataContract {
  contract_type: ContractType;
  metadata: {
    contract_id: string;
    name: string;
    domain: string;
    version: string;
    status: ContractStatus;
    owner: {
      team: string;
      contact: string;
    };
    consumers: string[];
  };
  purpose: string;
  scope: {
    includes: string[];
    excludes: string[];
  };
  entities: Entity[];
  schema: {
    fields: Field[];
  };
  business_rules: BusinessRule[];
  ownership: {
    source_of_truth: {
      [key: string]: string;
    };
  };
  interface: {
    delivery_mode: DeliveryMode;
    frequency: string;
    format: 'json' | 'csv';
    transport: TransportType;
    primary_key: string[];
  };
  data_quality: {
    freshness: string;
    completeness: string;
    validity: string;
    uniqueness: string;
  };
  security: {
    classification: DataClassification;
    pii_fields: string[];
    encryption: {
      in_transit: string;
      at_rest: string;
    };
  };
  versioning: {
    strategy: string;
    notice_period: string;
    deprecation_period: string;
  };
  operations: {
    validation: string;
    rejection_policy: string;
    reconciliation: string;
    alerting: string;
  };
}

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}
