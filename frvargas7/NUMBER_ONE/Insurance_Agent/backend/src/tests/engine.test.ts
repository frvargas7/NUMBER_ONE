import { evaluateRules, AssessmentInput } from '../rules/engine';
import naicsSample from '../data/naics_sample.json';

describe('Rules Engine', () => {
  const base: AssessmentInput = {
    naics: '541611',
    industry: 'Professional Services',
    businessStructure: 'llc',
    licenses: [],
    has1099: false,
    hasGovContracts: [],
    clientJobSites: false,
    annualRevenue: 100000,
    typicalContractValue: 10000,
    handlesPHI: false,
    handlesAlcohol: false,
    providesProfessionalAdvice: true,
    usesVehicles: false,
    vehicleOwnership: 'personal',
    existingInsurance: [],
    country: 'US',
    state: 'CA'
  };

  test('E&O recommended when providesProfessionalAdvice is true', () => {
    const results = evaluateRules(base, naicsSample);
    expect(results.some(r => r.coverageId === 'errors_omissions')).toBe(true);
  });

  test('Workers comp legal when has1099 is true', () => {
    const input = { ...base, has1099: true };
    const results = evaluateRules(input, naicsSample);
    expect(results.some(r => r.coverageId === 'workers_comp' && r.category === 'legal')).toBe(true);
  });

  test('General liability recommended for client job sites', () => {
    const input = { ...base, clientJobSites: true };
    const results = evaluateRules(input, naicsSample);
    expect(results.some(r => r.coverageId === 'general_liability')).toBe(true);
  });

  test('Umbrella recommended for high revenue and contract values', () => {
    const input = { ...base, annualRevenue: 600000, typicalContractValue: 200000 };
    const results = evaluateRules(input, naicsSample);
    expect(results.some(r => r.coverageId === 'umbrella_liability')).toBe(true);
  });

  test('NAICS mapping influences industry-based rule', () => {
    const input = { ...base, naics: '236115', industry: 'Unknown', clientJobSites: false };
    const results = evaluateRules(input, naicsSample);
    // Construction NAICS should map to Construction industry and trigger GL recommendation
    expect(results.some(r => r.coverageId === 'general_liability')).toBe(true);
  });
});

