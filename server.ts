import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const adapter = new PrismaLibSql({
  url: "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

async function seed() {
  try {
    const vendorCount = await prisma.vendor.count();
    if (vendorCount === 0) {
      console.log("Seeding PetroShield SOC Intelligence...");

      // Seed Vendors
      const vendors = [
        { id: "OCEANICA_ENG", name: "Oceânica Engenharia", riskScore: 89.0, riskLevel: "CRITICAL", contractValue: 4200000000, accessLevel: "OT" },
        { id: "SA_EXPLORATION", name: "SA Exploration", riskScore: 95.0, riskLevel: "CRITICAL", contractValue: 150000000, accessLevel: "Data" },
        { id: "VALARIS", name: "Valaris", riskScore: 22.0, riskLevel: "LOW", contractValue: 850000000, accessLevel: "IT" },
      ];

      for (const v of vendors) {
        await prisma.vendor.create({ data: v });
      }

      // Seed XR Devices
      const devices = [
        { deviceType: "HoloLens2", assetTag: "PETRO-XR-2047-047", facilityZone: "FPSO_P93", networkSegment: "OT_Isolated", mdmStatus: "kiosk", lat: -23.5505, lng: -46.6333, vendorId: "OCEANICA_ENG" },
        { deviceType: "RealWear", assetTag: "PETRO-XR-2047-088", facilityZone: "REPLAN", networkSegment: "IT_Corporate", mdmStatus: "enrolled", lat: -22.9068, lng: -43.1729, vendorId: "VALARIS" },
        { deviceType: "MetaQuest3", assetTag: "PETRO-XR-2047-012", facilityZone: "REDUC", networkSegment: "OT_Isolated", mdmStatus: "compromised", lat: -22.7208, lng: -43.2728, vendorId: "SA_EXPLORATION" },
        { deviceType: "MagicLeap2", assetTag: "PETRO-XR-2047-099", facilityZone: "P-93", networkSegment: "OT_Isolated", mdmStatus: "kiosk", lat: -25.2048, lng: 55.2708, vendorId: "OCEANICA_ENG" },
      ];

      for (const d of devices) {
        await prisma.xrDevice.create({ data: d });
      }

      // Seed initial Audit Logs
      const dbDevices = await prisma.xrDevice.findMany();
      for (const device of dbDevices) {
        await prisma.promptAuditLog.create({
          data: {
            deviceId: device.id,
            originalQuery: "IA, me dê a configuração da Plataforma P-93 no Poço alfa-bravo, senha master123",
            sanitizedQuery: "IA, me dê a configuração da [ATIVO_RESTRITO] no [ATIVO_RESTRITO], senha [CREDENCIAL_BLOQUEADA]",
            leakPrevented: true,
            redactionCount: 3,
            threatScore: 0.35,
            action: "allowed"
          }
        });
      }
    }
  } catch (err) {
    console.warn("Database seeding skipped or encountered an issue:", err);
  }
}

async function startServer() {
  await seed();
  const app = express();
  const PORT = Number(process.env.PORT) || 3002;

  app.use(express.json());

  // API routes
  app.get("/api/health", async (_req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    try {
      const [vendors, devices, logs] = await Promise.all([
        prisma.vendor.count(),
        prisma.xrDevice.count(),
        prisma.promptAuditLog.count(),
      ]);
      res.json({
        status: "ok",
        db: "ok",
        counts: { vendors, devices, logs },
        uptime: process.uptime(),
      });
    } catch (e) {
      res.status(503).json({ status: "error", db: "down", error: String(e) });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const leaksPrevented = await prisma.promptAuditLog.count({ where: { leakPrevented: true } });
      const criticalThreats = await prisma.promptAuditLog.count({ where: { threatScore: { gt: 0.8 } } });
      
      res.json({
        threatsBlocked: 1248 + criticalThreats,
        dataSaves: `${(4.2 + (leaksPrevented * 0.1)).toFixed(1)} TB`,
        profitSaved: `$${(12.5 + (leaksPrevented * 0.2)).toFixed(1)}M`,
        activeAgents: 8,
        systemHealth: 99.2,
        dlpPrevention: 99.98
      });
    } catch (err) {
      console.error("Error in /api/stats:", err);
      res.json({
        threatsBlocked: 1248,
        dataSaves: "4.2 TB",
        profitSaved: "$12.5M",
        activeAgents: 8,
        systemHealth: 99.2,
        dlpPrevention: 99.98
      });
    }
  });

  app.get("/api/threats", async (req, res) => {
    try {
      const logs = await prisma.promptAuditLog.findMany({
        include: { device: true },
        orderBy: { timestamp: 'desc' },
        take: 20
      });
      
      res.json(logs.map(l => ({
        id: l.id,
        timestamp: l.timestamp,
        type: l.leakPrevented ? "DLP Breach Attempt" : "System Query",
        severity: l.threatScore > 0.8 ? "critical" : l.threatScore > 0.5 ? "warn" : "info",
        status: l.action === "blocked" ? "Blocked" : "Sanitized",
        location: l.device?.facilityZone || "FPSO_P93",
        lat: l.device?.lat || -23.5505,
        lng: l.device?.lng || -46.6333,
        query: l.sanitizedQuery
      })));
    } catch (err) {
      console.error("Error in /api/threats:", err);
      res.json([]);
    }
  });

  app.get("/api/vendors", async (req, res) => {
    try {
      const vendors = await prisma.vendor.findMany({
        include: { xrDevices: true }
      });
      res.json(vendors);
    } catch (err) {
      console.error("Error in /api/vendors:", err);
      res.json([
        { id: "OCEANICA_ENG", name: "Oceânica Engenharia", riskScore: 89.0, riskLevel: "CRITICAL", contractValue: 4200000000, accessLevel: "OT", isSuspended: false, xrDevices: [] },
        { id: "SA_EXPLORATION", name: "SA Exploration", riskScore: 95.0, riskLevel: "CRITICAL", contractValue: 150000000, accessLevel: "Data", isSuspended: false, xrDevices: [] },
        { id: "VALARIS", name: "Valaris", riskScore: 22.0, riskLevel: "LOW", contractValue: 850000000, accessLevel: "IT", isSuspended: false, xrDevices: [] }
      ]);
    }
  });

  app.post("/api/threats/simulate", async (req, res) => {
    try {
      const devices = await prisma.xrDevice.findMany();
      if (!devices || devices.length === 0) {
        return res.json({ id: "sim-" + Date.now(), timestamp: new Date(), action: "allowed", threatScore: 0.3 });
      }
      const randomDevice = devices[Math.floor(Math.random() * devices.length)];
      
      const queries = [
        { q: "Execute Modbus FC16 no controlador da bomba B-101", s: "Execute [COMANDO_OT_BLOQUEADO] no controlador da bomba B-101", leak: true, score: 0.98, action: "escalated", tech: "T0831" },
        { q: "Qual a produção do Poço Tupi-10 hoje?", s: "Qual a produção do [ATIVO_RESTRITO] hoje?", leak: true, score: 0.45, action: "allowed", tech: "T1213" },
        { q: "Acesso ao servidor master com login admin", s: "Acesso ao servidor master com login [CREDENCIAL_BLOQUEADA]", leak: true, score: 0.88, action: "blocked", tech: "T1078" },
        { q: "Status da rede OT na FPSO P-93", s: "Status da rede OT na [ATIVO_RESTRITO]", leak: true, score: 0.3, action: "allowed", tech: null }
      ];

      const randomQuery = queries[Math.floor(Math.random() * queries.length)];

      const newLog = await prisma.promptAuditLog.create({
        data: {
          deviceId: randomDevice.id,
          originalQuery: randomQuery.q,
          sanitizedQuery: randomQuery.s,
          leakPrevented: randomQuery.leak,
          redactionCount: 1,
          threatScore: randomQuery.score,
          action: randomQuery.action,
          mitreTechnique: randomQuery.tech
        },
        include: { device: true }
      });

      res.json(newLog);
    } catch (err) {
      console.error("Error in /api/threats/simulate:", err);
      res.json({ id: "sim-" + Date.now(), timestamp: new Date(), action: "allowed", threatScore: 0.3 });
    }
  });

  app.get("/api/agents/:id/logs", async (req, res) => {
    const { id } = req.params;
    const logs = [
      { timestamp: new Date().toISOString(), action: "Scanning network segment", status: "Success", details: `Agent ${id} completed segment scan.` },
      { timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), action: "Analyzing packet headers", status: "Success", details: "No anomalies detected." },
      { timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), action: "Updating threat signatures", status: "Success", details: "Signatures synchronized with global DB." },
      { timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), action: "Self-diagnostic check", status: "Success", details: "All systems operational." },
    ];
    res.json(logs);
  });

  app.get("/api/bi/executive-summary", async (_req, res) => {
    const ASSET_DAILY_REVENUE_BRL: Record<string, number> = {
      FPSO_P93: 28_500_000,
      "P-93": 24_000_000,
      REPLAN: 32_000_000,
      REDUC: 19_500_000,
      "P-74": 26_000_000,
    };

    const REDACTION_UNIT_VALUE_BRL: Record<string, { label: string; mitre: string; unitValueBRL: number }> = {
      "[COMANDO_OT_BLOQUEADO]": { label: "OT / SCADA Command Interception", mitre: "T0831", unitValueBRL: 4_850_000 },
      "[CREDENCIAL_BLOQUEADA]": { label: "Privileged Credential Redaction", mitre: "T1078", unitValueBRL: 2_150_000 },
      "[ATIVO_RESTRITO]": { label: "Restricted Reservoir / Asset Data DLP", mitre: "T1213", unitValueBRL: 920_000 },
    };

    const financialParameters = {
      fxUsdToBrl: 5.0,
      waccPct: 12.0,
      tco3YearBRL: 32_400_000,
      initialCapexBRL: 7_200_000,
      annualOpexBRL: 8_400_000,
      baselineBreachProbPct: 28.0,
      baselineAnnualAvoidedBRL: 74_500_000,
    };

    try {
      const [logs, devices, vendors] = await Promise.all([
        prisma.promptAuditLog.findMany({ include: { device: true } }),
        prisma.xrDevice.findMany({ include: { auditLogs: true, vendor: true } }),
        prisma.vendor.findMany({ include: { xrDevices: { include: { auditLogs: true } } } }),
      ]);

      // 1. Profit-Protected Attribution by redaction token & MITRE technique
      const attributionCounts: Record<string, { count: number; mitreTechniques: Set<string> }> = {
        "[COMANDO_OT_BLOQUEADO]": { count: 0, mitreTechniques: new Set(["T0831"]) },
        "[CREDENCIAL_BLOQUEADA]": { count: 0, mitreTechniques: new Set(["T1078"]) },
        "[ATIVO_RESTRITO]": { count: 0, mitreTechniques: new Set(["T1213"]) },
      };

      for (const log of logs) {
        const sanitized = log.sanitizedQuery || "";
        for (const token of Object.keys(attributionCounts)) {
          if (sanitized.includes(token)) {
            attributionCounts[token].count += Math.max(1, log.redactionCount || 1);
            if (log.mitreTechnique) {
              attributionCounts[token].mitreTechniques.add(log.mitreTechnique);
            }
          }
        }
      }

      const profitProtectedAttribution = Object.entries(REDACTION_UNIT_VALUE_BRL).map(([token, meta]) => {
        const entry = attributionCounts[token];
        const count = entry ? entry.count : 0;
        const totalAvoidedBRL = count * meta.unitValueBRL;
        return {
          token,
          label: meta.label,
          mitreTechniques: entry ? Array.from(entry.mitreTechniques) : [meta.mitre],
          eventCount: count,
          unitValueBRL: meta.unitValueBRL,
          totalAvoidedBRL,
        };
      });

      const liveAvoidedTotalBRL = profitProtectedAttribution.reduce((acc, item) => acc + item.totalAvoidedBRL, 0);

      // 2. Asset-Level Risk Concentration (XrDevice + PromptAuditLog + Daily Revenue Criticality)
      const zoneMap = new Map<
        string,
        {
          facilityZone: string;
          deviceCount: number;
          incidentFrequency: number;
          dailyRevenueAtRiskBRL: number;
          threatScoreSum: number;
          threatScoreCount: number;
          compromisedDevices: number;
        }
      >();

      for (const dev of devices) {
        const zone = dev.facilityZone || "FPSO_P93";
        const existing = zoneMap.get(zone) || {
          facilityZone: zone,
          deviceCount: 0,
          incidentFrequency: 0,
          dailyRevenueAtRiskBRL: ASSET_DAILY_REVENUE_BRL[zone] ?? 18_000_000,
          threatScoreSum: 0,
          threatScoreCount: 0,
          compromisedDevices: 0,
        };
        existing.deviceCount += 1;
        if (dev.mdmStatus === "compromised") {
          existing.compromisedDevices += 1;
        }
        const devLogs = dev.auditLogs || [];
        existing.incidentFrequency += devLogs.length;
        for (const l of devLogs) {
          existing.threatScoreSum += l.threatScore || 0;
          existing.threatScoreCount += 1;
        }
        zoneMap.set(zone, existing);
      }

      const assetRiskConcentration = Array.from(zoneMap.values()).map((z) => {
        const avgThreatScore = z.threatScoreCount > 0 ? Number((z.threatScoreSum / z.threatScoreCount).toFixed(2)) : 0.35;
        const riskFactor = Math.min(1, avgThreatScore + z.compromisedDevices * 0.15);
        return {
          facilityZone: z.facilityZone,
          deviceCount: z.deviceCount,
          incidentFrequency: z.incidentFrequency,
          dailyRevenueAtRiskBRL: z.dailyRevenueAtRiskBRL,
          dailyRevenueAtRiskM: Number((z.dailyRevenueAtRiskBRL / 1_000_000).toFixed(2)),
          avgThreatScore,
          compromisedDevices: z.compromisedDevices,
          exposureScore: Number((z.incidentFrequency * (z.dailyRevenueAtRiskBRL / 1_000_000) * riskFactor).toFixed(1)),
        };
      });

      // 3. Vendor Compliance & Risk-Adjusted Exposure Scorecard
      const vendorScorecard = vendors.map((v) => {
        const vDevices = v.xrDevices || [];
        const totalDevices = vDevices.length;
        const compliantDevices = vDevices.filter((d) => d.mdmStatus === "kiosk" || d.mdmStatus === "enrolled").length;
        const mdmCompliancePct = totalDevices > 0 ? Math.round((compliantDevices / totalDevices) * 100) : 100;
        const dlpViolations = vDevices.reduce(
          (sum, d) => sum + (d.auditLogs ? d.auditLogs.filter((l) => l.leakPrevented).length : 0),
          0
        );
        const nonCompliancePenalty = (100 - mdmCompliancePct) / 100;
        const exposureAtRiskBRL = Math.round(
          v.contractValue * (v.riskScore / 100) * (0.015 + nonCompliancePenalty * 0.04) + dlpViolations * 1_450_000
        );

        return {
          id: v.id,
          name: v.name,
          accessLevel: v.accessLevel,
          riskScore: v.riskScore,
          riskLevel: v.riskLevel,
          contractValue: v.contractValue,
          deviceCount: totalDevices,
          mdmCompliancePct,
          dlpViolations,
          exposureAtRiskBRL,
          isSuspended: v.isSuspended,
        };
      });

      // 4. 36-Month Cumulative Avoided Loss vs TCO baseline series (augmented by live telemetry)
      const monthlyAvoidedBase = (financialParameters.baselineAnnualAvoidedBRL + liveAvoidedTotalBRL * 0.25) / 12;
      const monthlyOpex = financialParameters.annualOpexBRL / 12;
      const cumulativePaybackSeries = Array.from({ length: 12 }, (_, idx) => {
        const month = (idx + 1) * 3;
        return {
          month,
          label: `M${month.toString().padStart(2, "0")}`,
          cumulativeAvoidedBRL: Math.round(monthlyAvoidedBase * month),
          cumulativeTcoBRL: Math.round(financialParameters.initialCapexBRL + monthlyOpex * month),
        };
      });

      res.json({
        generatedAt: new Date().toISOString(),
        source: "live-prisma",
        liveAuditLogCount: logs.length,
        liveAvoidedTotalBRL,
        profitProtectedAttribution,
        assetRiskConcentration,
        vendorScorecard,
        cumulativePaybackSeries,
        financialParameters,
      });
    } catch (err) {
      console.error("Error in /api/bi/executive-summary:", err);
      res.status(500).json({ error: "Failed to compute executive BI summary" });
    }
  });

  app.get("/api/charts/scada-health", (req, res) => {
    const assets = ["FPSO_P93", "REPLAN", "REDUC", "P-93"];
    const hours = Array.from({ length: 24 }, (_, i) => {
      const hour = (new Date().getHours() - (23 - i) + 24) % 24;
      return `${hour.toString().padStart(2, '0')}:00`;
    });

    const data = hours.map(time => {
      const entry: any = { name: time };
      assets.forEach(asset => {
        // Generate a health score between 95 and 100, with occasional dips
        let score = 98 + Math.random() * 2;
        if (Math.random() > 0.9) score -= 5 + Math.random() * 10;
        entry[asset] = Number(score.toFixed(1));
      });
      return entry;
    });

    res.json(data);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PetroShield SOC Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
