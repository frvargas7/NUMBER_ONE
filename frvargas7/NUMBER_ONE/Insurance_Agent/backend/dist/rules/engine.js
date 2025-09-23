"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluateRules = evaluateRules;
const sample_rules_json_1 = __importDefault(require("./sample_rules.json"));
function checkCondition(input, condition) {
    const fieldPath = condition.field.split('.');
    let current = input;
    for (const segment of fieldPath) {
        if (current == null)
            return false;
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
            return Array.isArray(actual) && Array.isArray(expected) && expected.some((v) => actual.includes(v));
        default:
            return false;
    }
}
function evaluateRules(input, naicsMap) {
    const normalizedInput = { ...input };
    if (naicsMap && naicsMap[input.naics]) {
        normalizedInput.industry = naicsMap[input.naics].industry;
    }
    const recs = [];
    sample_rules_json_1.default.forEach((rule) => {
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
    const seen = new Set();
    return recs.filter((r) => {
        if (seen.has(r.coverageId))
            return false;
        seen.add(r.coverageId);
        return true;
    });
}
