import React, { useState } from 'react';

export type AssessmentPayload = {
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

export function AssessmentForm({ onSubmit }: { onSubmit: (payload: AssessmentPayload) => void }) {
  const [form, setForm] = useState<AssessmentPayload>({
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
  });

  const update = (key: keyof AssessmentPayload, value: any) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onSubmitInternal = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      annualRevenue: Number(form.annualRevenue),
      typicalContractValue: Number(form.typicalContractValue)
    });
  };

  return (
    <form onSubmit={onSubmitInternal} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <label>
          NAICS
          <input value={form.naics} onChange={(e) => update('naics', e.target.value)} />
        </label>
        <label>
          Industry
          <input value={form.industry} onChange={(e) => update('industry', e.target.value)} />
        </label>
        <label>
          Business Structure
          <select value={form.businessStructure} onChange={(e) => update('businessStructure', e.target.value as any)}>
            <option value="sole_proprietor">Sole Proprietor</option>
            <option value="llc">LLC</option>
            <option value="corporation">Corporation</option>
            <option value="partnership">Partnership</option>
          </select>
        </label>
        <label>
          Has 1099 Contractors
          <input type="checkbox" checked={form.has1099} onChange={(e) => update('has1099', e.target.checked)} />
        </label>
        <label>
          Government Contracts
          <select multiple value={form.hasGovContracts} onChange={(e) => update('hasGovContracts', Array.from(e.target.selectedOptions).map(o => o.value as any))}>
            <option value="federal">Federal</option>
            <option value="state">State</option>
            <option value="local">Local</option>
          </select>
        </label>
        <label>
          Works at Client Job Sites
          <input type="checkbox" checked={form.clientJobSites} onChange={(e) => update('clientJobSites', e.target.checked)} />
        </label>
        <label>
          Annual Revenue
          <input type="number" value={form.annualRevenue} onChange={(e) => update('annualRevenue', Number(e.target.value))} />
        </label>
        <label>
          Typical Contract Value
          <input type="number" value={form.typicalContractValue} onChange={(e) => update('typicalContractValue', Number(e.target.value))} />
        </label>
        <label>
          Handles PHI
          <input type="checkbox" checked={form.handlesPHI} onChange={(e) => update('handlesPHI', e.target.checked)} />
        </label>
        <label>
          Handles Alcohol
          <input type="checkbox" checked={form.handlesAlcohol} onChange={(e) => update('handlesAlcohol', e.target.checked)} />
        </label>
        <label>
          Provides Professional Advice
          <input type="checkbox" checked={form.providesProfessionalAdvice} onChange={(e) => update('providesProfessionalAdvice', e.target.checked)} />
        </label>
        <label>
          Uses Vehicles
          <input type="checkbox" checked={form.usesVehicles} onChange={(e) => update('usesVehicles', e.target.checked)} />
        </label>
        <label>
          Vehicle Ownership
          <select value={form.vehicleOwnership} onChange={(e) => update('vehicleOwnership', e.target.value as any)}>
            <option value="business">Business</option>
            <option value="personal">Personal</option>
            <option value="both">Both</option>
          </select>
        </label>
        <label>
          Country
          <input value={form.country} onChange={(e) => update('country', e.target.value)} />
        </label>
        <label>
          State
          <input value={form.state} onChange={(e) => update('state', e.target.value)} />
        </label>
      </div>
      <div style={{ marginTop: 12 }}>
        <button type="submit">Assess Coverage</button>
      </div>
    </form>
  );
}

