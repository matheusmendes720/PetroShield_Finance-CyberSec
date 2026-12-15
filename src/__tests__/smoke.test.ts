import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PETROSHIELD_MODEL } from '../data/petroshieldModel.generated';
import { safeFetchJson, sanitizeXrPrompt } from '../lib/dataService';

describe('Finance server.ts contracts', () => {
  const serverPath = resolve(process.cwd(), 'server.ts');
  const src = readFileSync(serverPath, 'utf-8');

  it('reads PORT from process.env with 3002 default', () => {
    expect(src).toMatch(/process\.env\.PORT/);
    expect(src).toMatch(/Number\(process\.env\.PORT\)\s*\|\|\s*3002/);
  });

  it('uses the Prisma 7 libsql driver adapter (not the legacy engine)', () => {
    expect(src).toMatch(
      /import\s+\{[^}]*PrismaLibSql[^}]*\}\s+from\s+['"]@prisma\/adapter-libsql['"]/
    );
    expect(src).toMatch(/new PrismaClient\(\s*\{\s*adapter/);
  });

  it('exposes /api/health with CORS for the hub', () => {
    expect(src).toMatch(/app\.get\(['"]\/api\/health['"]/);
    expect(src).toMatch(/Access-Control-Allow-Origin/);
  });

  it('binds on 0.0.0.0 so the hub iframe can reach it', () => {
    expect(src).toMatch(/app\.listen\([^,]+,\s*['"]0\.0\.0\.0['"]/);
  });
});

describe('FIN-01..FIN-05 CTO 3-Tab Real Data Engine', () => {
  it('FIN-01 enforces 3 executive CTO tabs in App.tsx', () => {
    const appSrc = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf-8');
    expect(appSrc).toContain("1. Financeira & Perdas");
    expect(appSrc).toContain("2. Negócio, Cadeia & XR");
    expect(appSrc).toContain("3. Infra IT & Contabilidade");
  });

  it('FIN-02 & FIN-05 enforce exact 3-year TCO, NPV, ROI, and sensitivity invariants', () => {
    expect(PETROSHIELD_MODEL.costStructure.tco3YearsBRL).toBe(18_861_856);
    expect(PETROSHIELD_MODEL.scenarios.base.eal3YearsBRL).toBe(120_000_000);
    expect(PETROSHIELD_MODEL.scenarios.base.npv12PctBRL).toBe(80_549_654);
    expect(PETROSHIELD_MODEL.scenarios.base.roi3Years).toBe(6.36);
    expect(PETROSHIELD_MODEL.opportunityCost.exposureRoiY1).toBe(46.95);
    expect(PETROSHIELD_MODEL.sensitivity2D.breakevenAnnualEalBRL).toBe(6_287_285.33);
  });

  it('FIN-04 verifies exact itemized IT setup (R$ 2.5M) and monthly OPEX (R$ 420k/mo) ledgers', () => {
    const setupSum = PETROSHIELD_MODEL.costStructure.setupItems.reduce((acc, i) => acc + i.brl, 0);
    const opexSum = PETROSHIELD_MODEL.costStructure.recurringMonthlyItems.reduce(
      (acc, i) => acc + i.brlPerMonth,
      0
    );
    expect(setupSum).toBe(2_500_000);
    expect(opexSum).toBe(420_000);
    expect(PETROSHIELD_MODEL.telemetryUnitEconomics.combinedThroughput.monthlyTB).toBe(43.92);
  });

  it('FIN-03 masks sensitive Petrobras assets, OT commands, CPF, and spoken passwords in L7 DLP', () => {
    const res = sanitizeXrPrompt(
      'Verificar poço Tupi na Plataforma P-74 com Modbus porta 502 senha petro2026 CPF 123.456.789-00'
    );
    expect(res.leakPrevented).toBe(true);
    expect(res.redactionCount).toBeGreaterThanOrEqual(4);
    expect(res.sanitized).toContain('[ATIVO_RESTRITO]');
    expect(res.sanitized).toContain('[RESERVATORIO_CONFIDENCIAL]');
    expect(res.sanitized).toContain('[COMANDO_OT_BLOQUEADO]');
    expect(res.sanitized).toContain('[CREDENCIAL_BLOQUEADA]');
    expect(res.sanitized).toContain('[PII_CPF_REMOVIDO]');
  });

  it('FIN-05 returns null without throwing when Netlify SPA fallback returns 200 text/html', async () => {
    const mockHtmlFetch = async () =>
      new Response('<!doctype html><html><body>Hub</body></html>', {
        status: 200,
        headers: { 'content-type': 'text/html; charset=UTF-8' },
      });

    const data = await safeFetchJson('/api/stats', undefined, mockHtmlFetch as typeof fetch);
    expect(data).toBeNull();
  });
});
