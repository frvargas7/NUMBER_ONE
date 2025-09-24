## Solopreneur Insurance Assistant

Full-stack prototype (TypeScript backend + React frontend) that assesses coverage recommendations for solopreneurs using a deterministic JSON rules engine.

### Run with Docker

Prereqs: Docker and docker-compose.

Commands:

```bash
docker-compose up --build
```

Then open the frontend: `http://localhost:5173`.

Backend health: `http://localhost:4000/health`.

### Backend

- Express + TypeScript
- Security: helmet, CORS allowlist, rate limiting, JSON body size limits
- Input validation via Zod
- Deterministic JSON rules engine in `backend/src/rules/engine.ts` with rules in `backend/src/rules/sample_rules.json`
- NAICS sample mapping in `backend/src/data/naics_sample.json`
- Unit tests with Jest: `npm test` (inside `backend`)

API:

POST `/api/assess`

Request JSON fields:

- naics (string), industry (string), businessStructure (enum), licenses (string[]), has1099 (boolean), hasGovContracts (array of federal/state/local), clientJobSites (boolean), annualRevenue (number), typicalContractValue (number), handlesPHI (boolean), handlesAlcohol (boolean), providesProfessionalAdvice (boolean), usesVehicles (boolean), vehicleOwnership (enum business/personal/both), existingInsurance (array), country/state (strings).

Response: `{ results: Array<{ coverageId, coverageName, category, reason, ruleId }> }`

### Frontend

- React + TypeScript + Vite
- `AssessmentForm` collects inputs and posts to backend, `Results` displays recommendations
- Configure backend base via `VITE_BACKEND_URL` (docker-compose sets it)

### Development scripts

- Backend: `npm run dev` (nodemon + ts-node), `npm run build`, `npm test`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

### Security Notes

- Helmet for sensible HTTP headers
- CORS restricted via `FRONTEND_ORIGIN`
- Rate limiting enabled (100 requests / 15 min)
- Input validation and type-safe parsing via Zod
- Body size limited to 100kb
- No AI used for decisions; rules are deterministic and explainable

### Compliance Notes (PII/HIPAA)

- Do not send or store PII/PHI unnecessarily.
- If handling PHI, ensure appropriate BAAs, encryption at rest/in transit, access logging, and retention policies.
- This prototype does not persist user data; any future storage must meet regulatory obligations (e.g., HIPAA, state privacy laws).

### Deployment Notes

- Use separate environment-specific configs for CORS origins and secrets.
- Run behind a reverse proxy (e.g., Nginx) with TLS.
- Set `NODE_ENV=production` in production environments.
- Consider WAF and observability (metrics/logging).

### Disclaimer

This tool provides generalized insurance coverage recommendations based on user-provided inputs and pre-defined rules. It is not legal, financial, or insurance advice. Coverage requirements vary by jurisdiction and contract; consult a licensed insurance professional to evaluate your specific needs.

