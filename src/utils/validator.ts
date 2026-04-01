import { DataContract, ValidationResult } from '../types/contract';

export function validateContract(contract: any): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!contract.contract_type) {
    errors.push('Missing contract_type');
  } else if (!['canonical', 'integration', 'export'].includes(contract.contract_type)) {
    errors.push(`Invalid contract_type: ${contract.contract_type}`);
  }

  if (!contract.metadata) {
    errors.push('Missing metadata');
  } else {
    if (!contract.metadata.contract_id) errors.push('Missing metadata.contract_id');
    if (!contract.metadata.name) errors.push('Missing metadata.name');
    if (!contract.metadata.version) errors.push('Missing metadata.version');
  }

  if (!contract.schema || !Array.isArray(contract.schema.fields)) {
    errors.push('Missing or invalid schema.fields');
  } else {
    const fieldNames = new Set();
    contract.schema.fields.forEach((field: any, index: number) => {
      if (!field.name) errors.push(`Field at index ${index} is missing a name`);
      if (field.name && fieldNames.has(field.name)) errors.push(`Duplicate field name: ${field.name}`);
      if (field.name) fieldNames.add(field.name);
      
      if (!field.type) errors.push(`Field "${field.name || index}" is missing a type`);
    });
  }

  if (contract.business_rules && Array.isArray(contract.business_rules)) {
    const ruleIds = new Set();
    contract.business_rules.forEach((rule: any) => {
      if (rule.id && ruleIds.has(rule.id)) errors.push(`Duplicate business rule ID: ${rule.id}`);
      if (rule.id) ruleIds.add(rule.id);
    });
  }

  // Warnings
  if (!contract.purpose) warnings.push('Contract purpose is missing');
  if (!contract.data_quality) warnings.push('Data quality metrics are missing');
  if (!contract.security?.pii_fields?.length) warnings.push('No PII fields identified (verify if this is correct)');

  return { errors, warnings };
}
