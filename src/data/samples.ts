import { DataContract } from '../types/contract';

export const SAMPLES: DataContract[] = [
  {
    contract_type: 'canonical',
    metadata: {
      contract_id: 'WF-CAN-001',
      name: 'Workforce Canonical Model',
      domain: 'People',
      version: '1.2.0',
      status: 'active',
      owner: {
        team: 'Data Architecture',
        contact: 'arch@company.com'
      },
      consumers: ['Payroll', 'Recruiting', 'IT Ops']
    },
    purpose: 'Centralized definition of employee and organizational data.',
    scope: {
      includes: ['Employees', 'Positions', 'Departments'],
      excludes: ['Contractors', 'Candidates']
    },
    entities: [
      {
        name: 'Employee',
        description: 'A person employed by the organization.',
        relationships: [
          { target: 'Position', type: 'one_to_one' },
          { target: 'Department', type: 'one_to_many' }
        ]
      },
      {
        name: 'Position',
        description: 'A specific role within the organization.',
        relationships: []
      }
    ],
    schema: {
      fields: [
        { name: 'employee_id', description: 'Unique identifier', type: 'string', required: true, nullable: false },
        { name: 'first_name', description: 'Legal first name', type: 'string', required: true, nullable: false },
        { name: 'last_name', description: 'Legal last name', type: 'string', required: true, nullable: false },
        { name: 'email', description: 'Corporate email', type: 'string', required: true, nullable: false },
        { name: 'status', description: 'Employment status', type: 'enum', required: true, nullable: false, allowed_values: ['active', 'on_leave', 'terminated'] }
      ]
    },
    business_rules: [
      { id: 'BR-001', rule: 'Email must follow corporate pattern @company.com' },
      { id: 'BR-002', rule: 'Employee must have at least one active position' }
    ],
    ownership: {
      source_of_truth: {
        'Employee': 'HRIS-Core'
      }
    },
    interface: {
      delivery_mode: 'api',
      frequency: 'real-time',
      format: 'json',
      transport: 'http',
      primary_key: ['employee_id']
    },
    data_quality: {
      freshness: '< 5 minutes',
      completeness: '100% for required fields',
      validity: 'Schema compliant',
      uniqueness: 'employee_id must be unique'
    },
    security: {
      classification: 'confidential',
      pii_fields: ['first_name', 'last_name', 'email'],
      encryption: {
        in_transit: 'TLS 1.3',
        at_rest: 'AES-256'
      }
    },
    versioning: {
      strategy: 'semantic',
      notice_period: '30 days',
      deprecation_period: '90 days'
    },
    operations: {
      validation: 'Strict',
      rejection_policy: 'Block and Alert',
      reconciliation: 'Weekly',
      alerting: 'Slack/PagerDuty'
    }
  },
  {
    contract_type: 'integration',
    metadata: {
      contract_id: 'HR-PAY-002',
      name: 'HRIS → Payroll Integration',
      domain: 'Finance',
      version: '2.0.1',
      status: 'active',
      owner: {
        team: 'Integrations',
        contact: 'integrations@company.com'
      },
      consumers: ['Payroll System']
    },
    purpose: 'Sync employee data to payroll for processing.',
    scope: {
      includes: ['Active Employees', 'Bank Details'],
      excludes: ['Terminated Employees']
    },
    entities: [
      {
        name: 'PayrollRecord',
        description: 'Data required for payroll processing.',
        relationships: []
      }
    ],
    schema: {
      fields: [
        { name: 'emp_id', description: 'Mapped from employee_id', type: 'string', required: true, nullable: false },
        { name: 'gross_salary', description: 'Monthly salary', type: 'number', required: true, nullable: false },
        { name: 'bank_account', description: 'Encrypted account number', type: 'string', required: true, nullable: false }
      ]
    },
    business_rules: [
      { id: 'IR-001', rule: 'Salary must be positive' }
    ],
    ownership: {
      source_of_truth: {
        'PayrollRecord': 'Payroll-DB'
      }
    },
    interface: {
      delivery_mode: 'batch',
      frequency: 'daily',
      format: 'csv',
      transport: 'sftp',
      primary_key: ['emp_id']
    },
    data_quality: {
      freshness: 'Daily sync',
      completeness: '99.9%',
      validity: 'Format check',
      uniqueness: 'emp_id unique'
    },
    security: {
      classification: 'confidential',
      pii_fields: ['bank_account'],
      encryption: {
        in_transit: 'SSH/SFTP',
        at_rest: 'AES-256'
      }
    },
    versioning: {
      strategy: 'semantic',
      notice_period: '14 days',
      deprecation_period: '30 days'
    },
    operations: {
      validation: 'Schema + Business Rules',
      rejection_policy: 'Retry 3 times',
      reconciliation: 'Daily',
      alerting: 'Email'
    }
  },
  {
    contract_type: 'export',
    metadata: {
      contract_id: 'BEN-EXP-003',
      name: 'Benefits Vendor Export',
      domain: 'Benefits',
      version: '1.0.0',
      status: 'draft',
      owner: {
        team: 'Benefits Admin',
        contact: 'benefits@company.com'
      },
      consumers: ['HealthCareProvider Inc.']
    },
    purpose: 'Export eligible employees to benefits provider.',
    scope: {
      includes: ['Eligible Employees'],
      excludes: ['Part-time Employees']
    },
    entities: [
      {
        name: 'BenefitExport',
        description: 'Filtered view of employee data.',
        relationships: []
      }
    ],
    schema: {
      fields: [
        { name: 'id', description: 'Provider ID', type: 'string', required: true, nullable: false },
        { name: 'full_name', description: 'Concatenated name', type: 'string', required: true, nullable: false },
        { name: 'plan_type', description: 'Selected plan', type: 'enum', required: true, nullable: false, allowed_values: ['gold', 'silver', 'bronze'] }
      ]
    },
    business_rules: [
      { id: 'ER-001', rule: 'Only full-time employees included' }
    ],
    ownership: {
      source_of_truth: {
        'BenefitExport': 'Benefits-Portal'
      }
    },
    interface: {
      delivery_mode: 'event',
      frequency: 'on-change',
      format: 'json',
      transport: 'kafka',
      primary_key: ['id']
    },
    data_quality: {
      freshness: 'Real-time',
      completeness: '100%',
      validity: 'Schema check',
      uniqueness: 'id unique'
    },
    security: {
      classification: 'confidential',
      pii_fields: ['full_name'],
      encryption: {
        in_transit: 'mTLS',
        at_rest: 'AES-256'
      }
    },
    versioning: {
      strategy: 'semantic',
      notice_period: '60 days',
      deprecation_period: '120 days'
    },
    operations: {
      validation: 'Strict',
      rejection_policy: 'Manual Review',
      reconciliation: 'Monthly',
      alerting: 'Slack'
    }
  },
  {
    "contract_type": "canonical",
    "metadata": {
      "contract_id": "urn:benandfrank:clinical:rda:v1",
      "name": "Historial Clínico Optométrico (RDA FHIR)",
      "domain": "Clinical",
      "version": "1.0.0",
      "status": "active",
      "owner": {
        "team": "Customer Journey Stream-Aligned Team / ESE",
        "contact": "Dirección Científica B&F Colombia"
      },
      "consumers": [
        "MinSalud Colombia (IHCE API Gateway)",
        "DWH (Data)"
      ]
    },
    "purpose": "Única fuente de verdad estructurada para la historia clínica optométrica, garantizando su integridad y la interoperabilidad con el ecosistema IHCE de Colombia usando el estándar HL7 FHIR R4.",
    "scope": {
      "includes": [
        "Consultas Optométricas Ambulatorias (Encounter)",
        "Consentimientos Informados y Firmas Digitales",
        "Diagnósticos (Condition) y Resultados (Observation)"
      ],
      "excludes": [
        "Consultas abandonadas o en estado Draft"
      ]
    },
    "entities": [
      {
        "name": "Patient",
        "description": "Paciente que recibe la atención de salud.",
        "relationships": []
      },
      {
        "name": "Encounter",
        "description": "Acto clínico ambulatorio individual que engloba la visita.",
        "relationships": [
          "Pertenece a 1 Patient"
        ]
      },
      {
        "name": "Composition",
        "description": "Documento clínico finalizable que organiza todas las secciones del historial.",
        "relationships": [
          "Agrupa Encounter, Patient, Observations y Diagnoses"
        ]
      }
    ],
    "schema": {
      "fields": [
        {
          "name": "exam_id",
          "description": "Llave primaria interna generada por OptiRecord",
          "type": "string",
          "required": true,
          "nullable": false
        },
        {
          "name": "patient.document_type",
          "description": "Tipo de documento de identidad (ej. CC, TI)",
          "type": "enum",
          "required": true,
          "nullable": false
        },
        {
          "name": "patient.document_number",
          "description": "Número de identificación del paciente",
          "type": "string",
          "required": true,
          "nullable": false
        },
        {
          "name": "encounter.encounter_number",
          "description": "Identificador único de la atención clínica",
          "type": "string",
          "required": true,
          "nullable": false
        },
        {
          "name": "encounter.date_time_start",
          "description": "Timestamp ISO del inicio del examen",
          "type": "timestamp",
          "required": true,
          "nullable": false
        },
        {
          "name": "status",
          "description": "Estado de la generación del documento",
          "type": "enum",
          "required": true,
          "nullable": false,
          "allowed_values": [
            "Draft",
            "Ready for Validation",
            "Validation Error",
            "Ready to Submit",
            "Submitted",
            "Failed"
          ]
        }
      ]
    },
    "business_rules": [
      {
        "id": "RDA-001",
        "rule": "El paquete final debe ser un Bundle FHIR de tipo document y la primera entrada debe ser obligatoriamente Composition."
      },
      {
        "id": "RDA-002",
        "rule": "Si existen secciones clínicas vacías, se debe inyectar el código estándar emptyReason para evitar rechazos."
      },
      {
        "id": "RDA-003",
        "rule": "El paciente debe tener registro de firma de consentimiento previo (Habeas Data) para validar el documento clínico."
      }
    ],
    "ownership": {
      "source_of_truth": {
        "Historial_Clinico": "OptiRecord DB (Custodiada por Dirección Científica)"
      }
    },
    "interface": {
      "delivery_mode": "JSON Download / API Rest" as any,
      "frequency": "Mensual / Tiempo real en cierre de consulta",
      "format": "json",
      "transport": "http",
      "primary_key": [
        "exam_id",
        "encounter.encounter_number"
      ]
    },
    "data_quality": {
      "freshness": "Actualizado al momento del cierre de la cita clínica",
      "completeness": "Verificado por Validador Local FHIR previo a su exportación",
      "validity": "Validación contra catálogos oficiales de MinSalud (CIE-10, CUPS)",
      "uniqueness": "Un exam_id por encounter finalizado"
    },
    "security": {
      "classification": "confidential",
      "pii_fields": [
        "patient.first_name",
        "patient.last_name",
        "patient.document_number",
        "patient.birth_date"
      ],
      "encryption": {
        "in_transit": "TLS (implícito para integración IHCE)",
        "at_rest": "Encriptación requerida para cumplimiento de retención legal de 10 años"
      }
    },
    "versioning": {
      "strategy": "semantic",
      "notice_period": "30 days",
      "deprecation_period": "90 days"
    },
    "operations": {
      "validation": "El Validador Local aplica reglas obligatorias antes del envío para evitar rechazos en el gateway del MinSalud",
      "rejection_policy": "Bloqueo de exportación o transmisión si el validador detecta errores de estructura o falta de consentimientos",
      "reconciliation": "Mensual (Cruce de cuentas con MinSalud)",
      "alerting": "Notificación y guardado de errores HTTP (4xx/5xx) para monitoreo de reintentos e incidencias operativas"
    }
  }
];
