import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { evaluateRules } from '../rules/engine.js';
import naicsSample from '../data/naics_sample.json';

const router = Router();

const GovContractEnum = z.enum(['federal', 'state', 'local']);
const BusinessStructureEnum = z.enum(['sole_proprietor', 'llc', 'corporation', 'partnership']);
const VehicleOwnershipEnum = z.enum(['business', 'personal', 'both']);

const AssessSchema = z.object({
  naics: z.string().min(1),
  industry: z.string().min(1),
  businessStructure: BusinessStructureEnum,
  licenses: z.array(z.string()).default([]),
  has1099: z.boolean(),
  hasGovContracts: z.array(GovContractEnum).default([]),
  clientJobSites: z.boolean(),
  annualRevenue: z.number().nonnegative(),
  typicalContractValue: z.number().nonnegative(),
  handlesPHI: z.boolean(),
  handlesAlcohol: z.boolean(),
  providesProfessionalAdvice: z.boolean(),
  usesVehicles: z.boolean(),
  vehicleOwnership: VehicleOwnershipEnum,
  existingInsurance: z.array(z.string()).default([]),
  country: z.string().min(2),
  state: z.string().min(2)
});

router.post('/', (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = AssessSchema.parse(req.body);
    const results = evaluateRules(parsed, naicsSample);
    res.json({ results });
  } catch (err) {
    next(err);
  }
});

export default router;

