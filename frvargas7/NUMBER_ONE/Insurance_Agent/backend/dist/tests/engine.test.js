"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const engine_1 = require("../rules/engine");
const naics_sample_json_1 = __importDefault(require("../data/naics_sample.json"));
describe('Rules Engine', () => {
    const base = {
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
        const results = (0, engine_1.evaluateRules)(base, naics_sample_json_1.default);
        expect(results.some(r => r.coverageId === 'errors_omissions')).toBe(true);
    });
    test('Workers comp legal when has1099 is true', () => {
        const input = { ...base, has1099: true };
        const results = (0, engine_1.evaluateRules)(input, naics_sample_json_1.default);
        expect(results.some(r => r.coverageId === 'workers_comp' && r.category === 'legal')).toBe(true);
    });
    test('General liability recommended for client job sites', () => {
        const input = { ...base, clientJobSites: true };
        const results = (0, engine_1.evaluateRules)(input, naics_sample_json_1.default);
        expect(results.some(r => r.coverageId === 'general_liability')).toBe(true);
    });
    test('Umbrella recommended for high revenue and contract values', () => {
        const input = { ...base, annualRevenue: 600000, typicalContractValue: 200000 };
        const results = (0, engine_1.evaluateRules)(input, naics_sample_json_1.default);
        expect(results.some(r => r.coverageId === 'umbrella_liability')).toBe(true);
    });
    test('NAICS mapping influences industry-based rule', () => {
        const input = { ...base, naics: '236115', industry: 'Unknown', clientJobSites: false };
        const results = (0, engine_1.evaluateRules)(input, naics_sample_json_1.default);
        // Construction NAICS should map to Construction industry and trigger GL recommendation
        expect(results.some(r => r.coverageId === 'general_liability')).toBe(true);
    });
});
