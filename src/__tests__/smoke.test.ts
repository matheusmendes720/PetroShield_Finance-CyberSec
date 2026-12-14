import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { PETROSHIELD_MODEL } from '../data/petroshieldModel.generated';
import { safeFetchJson, sanitizeXrPrompt } from '../lib/dataService';

describe('Finance server.ts', () => {
  const serverPath = resolve(process.cwd(), 'server.ts');
  const src = readFileSync(serverPath, 'utf-8');

  it('reads PORT from process.env with 3002 default', () => {
    expect(src).toMatch(/process\.env\.PORT/);
    expect(src).toMatch(/Number\(process\.env\.PORT\)\s*\|\|\s*3002/);
  });

  it('uses the Prisma 7 driver adapter (not the legacy engine)', () => {
    expect(src).toMatch(
      /import\s+\{[^}]*PrismaBetterSqlite3[^}]*\}\s+from\s+['"]@prisma\/adapter-better-sqlite3['"]/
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

describe('PetroShield Verified Financial & Telemetry Model', () => {
  it('enforces exact 3-year TCO, NPV, ROI, and throughput invariants', () => {
    expect(PETROSHIELD_MODEL.costStructure.tco3YearsBRL).toBe(18_861_856);
    expect(PETROSHIELD_MODEL.scenarios.base.eal3YearsBRL).toBe(120_000_000);
    expect(PETROSHIELD_MODEL.scenarios.base.npv12PctBRL).toBe(80_549_654);
    expect(PETROSHIELD_MODEL.scenarios.base.roi3Years).toBe(6.36);
    expect(PETROSHIELD_MODEL.opportunityCost.exposureRoiY1).toBe(46.95);
    expect(PETROSHIELD_MODEL.telemetryUnitEconomics.combinedThroughput.monthlyTB).toBe(43.92);
    expect(PETROSHIELD_MODEL.monthlySeries36m.base.length).toBe(37);
  });
});

describe('L7 DLP Proxy Redaction & Netlify Static Fallback', () => {
  it('masks sensitive Petrobras assets, OT commands, CPF, and spoken passwords', () => {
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

  it('returns null without throwing when Netlify SPA fallback returns 200 text/html', async () => {
    const mockHtmlFetch = async () =>
      new Response('<!doctype html><html><body>Hub</body></html>', {
        status: 200,
        headers: { 'content-type': 'text/html; charset=UTF-8' },
      });

    const data = await safeFetchJson('/api/stats', undefined, mockHtmlFetch as typeof fetch);
    expect(data).toBeNull();
  });
});
