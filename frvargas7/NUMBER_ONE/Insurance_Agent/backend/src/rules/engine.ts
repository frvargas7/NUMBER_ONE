import rules from './sample_rules.json';

export type AssessmentInput = {
  naics: string;
  industry: string;
  businessStructure: 'sole_proprietor' | 'llc' | 'corporation' | 'partnership';
  licenses: string[];
  has1099: boolean;
  hasGovContracts: Array<'federal' | 'state' | 'local'>;
  clientJobSites: boolean;
  annualRevenue: number;
  typicalContractValue: number;
  handlesPHI: boolean;
  handlesAlcohol: boolean;
  providesProfessionalAdvice: boolean;
  usesVehicles: boolean;
  vehicleOwnership: 'business' | 'personal' | 'both';
  existingInsurance: string[];
  country: string;
  state: string;
};

export type CoverageRecommendation = {
  coverageId: string;
  coverageName: string;
  category: 'legal' | 'recommended';
  reason: string;
  ruleId: string;
};

type Rule = {
  id: string;
  name: string;
  coverageId: string;
  coverageName: string;
  category: 'legal' | 'recommended';
  when: Array<{ field: string; op: string; value?: any }>;
  reason: string;
};

type NaicsMap = Record<string, { title: string; industry: string }>;

function checkCondition(input: AssessmentInput, condition: { field: string; op: string; value?: any }): boolean {
  const fieldPath = condition.field.split('.');
  let current: any = input as any;
  for (const segment of fieldPath) {
    if (current == null) return false;
    current = current[segment];
  }
  const actual = current;
  const expected = condition.value;
  switch (condition.op) {
    case 'equals':
      return actual === expected;
    case 'notEquals':
      return actual !== expected;
    case 'in':
      return Array.isArray(expected) && expected.includes(actual);
    case 'notIn':
      return Array.isArray(expected) && !expected.includes(actual);
    case 'gt':
      return typeof actual === 'number' && typeof expected === 'number' && actual > expected;
    case 'gte':
      return typeof actual === 'number' && typeof expected === 'number' && actual >= expected;
    case 'lt':
      return typeof actual === 'number' && typeof expected === 'number' && actual < expected;
    case 'lte':
      return typeof actual === 'number' && typeof expected === 'number' && actual <= expected;
    case 'true':
      return actual === true;
    case 'false':
      return actual === false;
    case 'contains':
      return Array.isArray(actual) && expected != null && actual.includes(expected);
    case 'overlaps':
      return Array.isArray(actual) && Array.isArray(expected) && expected.some((v: any) => actual.includes(v));
    default:
      return false;
  }
}

export function evaluateRules(input: AssessmentInput, naicsMap?: NaicsMap): CoverageRecommendation[] {
  const normalizedInput = { ...input };
  if (naicsMap && naicsMap[input.naics]) {
    normalizedInput.industry = naicsMap[input.naics].industry;
  }

  const recs: CoverageRecommendation[] = [];
  (rules as Rule[]).forEach((rule) => {
    const allTrue = rule.when.every((cond) => checkCondition(normalizedInput, cond));
    if (allTrue) {
      recs.push({
        coverageId: rule.coverageId,
        coverageName: rule.coverageName,
        category: rule.category,
        reason: rule.reason,
        ruleId: rule.id
      });
    }
  });

  // De-duplicate by coverageId keeping first reason
  const seen = new Set<string>();
  return recs.filter((r) => {
    if (seen.has(r.coverageId)) return false;
    seen.add(r.coverageId);
    return true;
  });
}

