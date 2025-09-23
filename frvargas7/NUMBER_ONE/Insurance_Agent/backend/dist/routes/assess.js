"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const engine_1 = require("../rules/engine");
const naics_sample_json_1 = __importDefault(require("../data/naics_sample.json"));
const router = (0, express_1.Router)();
const GovContractEnum = zod_1.z.enum(['federal', 'state', 'local']);
const BusinessStructureEnum = zod_1.z.enum(['sole_proprietor', 'llc', 'corporation', 'partnership']);
const VehicleOwnershipEnum = zod_1.z.enum(['business', 'personal', 'both']);
const AssessSchema = zod_1.z.object({
    naics: zod_1.z.string().min(1),
    industry: zod_1.z.string().min(1),
    businessStructure: BusinessStructureEnum,
    licenses: zod_1.z.array(zod_1.z.string()).default([]),
    has1099: zod_1.z.boolean(),
    hasGovContracts: zod_1.z.array(GovContractEnum).default([]),
    clientJobSites: zod_1.z.boolean(),
    annualRevenue: zod_1.z.number().nonnegative(),
    typicalContractValue: zod_1.z.number().nonnegative(),
    handlesPHI: zod_1.z.boolean(),
    handlesAlcohol: zod_1.z.boolean(),
    providesProfessionalAdvice: zod_1.z.boolean(),
    usesVehicles: zod_1.z.boolean(),
    vehicleOwnership: VehicleOwnershipEnum,
    existingInsurance: zod_1.z.array(zod_1.z.string()).default([]),
    country: zod_1.z.string().min(2),
    state: zod_1.z.string().min(2)
});
router.post('/', (req, res, next) => {
    try {
        const parsed = AssessSchema.parse(req.body);
        const results = (0, engine_1.evaluateRules)(parsed, naics_sample_json_1.default);
        res.json({ results });
    }
    catch (err) {
        next(err);
    }
});
exports.default = router;
