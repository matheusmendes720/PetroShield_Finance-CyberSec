// Auto-generated from PetroShield-GranPrix_Nacional_2026/data/petroshield_verified_model.json
export type ScenarioKey = 'conservative' | 'base' | 'optimistic';
export type CurrencyCode = 'BRL' | 'USD';

export const PETROSHIELD_MODEL = {
  "meta": {
    "project": "PetroShield / AxeGuard Enterprise",
    "context": "TCC Presentation & Live Prototype (Zero-Mock Single Source of Truth)",
    "fxUsdToBrl": 5.0,
    "wacc": 0.12,
    "opexInflationAnnual": 0.08,
    "horizonYears": 3,
    "anchorScope": "1 Complexo Operacional Petrobras (Campos P-74 + Santos FPSO P-93 + REPLAN + REDUC + 180 XR)"
  },
  "opportunityCost": {
    "attackerExfilRateGBPerHour": 1.25,
    "mttdGlobalDays": 197,
    "mttdBrazilDays": 322,
    "mttdAxeguardSeconds": 12,
    "globalExposureWindowTB": 5.91,
    "brazilExposureWindowTB": 9.66,
    "axeguardExposureWindowMB": 4.17,
    "annualExposureBRL": 354000000,
    "annualExposureUSD": 70800000.0,
    "exposureRoiY1": 46.95
  },
  "costStructure": {
    "setupYear0BRL": 2500000,
    "setupYear0USD": 500000.0,
    "setupItems": [
      {
        "id": "discovery_threat_model_sbom",
        "label": "Descoberta, Threat Model, SBOM & CTI Feed",
        "brl": 250000,
        "usd": 50000.0
      },
      {
        "id": "l1_l4_cots_integration",
        "label": "Integração Camadas L1–L4 (MDM, OAuth+TPM, DLP L7, VNet Enclave)",
        "brl": 1100000,
        "usd": 220000.0
      },
      {
        "id": "agentic_soc_langgraph_kafka_ueba",
        "label": "SOC Agêntico Setup (LangGraph + Kafka/Event Hubs + UEBA + Runbooks)",
        "brl": 550000,
        "usd": 110000.0
      },
      {
        "id": "azure_openai_vnet_enclave",
        "label": "Enclave Azure OpenAI + VNet Privada (Provisionamento Ano 1)",
        "brl": 350000,
        "usd": 70000.0
      },
      {
        "id": "team_enablement_training",
        "label": "Enablement, Treinamento de Equipes & Simulado XR",
        "brl": 250000,
        "usd": 50000.0
      }
    ],
    "recurringMonthlyYear1BRL": 420000,
    "recurringMonthlyYear1USD": 84000.0,
    "recurringMonthlyItems": [
      {
        "id": "agentic_soc_cluster_ops",
        "label": "Operação SOC Agêntico (Cluster Dedicado + Telemetria 24/7)",
        "brlPerMonth": 200000,
        "usdPerMonth": 40000.0
      },
      {
        "id": "cti_threat_intel_retraining",
        "label": "Threat Intel (CTI), Feeds IOC & Retreino NLP/UEBA",
        "brlPerMonth": 80000,
        "usdPerMonth": 16000.0
      },
      {
        "id": "support_24x7_ciso_grade",
        "label": "Suporte 24/7 CISO-Grade & Revisões Trimestrais",
        "brlPerMonth": 70000,
        "usdPerMonth": 14000.0
      },
      {
        "id": "cots_licenses_mdm_idp_enclave",
        "label": "Licenças COTS (ArborXR/Hexnode, Entra ID, Azure OpenAI)",
        "brlPerMonth": 70000,
        "usdPerMonth": 14000.0
      }
    ],
    "year1RecurringBRL": 5040000,
    "year1TotalCashOutlayBRL": 7540000,
    "year1TotalCashOutlayUSD": 1508000.0,
    "year2RecurringBRL": 5443200,
    "year3RecurringBRL": 5878656,
    "recurring3YearsBRL": 16361856,
    "tco3YearsBRL": 18861856,
    "tco3YearsUSD": 3772371.2,
    "annualizedTcoBRL": 6287285.33,
    "legacyBenchmarks": [
      {
        "id": "palo_crowdstrike_splunk",
        "name": "Palo Alto + CrowdStrike + Splunk",
        "annualCostBRL": 30000000,
        "annualCostUSD": 6000000.0,
        "threeYearBRL": 90000000,
        "coverage": "Endpoint + SIEM tradicional",
        "gap": "Não cobre XR wearables nem DLP L7 contextual O&G",
        "deployDays": 270
      },
      {
        "id": "defender_p2_sentinel",
        "name": "Microsoft Defender P2 + Sentinel",
        "annualCostBRL": 15000000,
        "annualCostUSD": 3000000.0,
        "threeYearBRL": 45000000,
        "coverage": "Endpoint + SIEM + IdP",
        "gap": "Sem proxy semântico sísmico/SCADA nem binding TPM em XR",
        "deployDays": 180
      },
      {
        "id": "custom_internal",
        "name": "Projeto Customizado Interno",
        "annualCostBRL": 50000000,
        "annualCostUSD": 10000000.0,
        "threeYearBRL": 80000000,
        "coverage": "Teórica (a construir)",
        "gap": "18 meses de execução + alto risco de atraso e manutenção",
        "deployDays": 540
      },
      {
        "id": "axeguard_enterprise",
        "name": "PetroShield / AxeGuard Enterprise",
        "annualCostBRL": 7540000,
        "annualCostUSD": 1508000.0,
        "threeYearBRL": 18861856,
        "coverage": "4 Camadas COTS + Proxy DLP L7 + SOC Agêntico",
        "gap": "Zero lock-in · Deploy em 90 dias · Auditável LGPD/ANP",
        "deployDays": 90
      }
    ]
  },
  "telemetryUnitEconomics": {
    "xrFleetTotalUnits": 180,
    "xrFleet": [
      {
        "deviceType": "HoloLens 2",
        "units": 45,
        "gbPerUnitPerDay": 2.6,
        "dailyGB": 117.0,
        "monthlyTB": 3.51,
        "workload": "Gêmeos digitais 3D, plantas sísmicas, prompts multimodais + MDM"
      },
      {
        "deviceType": "RealWear HMT-1",
        "units": 75,
        "gbPerUnitPerDay": 1.5,
        "dailyGB": 112.5,
        "monthlyTB": 3.375,
        "workload": "Voz-para-LLM mãos livres em área classificada + telemetria"
      },
      {
        "deviceType": "Meta Quest 3",
        "units": 40,
        "gbPerUnitPerDay": 1.6,
        "dailyGB": 64.0,
        "monthlyTB": 1.92,
        "workload": "Treinamento imersivo offshore + Time-Travel XR replay forense"
      },
      {
        "deviceType": "Magic Leap 2",
        "units": 20,
        "gbPerUnitPerDay": 1.525,
        "dailyGB": 30.5,
        "monthlyTB": 0.915,
        "workload": "Overlay AR de instrumentação SCADA e válvulas críticas"
      }
    ],
    "xrSubtotal": {
      "dailyGB": 324.0,
      "monthlyTB": 9.72,
      "annualTB": 116.64,
      "sharePct": 22.1
    },
    "criticalSectors": [
      {
        "sectorId": "CAMPOS_P74",
        "name": "Bacia de Campos (P-74 / Sísmica & Subsea)",
        "dailyGB": 360.0,
        "monthlyTB": 10.8,
        "streams": "Sísmica 3D, telemetria OBN/DGPS, VPN fornecedores geofísicos"
      },
      {
        "sectorId": "SANTOS_FPSO_P93",
        "name": "Bacia de Santos (FPSO P-93 / Pré-Sal)",
        "dailyGB": 310.0,
        "monthlyTB": 9.3,
        "streams": "OPC-UA, automação de poços pré-sal, sessões XR manutenção"
      },
      {
        "sectorId": "REPLAN",
        "name": "REPLAN (Refinaria de Paulínia - SP)",
        "dailyGB": 260.0,
        "monthlyTB": 7.8,
        "streams": "Modbus TCP (502), PLCs Siemens S7-1500, logs DLP L7"
      },
      {
        "sectorId": "REDUC",
        "name": "REDUC (Refinaria Duque de Caxias - RJ)",
        "dailyGB": 210.0,
        "monthlyTB": 6.3,
        "streams": "DNP3, controle de dutos, identidade Entra ID + proxies terceiros"
      }
    ],
    "otSubtotal": {
      "dailyGB": 1140.0,
      "monthlyTB": 34.2,
      "annualTB": 410.4,
      "sharePct": 77.9
    },
    "combinedThroughput": {
      "dailyGB": 1464.0,
      "monthlyTB": 43.92,
      "annualTB": 527.04,
      "sustainedMBps": 17.35
    },
    "unitEconomics": {
      "axeguardCostPerTbBRL": 9562.84,
      "axeguardCostPerTbUSD": 1912.57,
      "legacySiemCostPerTbBRL": 56921.68,
      "legacySiemCostPerTbUSD": 11384.34,
      "costPerTbReductionPct": 83.2,
      "xrDirectMonthlyOpexPerDeviceBRL": 516.39,
      "xrDirectMonthlyOpexPerDeviceUSD": 103.28,
      "complexMonthlyOpexPerXrDeviceBRL": 2333.33,
      "complexMonthlyOpexPerXrDeviceUSD": 466.67
    }
  },
  "scenarios": {
    "conservative": {
      "label": "Conservador",
      "incidentCostBRL": 75000000,
      "annualFrequency": 0.2,
      "rationale": "C = US$ 15M (limite inferior Bacia de Campos); F = 1 incidente a cada 5 anos.",
      "incidentCostUSD": 15000000.0,
      "ealAnnualBRL": 15000000,
      "ealAnnualUSD": 3000000.0,
      "eal3YearsBRL": 45000000,
      "eal3YearsUSD": 9000000.0,
      "tco3YearsBRL": 18861856,
      "tco3YearsUSD": 3772371.2,
      "netBenefit3YearsBRL": 26138144,
      "netBenefit3YearsUSD": 5227628.8,
      "npv12PctBRL": 20503872,
      "npv12PctUSD": 4100774.4,
      "roi3Years": 2.39,
      "avoidedLossPerInfraOpex": 2.75,
      "paybackMonths": 6.03,
      "singleIncidentRoiY1": 9.95,
      "singleIncidentPaybackDays": 36.7
    },
    "base": {
      "label": "Base (Realista)",
      "incidentCostBRL": 100000000,
      "annualFrequency": 0.4,
      "rationale": "C = US$ 20M (ponto médio Bacia de Campos); F = 1 incidente a cada 2,5 anos (62% via terceiros).",
      "incidentCostUSD": 20000000.0,
      "ealAnnualBRL": 40000000,
      "ealAnnualUSD": 8000000.0,
      "eal3YearsBRL": 120000000,
      "eal3YearsUSD": 24000000.0,
      "tco3YearsBRL": 18861856,
      "tco3YearsUSD": 3772371.2,
      "netBenefit3YearsBRL": 101138144,
      "netBenefit3YearsUSD": 20227628.8,
      "npv12PctBRL": 80549654,
      "npv12PctUSD": 16109930.8,
      "roi3Years": 6.36,
      "avoidedLossPerInfraOpex": 7.33,
      "paybackMonths": 2.26,
      "singleIncidentRoiY1": 13.26,
      "singleIncidentPaybackDays": 27.5
    },
    "optimistic": {
      "label": "Otimista",
      "incidentCostBRL": 125000000,
      "annualFrequency": 0.8,
      "rationale": "C = US$ 25M (limite superior + impacto regulatório/parada); F = 1 a cada 15 meses.",
      "incidentCostUSD": 25000000.0,
      "ealAnnualBRL": 100000000,
      "ealAnnualUSD": 20000000.0,
      "eal3YearsBRL": 300000000,
      "eal3YearsUSD": 60000000.0,
      "tco3YearsBRL": 18861856,
      "tco3YearsUSD": 3772371.2,
      "netBenefit3YearsBRL": 281138144,
      "netBenefit3YearsUSD": 56227628.8,
      "npv12PctBRL": 224659530,
      "npv12PctUSD": 44931906.0,
      "roi3Years": 15.91,
      "avoidedLossPerInfraOpex": 18.34,
      "paybackMonths": 0.9,
      "singleIncidentRoiY1": 16.58,
      "singleIncidentPaybackDays": 22.0
    }
  },
  "sensitivity2D": {
    "frequencies": [
      0.1,
      0.2,
      0.4,
      0.6,
      0.8
    ],
    "incidentCostsBRL": [
      25000000,
      50000000,
      75000000,
      100000000,
      150000000
    ],
    "breakevenAnnualEalBRL": 6287285.33,
    "breakevenAnnualEalUSD": 1257457.07,
    "academicNote": "Correção acadêmica aplicada: o mínimo univariado F=0.1 (com C=100M) e C=25M (com F=0.4) geram ROI 1.59x; porém o cruzamento simultâneo extremo (F=0.1, C=25M) gera EAL R$ 2,5M/ano < break-even de R$ 6,29M/ano (ROI 0.40x).",
    "matrix": [
      [
        {
          "f": 0.1,
          "cBRL": 25000000,
          "cUSD": 5000000.0,
          "ealAnnualBRL": 2500000,
          "roi3Years": 0.4,
          "paybackMonths": 36.2,
          "profitable": false
        },
        {
          "f": 0.1,
          "cBRL": 50000000,
          "cUSD": 10000000.0,
          "ealAnnualBRL": 5000000,
          "roi3Years": 0.8,
          "paybackMonths": 18.1,
          "profitable": false
        },
        {
          "f": 0.1,
          "cBRL": 75000000,
          "cUSD": 15000000.0,
          "ealAnnualBRL": 7500000,
          "roi3Years": 1.19,
          "paybackMonths": 12.1,
          "profitable": true
        },
        {
          "f": 0.1,
          "cBRL": 100000000,
          "cUSD": 20000000.0,
          "ealAnnualBRL": 10000000,
          "roi3Years": 1.59,
          "paybackMonths": 9.0,
          "profitable": true
        },
        {
          "f": 0.1,
          "cBRL": 150000000,
          "cUSD": 30000000.0,
          "ealAnnualBRL": 15000000,
          "roi3Years": 2.39,
          "paybackMonths": 6.0,
          "profitable": true
        }
      ],
      [
        {
          "f": 0.2,
          "cBRL": 25000000,
          "cUSD": 5000000.0,
          "ealAnnualBRL": 5000000,
          "roi3Years": 0.8,
          "paybackMonths": 18.1,
          "profitable": false
        },
        {
          "f": 0.2,
          "cBRL": 50000000,
          "cUSD": 10000000.0,
          "ealAnnualBRL": 10000000,
          "roi3Years": 1.59,
          "paybackMonths": 9.0,
          "profitable": true
        },
        {
          "f": 0.2,
          "cBRL": 75000000,
          "cUSD": 15000000.0,
          "ealAnnualBRL": 15000000,
          "roi3Years": 2.39,
          "paybackMonths": 6.0,
          "profitable": true
        },
        {
          "f": 0.2,
          "cBRL": 100000000,
          "cUSD": 20000000.0,
          "ealAnnualBRL": 20000000,
          "roi3Years": 3.18,
          "paybackMonths": 4.5,
          "profitable": true
        },
        {
          "f": 0.2,
          "cBRL": 150000000,
          "cUSD": 30000000.0,
          "ealAnnualBRL": 30000000,
          "roi3Years": 4.77,
          "paybackMonths": 3.0,
          "profitable": true
        }
      ],
      [
        {
          "f": 0.4,
          "cBRL": 25000000,
          "cUSD": 5000000.0,
          "ealAnnualBRL": 10000000,
          "roi3Years": 1.59,
          "paybackMonths": 9.0,
          "profitable": true
        },
        {
          "f": 0.4,
          "cBRL": 50000000,
          "cUSD": 10000000.0,
          "ealAnnualBRL": 20000000,
          "roi3Years": 3.18,
          "paybackMonths": 4.5,
          "profitable": true
        },
        {
          "f": 0.4,
          "cBRL": 75000000,
          "cUSD": 15000000.0,
          "ealAnnualBRL": 30000000,
          "roi3Years": 4.77,
          "paybackMonths": 3.0,
          "profitable": true
        },
        {
          "f": 0.4,
          "cBRL": 100000000,
          "cUSD": 20000000.0,
          "ealAnnualBRL": 40000000,
          "roi3Years": 6.36,
          "paybackMonths": 2.3,
          "profitable": true
        },
        {
          "f": 0.4,
          "cBRL": 150000000,
          "cUSD": 30000000.0,
          "ealAnnualBRL": 60000000,
          "roi3Years": 9.54,
          "paybackMonths": 1.5,
          "profitable": true
        }
      ],
      [
        {
          "f": 0.6,
          "cBRL": 25000000,
          "cUSD": 5000000.0,
          "ealAnnualBRL": 15000000,
          "roi3Years": 2.39,
          "paybackMonths": 6.0,
          "profitable": true
        },
        {
          "f": 0.6,
          "cBRL": 50000000,
          "cUSD": 10000000.0,
          "ealAnnualBRL": 30000000,
          "roi3Years": 4.77,
          "paybackMonths": 3.0,
          "profitable": true
        },
        {
          "f": 0.6,
          "cBRL": 75000000,
          "cUSD": 15000000.0,
          "ealAnnualBRL": 45000000,
          "roi3Years": 7.16,
          "paybackMonths": 2.0,
          "profitable": true
        },
        {
          "f": 0.6,
          "cBRL": 100000000,
          "cUSD": 20000000.0,
          "ealAnnualBRL": 60000000,
          "roi3Years": 9.54,
          "paybackMonths": 1.5,
          "profitable": true
        },
        {
          "f": 0.6,
          "cBRL": 150000000,
          "cUSD": 30000000.0,
          "ealAnnualBRL": 90000000,
          "roi3Years": 14.31,
          "paybackMonths": 1.0,
          "profitable": true
        }
      ],
      [
        {
          "f": 0.8,
          "cBRL": 25000000,
          "cUSD": 5000000.0,
          "ealAnnualBRL": 20000000,
          "roi3Years": 3.18,
          "paybackMonths": 4.5,
          "profitable": true
        },
        {
          "f": 0.8,
          "cBRL": 50000000,
          "cUSD": 10000000.0,
          "ealAnnualBRL": 40000000,
          "roi3Years": 6.36,
          "paybackMonths": 2.3,
          "profitable": true
        },
        {
          "f": 0.8,
          "cBRL": 75000000,
          "cUSD": 15000000.0,
          "ealAnnualBRL": 60000000,
          "roi3Years": 9.54,
          "paybackMonths": 1.5,
          "profitable": true
        },
        {
          "f": 0.8,
          "cBRL": 100000000,
          "cUSD": 20000000.0,
          "ealAnnualBRL": 80000000,
          "roi3Years": 12.72,
          "paybackMonths": 1.1,
          "profitable": true
        },
        {
          "f": 0.8,
          "cBRL": 150000000,
          "cUSD": 30000000.0,
          "ealAnnualBRL": 120000000,
          "roi3Years": 19.09,
          "paybackMonths": 0.8,
          "profitable": true
        }
      ]
    ]
  },
  "monthlySeries36m": {
    "conservative": [
      {
        "month": 0,
        "label": "M00",
        "infraCostMonthlyBRL": 2500000,
        "tcoCumulativeBRL": 2500000,
        "legacySiemCumulativeBRL": 0,
        "avoidedLossCumulativeBRL": 0,
        "netValueBRL": -2500000,
        "telemetryTBMonthly": 29.43,
        "threatsNeutralizedMonthly": 0,
        "threatsNeutralizedCumulative": 0,
        "dlpRedactionsMonthly": 0
      },
      {
        "month": 1,
        "label": "M01",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 2920000,
        "legacySiemCumulativeBRL": 2500000,
        "avoidedLossCumulativeBRL": 1250000,
        "netValueBRL": -1670000,
        "telemetryTBMonthly": 31.84,
        "threatsNeutralizedMonthly": 29,
        "threatsNeutralizedCumulative": 29,
        "dlpRedactionsMonthly": 420
      },
      {
        "month": 2,
        "label": "M02",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3340000,
        "legacySiemCumulativeBRL": 5000000,
        "avoidedLossCumulativeBRL": 2500000,
        "netValueBRL": -840000,
        "telemetryTBMonthly": 34.26,
        "threatsNeutralizedMonthly": 32,
        "threatsNeutralizedCumulative": 61,
        "dlpRedactionsMonthly": 464
      },
      {
        "month": 3,
        "label": "M03",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3760000,
        "legacySiemCumulativeBRL": 7500000,
        "avoidedLossCumulativeBRL": 3750000,
        "netValueBRL": -10000,
        "telemetryTBMonthly": 36.67,
        "threatsNeutralizedMonthly": 34,
        "threatsNeutralizedCumulative": 95,
        "dlpRedactionsMonthly": 493
      },
      {
        "month": 4,
        "label": "M04",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4180000,
        "legacySiemCumulativeBRL": 10000000,
        "avoidedLossCumulativeBRL": 5000000,
        "netValueBRL": 820000,
        "telemetryTBMonthly": 39.09,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 131,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 5,
        "label": "M05",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4600000,
        "legacySiemCumulativeBRL": 12500000,
        "avoidedLossCumulativeBRL": 6250000,
        "netValueBRL": 1650000,
        "telemetryTBMonthly": 41.5,
        "threatsNeutralizedMonthly": 37,
        "threatsNeutralizedCumulative": 168,
        "dlpRedactionsMonthly": 536
      },
      {
        "month": 6,
        "label": "M06",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5020000,
        "legacySiemCumulativeBRL": 15000000,
        "avoidedLossCumulativeBRL": 7500000,
        "netValueBRL": 2480000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 206,
        "dlpRedactionsMonthly": 551
      },
      {
        "month": 7,
        "label": "M07",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5440000,
        "legacySiemCumulativeBRL": 17500000,
        "avoidedLossCumulativeBRL": 8750000,
        "netValueBRL": 3310000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 242,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 8,
        "label": "M08",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5860000,
        "legacySiemCumulativeBRL": 20000000,
        "avoidedLossCumulativeBRL": 10000000,
        "netValueBRL": 4140000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 277,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 9,
        "label": "M09",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6280000,
        "legacySiemCumulativeBRL": 22500000,
        "avoidedLossCumulativeBRL": 11250000,
        "netValueBRL": 4970000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 312,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 10,
        "label": "M10",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6700000,
        "legacySiemCumulativeBRL": 25000000,
        "avoidedLossCumulativeBRL": 12500000,
        "netValueBRL": 5800000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 347,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 11,
        "label": "M11",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7120000,
        "legacySiemCumulativeBRL": 27500000,
        "avoidedLossCumulativeBRL": 13750000,
        "netValueBRL": 6630000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 383,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 12,
        "label": "M12",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7540000,
        "legacySiemCumulativeBRL": 30000000,
        "avoidedLossCumulativeBRL": 15000000,
        "netValueBRL": 7460000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 421,
        "dlpRedactionsMonthly": 551
      },
      {
        "month": 13,
        "label": "M13",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 7993600,
        "legacySiemCumulativeBRL": 32500000,
        "avoidedLossCumulativeBRL": 16250000,
        "netValueBRL": 8256400,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 40,
        "threatsNeutralizedCumulative": 461,
        "dlpRedactionsMonthly": 580
      },
      {
        "month": 14,
        "label": "M14",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8447200,
        "legacySiemCumulativeBRL": 35000000,
        "avoidedLossCumulativeBRL": 17500000,
        "netValueBRL": 9052800,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 502,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 15,
        "label": "M15",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8900800,
        "legacySiemCumulativeBRL": 37500000,
        "avoidedLossCumulativeBRL": 18750000,
        "netValueBRL": 9849200,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 543,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 16,
        "label": "M16",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9354400,
        "legacySiemCumulativeBRL": 40000000,
        "avoidedLossCumulativeBRL": 20000000,
        "netValueBRL": 10645600,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 584,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 17,
        "label": "M17",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9808000,
        "legacySiemCumulativeBRL": 42500000,
        "avoidedLossCumulativeBRL": 21250000,
        "netValueBRL": 11442000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 40,
        "threatsNeutralizedCumulative": 624,
        "dlpRedactionsMonthly": 580
      },
      {
        "month": 18,
        "label": "M18",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10261600,
        "legacySiemCumulativeBRL": 45000000,
        "avoidedLossCumulativeBRL": 22500000,
        "netValueBRL": 12238400,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 662,
        "dlpRedactionsMonthly": 551
      },
      {
        "month": 19,
        "label": "M19",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10715200,
        "legacySiemCumulativeBRL": 47500000,
        "avoidedLossCumulativeBRL": 23750000,
        "netValueBRL": 13034800,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 698,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 20,
        "label": "M20",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11168800,
        "legacySiemCumulativeBRL": 50000000,
        "avoidedLossCumulativeBRL": 25000000,
        "netValueBRL": 13831200,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 733,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 21,
        "label": "M21",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11622400,
        "legacySiemCumulativeBRL": 52500000,
        "avoidedLossCumulativeBRL": 26250000,
        "netValueBRL": 14627600,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 768,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 22,
        "label": "M22",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12076000,
        "legacySiemCumulativeBRL": 55000000,
        "avoidedLossCumulativeBRL": 27500000,
        "netValueBRL": 15424000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 803,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 23,
        "label": "M23",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12529600,
        "legacySiemCumulativeBRL": 57500000,
        "avoidedLossCumulativeBRL": 28750000,
        "netValueBRL": 16220400,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 839,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 24,
        "label": "M24",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12983200,
        "legacySiemCumulativeBRL": 60000000,
        "avoidedLossCumulativeBRL": 30000000,
        "netValueBRL": 17016800,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 877,
        "dlpRedactionsMonthly": 551
      },
      {
        "month": 25,
        "label": "M25",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13473088,
        "legacySiemCumulativeBRL": 62500000,
        "avoidedLossCumulativeBRL": 31250000,
        "netValueBRL": 17776912,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 40,
        "threatsNeutralizedCumulative": 917,
        "dlpRedactionsMonthly": 580
      },
      {
        "month": 26,
        "label": "M26",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13962976,
        "legacySiemCumulativeBRL": 65000000,
        "avoidedLossCumulativeBRL": 32500000,
        "netValueBRL": 18537024,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 958,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 27,
        "label": "M27",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14452864,
        "legacySiemCumulativeBRL": 67500000,
        "avoidedLossCumulativeBRL": 33750000,
        "netValueBRL": 19297136,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 999,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 28,
        "label": "M28",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14942752,
        "legacySiemCumulativeBRL": 70000000,
        "avoidedLossCumulativeBRL": 35000000,
        "netValueBRL": 20057248,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 41,
        "threatsNeutralizedCumulative": 1040,
        "dlpRedactionsMonthly": 594
      },
      {
        "month": 29,
        "label": "M29",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15432640,
        "legacySiemCumulativeBRL": 72500000,
        "avoidedLossCumulativeBRL": 36250000,
        "netValueBRL": 20817360,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 40,
        "threatsNeutralizedCumulative": 1080,
        "dlpRedactionsMonthly": 580
      },
      {
        "month": 30,
        "label": "M30",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15922528,
        "legacySiemCumulativeBRL": 75000000,
        "avoidedLossCumulativeBRL": 37500000,
        "netValueBRL": 21577472,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 1118,
        "dlpRedactionsMonthly": 551
      },
      {
        "month": 31,
        "label": "M31",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16412416,
        "legacySiemCumulativeBRL": 77500000,
        "avoidedLossCumulativeBRL": 38750000,
        "netValueBRL": 22337584,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 1154,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 32,
        "label": "M32",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16902304,
        "legacySiemCumulativeBRL": 80000000,
        "avoidedLossCumulativeBRL": 40000000,
        "netValueBRL": 23097696,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 1189,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 33,
        "label": "M33",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17392192,
        "legacySiemCumulativeBRL": 82500000,
        "avoidedLossCumulativeBRL": 41250000,
        "netValueBRL": 23857808,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 1224,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 34,
        "label": "M34",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17882080,
        "legacySiemCumulativeBRL": 85000000,
        "avoidedLossCumulativeBRL": 42500000,
        "netValueBRL": 24617920,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 35,
        "threatsNeutralizedCumulative": 1259,
        "dlpRedactionsMonthly": 508
      },
      {
        "month": 35,
        "label": "M35",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18371968,
        "legacySiemCumulativeBRL": 87500000,
        "avoidedLossCumulativeBRL": 43750000,
        "netValueBRL": 25378032,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 36,
        "threatsNeutralizedCumulative": 1295,
        "dlpRedactionsMonthly": 522
      },
      {
        "month": 36,
        "label": "M36",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18861856,
        "legacySiemCumulativeBRL": 90000000,
        "avoidedLossCumulativeBRL": 45000000,
        "netValueBRL": 26138144,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 38,
        "threatsNeutralizedCumulative": 1333,
        "dlpRedactionsMonthly": 551
      }
    ],
    "base": [
      {
        "month": 0,
        "label": "M00",
        "infraCostMonthlyBRL": 2500000,
        "tcoCumulativeBRL": 2500000,
        "legacySiemCumulativeBRL": 0,
        "avoidedLossCumulativeBRL": 0,
        "netValueBRL": -2500000,
        "telemetryTBMonthly": 29.43,
        "threatsNeutralizedMonthly": 0,
        "threatsNeutralizedCumulative": 0,
        "dlpRedactionsMonthly": 0
      },
      {
        "month": 1,
        "label": "M01",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 2920000,
        "legacySiemCumulativeBRL": 2500000,
        "avoidedLossCumulativeBRL": 3333333,
        "netValueBRL": 413333,
        "telemetryTBMonthly": 31.84,
        "threatsNeutralizedMonthly": 39,
        "threatsNeutralizedCumulative": 39,
        "dlpRedactionsMonthly": 566
      },
      {
        "month": 2,
        "label": "M02",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3340000,
        "legacySiemCumulativeBRL": 5000000,
        "avoidedLossCumulativeBRL": 6666667,
        "netValueBRL": 3326667,
        "telemetryTBMonthly": 34.26,
        "threatsNeutralizedMonthly": 43,
        "threatsNeutralizedCumulative": 82,
        "dlpRedactionsMonthly": 624
      },
      {
        "month": 3,
        "label": "M03",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3760000,
        "legacySiemCumulativeBRL": 7500000,
        "avoidedLossCumulativeBRL": 10000000,
        "netValueBRL": 6240000,
        "telemetryTBMonthly": 36.67,
        "threatsNeutralizedMonthly": 47,
        "threatsNeutralizedCumulative": 129,
        "dlpRedactionsMonthly": 682
      },
      {
        "month": 4,
        "label": "M04",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4180000,
        "legacySiemCumulativeBRL": 10000000,
        "avoidedLossCumulativeBRL": 13333333,
        "netValueBRL": 9153333,
        "telemetryTBMonthly": 39.09,
        "threatsNeutralizedMonthly": 49,
        "threatsNeutralizedCumulative": 178,
        "dlpRedactionsMonthly": 710
      },
      {
        "month": 5,
        "label": "M05",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4600000,
        "legacySiemCumulativeBRL": 12500000,
        "avoidedLossCumulativeBRL": 16666667,
        "netValueBRL": 12066667,
        "telemetryTBMonthly": 41.5,
        "threatsNeutralizedMonthly": 51,
        "threatsNeutralizedCumulative": 229,
        "dlpRedactionsMonthly": 740
      },
      {
        "month": 6,
        "label": "M06",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5020000,
        "legacySiemCumulativeBRL": 15000000,
        "avoidedLossCumulativeBRL": 20000000,
        "netValueBRL": 14980000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 281,
        "dlpRedactionsMonthly": 754
      },
      {
        "month": 7,
        "label": "M07",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5440000,
        "legacySiemCumulativeBRL": 17500000,
        "avoidedLossCumulativeBRL": 23333333,
        "netValueBRL": 17893333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 331,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 8,
        "label": "M08",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5860000,
        "legacySiemCumulativeBRL": 20000000,
        "avoidedLossCumulativeBRL": 26666667,
        "netValueBRL": 20806667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 379,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 9,
        "label": "M09",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6280000,
        "legacySiemCumulativeBRL": 22500000,
        "avoidedLossCumulativeBRL": 30000000,
        "netValueBRL": 23720000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 427,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 10,
        "label": "M10",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6700000,
        "legacySiemCumulativeBRL": 25000000,
        "avoidedLossCumulativeBRL": 33333333,
        "netValueBRL": 26633333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 475,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 11,
        "label": "M11",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7120000,
        "legacySiemCumulativeBRL": 27500000,
        "avoidedLossCumulativeBRL": 36666667,
        "netValueBRL": 29546667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 525,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 12,
        "label": "M12",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7540000,
        "legacySiemCumulativeBRL": 30000000,
        "avoidedLossCumulativeBRL": 40000000,
        "netValueBRL": 32460000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 577,
        "dlpRedactionsMonthly": 754
      },
      {
        "month": 13,
        "label": "M13",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 7993600,
        "legacySiemCumulativeBRL": 32500000,
        "avoidedLossCumulativeBRL": 43333333,
        "netValueBRL": 35339733,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 54,
        "threatsNeutralizedCumulative": 631,
        "dlpRedactionsMonthly": 783
      },
      {
        "month": 14,
        "label": "M14",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8447200,
        "legacySiemCumulativeBRL": 35000000,
        "avoidedLossCumulativeBRL": 46666667,
        "netValueBRL": 38219467,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 687,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 15,
        "label": "M15",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8900800,
        "legacySiemCumulativeBRL": 37500000,
        "avoidedLossCumulativeBRL": 50000000,
        "netValueBRL": 41099200,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 743,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 16,
        "label": "M16",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9354400,
        "legacySiemCumulativeBRL": 40000000,
        "avoidedLossCumulativeBRL": 53333333,
        "netValueBRL": 43978933,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 799,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 17,
        "label": "M17",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9808000,
        "legacySiemCumulativeBRL": 42500000,
        "avoidedLossCumulativeBRL": 56666667,
        "netValueBRL": 46858667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 54,
        "threatsNeutralizedCumulative": 853,
        "dlpRedactionsMonthly": 783
      },
      {
        "month": 18,
        "label": "M18",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10261600,
        "legacySiemCumulativeBRL": 45000000,
        "avoidedLossCumulativeBRL": 60000000,
        "netValueBRL": 49738400,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 905,
        "dlpRedactionsMonthly": 754
      },
      {
        "month": 19,
        "label": "M19",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10715200,
        "legacySiemCumulativeBRL": 47500000,
        "avoidedLossCumulativeBRL": 63333333,
        "netValueBRL": 52618133,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 955,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 20,
        "label": "M20",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11168800,
        "legacySiemCumulativeBRL": 50000000,
        "avoidedLossCumulativeBRL": 66666667,
        "netValueBRL": 55497867,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1003,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 21,
        "label": "M21",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11622400,
        "legacySiemCumulativeBRL": 52500000,
        "avoidedLossCumulativeBRL": 70000000,
        "netValueBRL": 58377600,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1051,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 22,
        "label": "M22",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12076000,
        "legacySiemCumulativeBRL": 55000000,
        "avoidedLossCumulativeBRL": 73333333,
        "netValueBRL": 61257333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1099,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 23,
        "label": "M23",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12529600,
        "legacySiemCumulativeBRL": 57500000,
        "avoidedLossCumulativeBRL": 76666667,
        "netValueBRL": 64137067,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 1149,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 24,
        "label": "M24",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12983200,
        "legacySiemCumulativeBRL": 60000000,
        "avoidedLossCumulativeBRL": 80000000,
        "netValueBRL": 67016800,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 1201,
        "dlpRedactionsMonthly": 754
      },
      {
        "month": 25,
        "label": "M25",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13473088,
        "legacySiemCumulativeBRL": 62500000,
        "avoidedLossCumulativeBRL": 83333333,
        "netValueBRL": 69860245,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 54,
        "threatsNeutralizedCumulative": 1255,
        "dlpRedactionsMonthly": 783
      },
      {
        "month": 26,
        "label": "M26",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13962976,
        "legacySiemCumulativeBRL": 65000000,
        "avoidedLossCumulativeBRL": 86666667,
        "netValueBRL": 72703691,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 1311,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 27,
        "label": "M27",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14452864,
        "legacySiemCumulativeBRL": 67500000,
        "avoidedLossCumulativeBRL": 90000000,
        "netValueBRL": 75547136,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 1367,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 28,
        "label": "M28",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14942752,
        "legacySiemCumulativeBRL": 70000000,
        "avoidedLossCumulativeBRL": 93333333,
        "netValueBRL": 78390581,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 56,
        "threatsNeutralizedCumulative": 1423,
        "dlpRedactionsMonthly": 812
      },
      {
        "month": 29,
        "label": "M29",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15432640,
        "legacySiemCumulativeBRL": 72500000,
        "avoidedLossCumulativeBRL": 96666667,
        "netValueBRL": 81234027,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 54,
        "threatsNeutralizedCumulative": 1477,
        "dlpRedactionsMonthly": 783
      },
      {
        "month": 30,
        "label": "M30",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15922528,
        "legacySiemCumulativeBRL": 75000000,
        "avoidedLossCumulativeBRL": 100000000,
        "netValueBRL": 84077472,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 1529,
        "dlpRedactionsMonthly": 754
      },
      {
        "month": 31,
        "label": "M31",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16412416,
        "legacySiemCumulativeBRL": 77500000,
        "avoidedLossCumulativeBRL": 103333333,
        "netValueBRL": 86920917,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 1579,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 32,
        "label": "M32",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16902304,
        "legacySiemCumulativeBRL": 80000000,
        "avoidedLossCumulativeBRL": 106666667,
        "netValueBRL": 89764363,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1627,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 33,
        "label": "M33",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17392192,
        "legacySiemCumulativeBRL": 82500000,
        "avoidedLossCumulativeBRL": 110000000,
        "netValueBRL": 92607808,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1675,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 34,
        "label": "M34",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17882080,
        "legacySiemCumulativeBRL": 85000000,
        "avoidedLossCumulativeBRL": 113333333,
        "netValueBRL": 95451253,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 48,
        "threatsNeutralizedCumulative": 1723,
        "dlpRedactionsMonthly": 696
      },
      {
        "month": 35,
        "label": "M35",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18371968,
        "legacySiemCumulativeBRL": 87500000,
        "avoidedLossCumulativeBRL": 116666667,
        "netValueBRL": 98294699,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 50,
        "threatsNeutralizedCumulative": 1773,
        "dlpRedactionsMonthly": 725
      },
      {
        "month": 36,
        "label": "M36",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18861856,
        "legacySiemCumulativeBRL": 90000000,
        "avoidedLossCumulativeBRL": 120000000,
        "netValueBRL": 101138144,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 52,
        "threatsNeutralizedCumulative": 1825,
        "dlpRedactionsMonthly": 754
      }
    ],
    "optimistic": [
      {
        "month": 0,
        "label": "M00",
        "infraCostMonthlyBRL": 2500000,
        "tcoCumulativeBRL": 2500000,
        "legacySiemCumulativeBRL": 0,
        "avoidedLossCumulativeBRL": 0,
        "netValueBRL": -2500000,
        "telemetryTBMonthly": 29.43,
        "threatsNeutralizedMonthly": 0,
        "threatsNeutralizedCumulative": 0,
        "dlpRedactionsMonthly": 0
      },
      {
        "month": 1,
        "label": "M01",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 2920000,
        "legacySiemCumulativeBRL": 2500000,
        "avoidedLossCumulativeBRL": 8333333,
        "netValueBRL": 5413333,
        "telemetryTBMonthly": 31.84,
        "threatsNeutralizedMonthly": 51,
        "threatsNeutralizedCumulative": 51,
        "dlpRedactionsMonthly": 740
      },
      {
        "month": 2,
        "label": "M02",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3340000,
        "legacySiemCumulativeBRL": 5000000,
        "avoidedLossCumulativeBRL": 16666667,
        "netValueBRL": 13326667,
        "telemetryTBMonthly": 34.26,
        "threatsNeutralizedMonthly": 57,
        "threatsNeutralizedCumulative": 108,
        "dlpRedactionsMonthly": 826
      },
      {
        "month": 3,
        "label": "M03",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 3760000,
        "legacySiemCumulativeBRL": 7500000,
        "avoidedLossCumulativeBRL": 25000000,
        "netValueBRL": 21240000,
        "telemetryTBMonthly": 36.67,
        "threatsNeutralizedMonthly": 61,
        "threatsNeutralizedCumulative": 169,
        "dlpRedactionsMonthly": 884
      },
      {
        "month": 4,
        "label": "M04",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4180000,
        "legacySiemCumulativeBRL": 10000000,
        "avoidedLossCumulativeBRL": 33333333,
        "netValueBRL": 29153333,
        "telemetryTBMonthly": 39.09,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 234,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 5,
        "label": "M05",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 4600000,
        "legacySiemCumulativeBRL": 12500000,
        "avoidedLossCumulativeBRL": 41666667,
        "netValueBRL": 37066667,
        "telemetryTBMonthly": 41.5,
        "threatsNeutralizedMonthly": 67,
        "threatsNeutralizedCumulative": 301,
        "dlpRedactionsMonthly": 972
      },
      {
        "month": 6,
        "label": "M06",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5020000,
        "legacySiemCumulativeBRL": 15000000,
        "avoidedLossCumulativeBRL": 50000000,
        "netValueBRL": 44980000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 369,
        "dlpRedactionsMonthly": 986
      },
      {
        "month": 7,
        "label": "M07",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5440000,
        "legacySiemCumulativeBRL": 17500000,
        "avoidedLossCumulativeBRL": 58333333,
        "netValueBRL": 52893333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 434,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 8,
        "label": "M08",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 5860000,
        "legacySiemCumulativeBRL": 20000000,
        "avoidedLossCumulativeBRL": 66666667,
        "netValueBRL": 60806667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 497,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 9,
        "label": "M09",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6280000,
        "legacySiemCumulativeBRL": 22500000,
        "avoidedLossCumulativeBRL": 75000000,
        "netValueBRL": 68720000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 560,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 10,
        "label": "M10",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 6700000,
        "legacySiemCumulativeBRL": 25000000,
        "avoidedLossCumulativeBRL": 83333333,
        "netValueBRL": 76633333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 623,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 11,
        "label": "M11",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7120000,
        "legacySiemCumulativeBRL": 27500000,
        "avoidedLossCumulativeBRL": 91666667,
        "netValueBRL": 84546667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 688,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 12,
        "label": "M12",
        "infraCostMonthlyBRL": 420000,
        "tcoCumulativeBRL": 7540000,
        "legacySiemCumulativeBRL": 30000000,
        "avoidedLossCumulativeBRL": 100000000,
        "netValueBRL": 92460000,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 756,
        "dlpRedactionsMonthly": 986
      },
      {
        "month": 13,
        "label": "M13",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 7993600,
        "legacySiemCumulativeBRL": 32500000,
        "avoidedLossCumulativeBRL": 108333333,
        "netValueBRL": 100339733,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 71,
        "threatsNeutralizedCumulative": 827,
        "dlpRedactionsMonthly": 1030
      },
      {
        "month": 14,
        "label": "M14",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8447200,
        "legacySiemCumulativeBRL": 35000000,
        "avoidedLossCumulativeBRL": 116666667,
        "netValueBRL": 108219467,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 900,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 15,
        "label": "M15",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 8900800,
        "legacySiemCumulativeBRL": 37500000,
        "avoidedLossCumulativeBRL": 125000000,
        "netValueBRL": 116099200,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 973,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 16,
        "label": "M16",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9354400,
        "legacySiemCumulativeBRL": 40000000,
        "avoidedLossCumulativeBRL": 133333333,
        "netValueBRL": 123978933,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 1046,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 17,
        "label": "M17",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 9808000,
        "legacySiemCumulativeBRL": 42500000,
        "avoidedLossCumulativeBRL": 141666667,
        "netValueBRL": 131858667,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 71,
        "threatsNeutralizedCumulative": 1117,
        "dlpRedactionsMonthly": 1030
      },
      {
        "month": 18,
        "label": "M18",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10261600,
        "legacySiemCumulativeBRL": 45000000,
        "avoidedLossCumulativeBRL": 150000000,
        "netValueBRL": 139738400,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 1185,
        "dlpRedactionsMonthly": 986
      },
      {
        "month": 19,
        "label": "M19",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 10715200,
        "legacySiemCumulativeBRL": 47500000,
        "avoidedLossCumulativeBRL": 158333333,
        "netValueBRL": 147618133,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 1250,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 20,
        "label": "M20",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11168800,
        "legacySiemCumulativeBRL": 50000000,
        "avoidedLossCumulativeBRL": 166666667,
        "netValueBRL": 155497867,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 1313,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 21,
        "label": "M21",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 11622400,
        "legacySiemCumulativeBRL": 52500000,
        "avoidedLossCumulativeBRL": 175000000,
        "netValueBRL": 163377600,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 1376,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 22,
        "label": "M22",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12076000,
        "legacySiemCumulativeBRL": 55000000,
        "avoidedLossCumulativeBRL": 183333333,
        "netValueBRL": 171257333,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 1439,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 23,
        "label": "M23",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12529600,
        "legacySiemCumulativeBRL": 57500000,
        "avoidedLossCumulativeBRL": 191666667,
        "netValueBRL": 179137067,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 1504,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 24,
        "label": "M24",
        "infraCostMonthlyBRL": 453600,
        "tcoCumulativeBRL": 12983200,
        "legacySiemCumulativeBRL": 60000000,
        "avoidedLossCumulativeBRL": 200000000,
        "netValueBRL": 187016800,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 1572,
        "dlpRedactionsMonthly": 986
      },
      {
        "month": 25,
        "label": "M25",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13473088,
        "legacySiemCumulativeBRL": 62500000,
        "avoidedLossCumulativeBRL": 208333333,
        "netValueBRL": 194860245,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 71,
        "threatsNeutralizedCumulative": 1643,
        "dlpRedactionsMonthly": 1030
      },
      {
        "month": 26,
        "label": "M26",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 13962976,
        "legacySiemCumulativeBRL": 65000000,
        "avoidedLossCumulativeBRL": 216666667,
        "netValueBRL": 202703691,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 1716,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 27,
        "label": "M27",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14452864,
        "legacySiemCumulativeBRL": 67500000,
        "avoidedLossCumulativeBRL": 225000000,
        "netValueBRL": 210547136,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 1789,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 28,
        "label": "M28",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 14942752,
        "legacySiemCumulativeBRL": 70000000,
        "avoidedLossCumulativeBRL": 233333333,
        "netValueBRL": 218390581,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 73,
        "threatsNeutralizedCumulative": 1862,
        "dlpRedactionsMonthly": 1058
      },
      {
        "month": 29,
        "label": "M29",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15432640,
        "legacySiemCumulativeBRL": 72500000,
        "avoidedLossCumulativeBRL": 241666667,
        "netValueBRL": 226234027,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 71,
        "threatsNeutralizedCumulative": 1933,
        "dlpRedactionsMonthly": 1030
      },
      {
        "month": 30,
        "label": "M30",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 15922528,
        "legacySiemCumulativeBRL": 75000000,
        "avoidedLossCumulativeBRL": 250000000,
        "netValueBRL": 234077472,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 2001,
        "dlpRedactionsMonthly": 986
      },
      {
        "month": 31,
        "label": "M31",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16412416,
        "legacySiemCumulativeBRL": 77500000,
        "avoidedLossCumulativeBRL": 258333333,
        "netValueBRL": 241920917,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 2066,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 32,
        "label": "M32",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 16902304,
        "legacySiemCumulativeBRL": 80000000,
        "avoidedLossCumulativeBRL": 266666667,
        "netValueBRL": 249764363,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 2129,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 33,
        "label": "M33",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17392192,
        "legacySiemCumulativeBRL": 82500000,
        "avoidedLossCumulativeBRL": 275000000,
        "netValueBRL": 257607808,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 2192,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 34,
        "label": "M34",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 17882080,
        "legacySiemCumulativeBRL": 85000000,
        "avoidedLossCumulativeBRL": 283333333,
        "netValueBRL": 265451253,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 63,
        "threatsNeutralizedCumulative": 2255,
        "dlpRedactionsMonthly": 914
      },
      {
        "month": 35,
        "label": "M35",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18371968,
        "legacySiemCumulativeBRL": 87500000,
        "avoidedLossCumulativeBRL": 291666667,
        "netValueBRL": 273294699,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 65,
        "threatsNeutralizedCumulative": 2320,
        "dlpRedactionsMonthly": 942
      },
      {
        "month": 36,
        "label": "M36",
        "infraCostMonthlyBRL": 489888,
        "tcoCumulativeBRL": 18861856,
        "legacySiemCumulativeBRL": 90000000,
        "avoidedLossCumulativeBRL": 300000000,
        "netValueBRL": 281138144,
        "telemetryTBMonthly": 43.92,
        "threatsNeutralizedMonthly": 68,
        "threatsNeutralizedCumulative": 2388,
        "dlpRedactionsMonthly": 986
      }
    ]
  },
  "historicalBreaches": [
    {
      "id": "PETROBRAS_SAE_2025",
      "company": "Petrobras (via SA Exploration)",
      "year": 2025,
      "sector": "Oil & Gas Offshore (Bacia de Campos / Santos)",
      "actor": "Everest Ransomware Group",
      "entryVector": "Credenciais VPN compartilhadas em texto claro + API legacy sem 2FA + DoH",
      "infraLayerHit": "Identidade (VPN sem MFA) → Rede (Sem segmentação) → Dados (Sem DLP L7)",
      "dataVolumeExfiltrated": "90 GB Petrobras (sísmica 3D / OBN / DGPS) + 176 GB SA Exploration",
      "directCostUSDM": 20.0,
      "costRangeUSDM": "US$ 15M–25M",
      "directCostBRLM": 100.0,
      "stockImpact": "PETR4 -1,2% no dia (Nov 17, 2025); -0,9% vs Ibovespa; +8,5% em 30d",
      "recoveryTime": "90 dias até descoberta por terceiros (72h de exfiltração)",
      "howPrevented": "OAuth2 Device Flow + TPM 2.0 trava credencial compartilhada; Proxy DLP L7 bloqueia DoH e mascara sísmica; SOC Agêntico corta em 12s.",
      "sourceRef": "OSINT Petrobras / SA Exploration Breach Analysis (Nov 2025)",
      "dataType": "public_verified"
    },
    {
      "id": "COLONIAL_PIPELINE_2021",
      "company": "Colonial Pipeline",
      "year": 2021,
      "sector": "Energia / Dutos (EUA)",
      "actor": "DarkSide (RaaS)",
      "entryVector": "Conta VPN legada ativa sem MFA (senha vazada em dark web)",
      "infraLayerHit": "Identidade (VPN sem MFA) → IT Billing → Paralisia preventiva de OT",
      "dataVolumeExfiltrated": "100 GB (double extortion)",
      "directCostUSDM": 5.0,
      "costRangeUSDM": "US$ 4,4M–5M resgate + impacto macro de parada",
      "directCostBRLM": 25.0,
      "stockImpact": "Privada (desabastecimento de combustível em toda a Costa Leste dos EUA)",
      "recoveryTime": "6 dias de paralisação operacional",
      "howPrevented": "Tokens de curta duração presos a hardware (TPM) + revogação automática + microsegmentação IT/OT.",
      "sourceRef": "CISA / US Senate Testimony (2021)",
      "dataType": "public_verified"
    },
    {
      "id": "NORSK_HYDRO_2019",
      "company": "Norsk Hydro",
      "year": 2019,
      "sector": "Indústria Pesada / Alumínio (Noruega)",
      "actor": "LockerGoga Ransomware",
      "entryVector": "E-mail phishing direcionado + movimentação lateral no Active Directory",
      "infraLayerHit": "Endpoint → Rede Corporativa → Sistemas de Automação Industrial (170 sites)",
      "dataVolumeExfiltrated": "Criptografia massiva de estações e servidores",
      "directCostUSDM": 70.0,
      "costRangeUSDM": "US$ 70M+",
      "directCostBRLM": 350.0,
      "stockImpact": "-8% nas ações na Bolsa de Oslo no impacto inicial",
      "recoveryTime": "12 meses de recuperação plena (operação manual em plantas)",
      "howPrevented": "MDM Kiosk restringindo execução + UEBA detectando movimentação lateral + SOC Agêntico isolando sub-redes.",
      "sourceRef": "Norsk Hydro Annual Financial Report (2019)",
      "dataType": "public_verified"
    },
    {
      "id": "SOLARWINDS_2020",
      "company": "SolarWinds (Orion SUNBURST)",
      "year": 2020,
      "sector": "Supply Chain de Software (Global)",
      "actor": "APT29 / Cozy Bear (SVR Rússia)",
      "entryVector": "Injeção de backdoor em build pipeline de atualização legítima assinada",
      "infraLayerHit": "Supply Chain CI/CD → 18.000 clientes corporativos e governamentais",
      "dataVolumeExfiltrated": "Espionagem contínua multi-organizacional",
      "directCostUSDM": 100.0,
      "costRangeUSDM": "US$ 100M+ (remediação e litígios)",
      "directCostBRLM": 500.0,
      "stockImpact": "-25% a -40% no valor de mercado pós-divulgação",
      "recoveryTime": "Múltiplos anos / reestruturação de confiança",
      "howPrevented": "SBOM + verificação Sigstore/cosign + inspeção de canal de egresso (beaconing C2 bloqueado na Camada 3/SOC).",
      "sourceRef": "SEC Filings & CISA Emergency Directive 21-01",
      "dataType": "public_verified"
    },
    {
      "id": "NOTPETYA_MAERSK_2017",
      "company": "NotPetya (Maersk / Merck / Global)",
      "year": 2017,
      "sector": "Logística Marítima & Indústria Global",
      "actor": "Sandworm (GRU Rússia)",
      "entryVector": "Update comprometido do software fiscal ucraniano M.E.Doc",
      "infraLayerHit": "Supply Chain Software → Active Directory global → Controladores portuários",
      "dataVolumeExfiltrated": "Wiper destrutivo (49.000 endpoints Maersk)",
      "directCostUSDM": 300.0,
      "costRangeUSDM": "US$ 300M (Maersk) · US$ 10B+ global",
      "directCostBRLM": 1500.0,
      "stockImpact": "Interrupção global de 76 terminais portuários",
      "recoveryTime": "Semanas de reconstrução de 4.000 servidores",
      "howPrevented": "Zero Trust microsegmentado por unidade + bloqueio de sideload/execução não assinada em borda.",
      "sourceRef": "White House / Maersk Q3 2017 Earnings",
      "dataType": "public_verified"
    },
    {
      "id": "MOVEIT_SHELL_2023",
      "company": "MOVEit Transfer (Shell / BBC / 2.700+ Orgs)",
      "year": 2023,
      "sector": "Energia & Enterprise Global",
      "actor": "Cl0p Ransomware Group",
      "entryVector": "Zero-day SQL Injection (CVE-2023-34362) em transferência de arquivos",
      "infraLayerHit": "Aplicação L7 exposta na borda → Exfiltração massiva de arquivos",
      "dataVolumeExfiltrated": "Dados de 77M+ pessoas / >2.700 organizações",
      "directCostUSDM": 65.0,
      "costRangeUSDM": "US$ 65M+ estimativa média em grandes afetadas",
      "directCostBRLM": 325.0,
      "stockImpact": "Multas regulatórias e exposição contratual de terceiros",
      "recoveryTime": "Meses de contenção e notificação",
      "howPrevented": "Proxy L7 inspecionando payloads e volume anômalo + Enclave VNet isolado sem exposição direta à internet pública.",
      "sourceRef": "CISA Advisory AA23-158A / KonBriefing (2023–2024)",
      "dataType": "public_verified"
    },
    {
      "id": "EQUIFAX_2017",
      "company": "Equifax",
      "year": 2017,
      "sector": "Serviços Financeiros / Dados",
      "actor": "State-Sponsored / Exploit Apache Struts",
      "entryVector": "Vulnerabilidade Apache Struts conhecida (CVE-2017-5638) sem patch + alerta ignorado",
      "infraLayerHit": "Aplicação Web → Banco de dados não segmentado",
      "dataVolumeExfiltrated": "147 milhões de registros PII",
      "directCostUSDM": 1400.0,
      "costRangeUSDM": "US$ 1,4B (multas FTC + segurança + acordos)",
      "directCostBRLM": 7000.0,
      "stockImpact": "-35% na queda imediata",
      "recoveryTime": "2+ anos de remediação e auditoria",
      "howPrevented": "SOC Agêntico eliminando fadiga de alertas (MTTD 12s) + mascaramento DLP de PII em trânsito.",
      "sourceRef": "US GAO Report / FTC Settlement (2019)",
      "dataType": "public_verified"
    }
  ],
  "petrobrasVendors": [
    {
      "id": "SA_EXPLORATION",
      "name": "SA Exploration",
      "service": "Aquisição Sísmica Marítima 3D (Campos & Santos)",
      "contractValueBRL": 450000000,
      "contractDisplay": "R$ 450M",
      "riskScore": 95,
      "riskLevel": "CRITICAL",
      "accessLevel": "VPN_PORTAL_SISMICA",
      "isSuspended": true,
      "incidentNote": "Breach Nov/2025 (Everest): 90 GB sísmica Petrobras exfiltrados via VPN sem MFA + DoH."
    },
    {
      "id": "OCEANICA_ENG",
      "name": "Oceânica Engenharia",
      "service": "Embarcações Subsea & Inspeção Offshore",
      "contractValueBRL": 4200000000,
      "contractDisplay": "R$ 4,2B",
      "riskScore": 89,
      "riskLevel": "CRITICAL",
      "accessLevel": "OT_SUBSEA_XR",
      "isSuspended": true,
      "incidentNote": "Vetor crítico de proxy reverso não autorizado contornando DLP tradicional em ambiente offshore."
    },
    {
      "id": "OCEANPACT",
      "name": "OceanPact",
      "service": "Frota OSV Offshore (80+ embarcações)",
      "contractValueBRL": 3200000000,
      "contractDisplay": "R$ 3,2B",
      "riskScore": 82,
      "riskLevel": "HIGH",
      "accessLevel": "VSAT_OAUTH_TELEMETRY",
      "isSuspended": false,
      "incidentNote": "Exposição de tokens OAuth em servidores VSAT desatualizados — equivalente marítimo do risco XR."
    },
    {
      "id": "SUBSEA_7",
      "name": "Subsea 7",
      "service": "Engenharia Subsea & Dutos Pré-Sal",
      "contractValueBRL": 2800000000,
      "contractDisplay": "R$ 2,8B",
      "riskScore": 64,
      "riskLevel": "HIGH",
      "accessLevel": "CAD_3D_VNET",
      "isSuspended": false,
      "incidentNote": "Alto volume de plantas CAD/3D; monitorado por Proxy DLP L7 e enclave privado."
    },
    {
      "id": "VALARIS",
      "name": "Valaris",
      "service": "Perfuração Offshore & Sondas",
      "contractValueBRL": 1900000000,
      "contractDisplay": "R$ 1,9B",
      "riskScore": 22,
      "riskLevel": "LOW",
      "accessLevel": "XR_MDM_TPM_VERIFIED",
      "isSuspended": false,
      "incidentNote": "Compliance ativo: OAuth2 Device Flow + TPM 2.0 + MDM Kiosk Mode."
    }
  ],
  "petrobrasAssets": [
    {
      "id": "P-74",
      "name": "Bacia de Campos · P-74",
      "region": "Litoral Norte RJ",
      "lat": -22.38,
      "lng": -40.32,
      "xrDevices": 52,
      "dailyGB": 360.0,
      "baselineHealth": 96.4
    },
    {
      "id": "FPSO_P93",
      "name": "Bacia de Santos · FPSO P-93",
      "region": "Pré-Sal SP/RJ",
      "lat": -25.45,
      "lng": -42.85,
      "xrDevices": 48,
      "dailyGB": 310.0,
      "baselineHealth": 98.2
    },
    {
      "id": "REPLAN",
      "name": "REPLAN · Paulínia",
      "region": "São Paulo",
      "lat": -22.73,
      "lng": -47.13,
      "xrDevices": 44,
      "dailyGB": 260.0,
      "baselineHealth": 99.1
    },
    {
      "id": "REDUC",
      "name": "REDUC · Duque de Caxias",
      "region": "Rio de Janeiro",
      "lat": -22.72,
      "lng": -43.28,
      "xrDevices": 36,
      "dailyGB": 210.0,
      "baselineHealth": 97.6
    }
  ],
  "citations": [
    {
      "metric": "MTTD Global (197 dias) & Brasil (322 dias) / Custo Médio Global (~US$ 4,88M–5M)",
      "source": "IBM Security · Cost of a Data Breach Report (2024 / 2025)",
      "classification": "public_verified"
    },
    {
      "metric": "62% de violações em Energia/O&G via terceiros / fornecedores",
      "source": "IBM X-Force Threat Intelligence Index (2024)",
      "classification": "public_verified"
    },
    {
      "metric": "Custo médio Energia US$ 7,1M · Manufatura/Industrial US$ 5,56M · Economia com IA US$ 2,22M",
      "source": "IBM Cost of a Data Breach Report (2024 / 2025) & Executive Summary",
      "classification": "public_verified"
    },
    {
      "metric": "Bacia de Campos / SA Exploration (Nov 2025): 90 GB Petrobras / 190 GB total, PETR4 -1,2% dia",
      "source": "Divulgação pública Everest Leak Site / Mercado B3 PETR4 (Nov 2025)",
      "classification": "public_verified"
    },
    {
      "metric": "Impacto estimado caso âncora (US$ 15M–25M / R$ 75M–125M) & Exposição anual R$ 354M",
      "source": "Modelo Econométrico FAIR / VaR PetroShield (propriedade intelectual + contencioso + parada)",
      "classification": "econometric_model"
    },
    {
      "metric": "Ameaças 2026: APT Iraniano em PLCs (MuddyWater/APT34), Storm-1175/Medusa, CrystalX RAT",
      "source": "CISA ICS Advisories & Threat Intelligence Brief (2026)",
      "classification": "public_verified"
    },
    {
      "metric": "Regulatório BR: ANP Res. 882/2022, LGPD Lei 13.709/2018, Lei 15.352/2026 (ANPD), Decretos 12.572–12.573/2025",
      "source": "Diário Oficial da União / ANP / ANPD",
      "classification": "public_verified"
    },
    {
      "metric": "MTTD AxeGuard 12s, Volume 43,92 TB/mês, TCO R$ 18,86M, ROI 6,4x, NPV R$ 80,55M, Payback 2,3 meses",
      "source": "Engenharia de Custos & Telemetria PetroShield (scripts/analytics/build_financial_model.py)",
      "classification": "econometric_model"
    }
  ],
  "dlpRules": [
    {
      "id": "ASSET_PLATFORM",
      "label": "Plataformas / FPSO",
      "pattern": "\\b(?:Plataforma|FPSO)\\s+P-\\d{2,3}\\b|\\bP-\\d{2,3}\\b",
      "replacement": "[ATIVO_RESTRITO]",
      "severity": "critical"
    },
    {
      "id": "RESERVOIR_BASIN",
      "label": "Poços, Blocos & Bacias",
      "pattern": "\\b(?:po[cç]o|campo|bloco)\\s+[A-Za-z0-9À-ÿ_-]+|\\bBacia\\s+de\\s+(?:Campos|Santos)\\b|\\bPr[eé]-[Ss]al\\b",
      "replacement": "[RESERVATORIO_CONFIDENCIAL]",
      "severity": "critical"
    },
    {
      "id": "OT_PROTOCOL_CMD",
      "label": "Comandos OT / SCADA / PLC",
      "pattern": "\\b(?:Modbus|DNP3|OPC-?UA|S7-?1500|porta\\s*502|setpoint|v[aá]lvula\\s+[A-Z0-9_-]+)\\b",
      "replacement": "[COMANDO_OT_BLOQUEADO]",
      "severity": "critical"
    },
    {
      "id": "SPOKEN_CREDENTIAL",
      "label": "Credenciais / Senhas Faladas",
      "pattern": "(?:senha|token|chave|secret|password)\\s*(?:[eé]|:|=)?\\s*[A-Za-z0-9!@#$%_-]{4,}",
      "replacement": "[CREDENCIAL_BLOQUEADA]",
      "severity": "critical"
    },
    {
      "id": "BRAZIL_CPF",
      "label": "CPF / PII",
      "pattern": "\\b\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}\\b",
      "replacement": "[PII_CPF_REMOVIDO]",
      "severity": "warn"
    }
  ]
} as const;

export type PetroShieldModel = typeof PETROSHIELD_MODEL;

export function formatMoney(brl: number, currency: CurrencyCode): string {
  const val = currency === 'USD' ? brl / PETROSHIELD_MODEL.meta.fxUsdToBrl : brl;
  const prefix = currency === 'USD' ? 'US$ ' : 'R$ ';
  return prefix + Math.round(val).toLocaleString('pt-BR');
}

export function formatCompactMoney(brl: number, currency: CurrencyCode): string {
  const val = currency === 'USD' ? brl / PETROSHIELD_MODEL.meta.fxUsdToBrl : brl;
  const prefix = currency === 'USD' ? 'US$ ' : 'R$ ';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 1_000_000_000) return `${sign}${prefix}${(abs / 1_000_000_000).toFixed(2).replace('.', ',')}B`;
  if (abs >= 1_000_000) return `${sign}${prefix}${(abs / 1_000_000).toFixed(2).replace('.', ',')}M`;
  if (abs >= 1_000) return `${sign}${prefix}${(abs / 1_000).toFixed(1).replace('.', ',')}k`;
  return `${sign}${prefix}${Math.round(abs).toLocaleString('pt-BR')}`;
}
