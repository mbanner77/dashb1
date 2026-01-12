"use client";

import { useMemo, useState } from "react";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { LineRevenueChart } from "@/components/dashboard/LineRevenueChart";
import { BarCategoryChart } from "@/components/dashboard/BarCategoryChart";
import { PieTrafficChart } from "@/components/dashboard/PieTrafficChart";

// lokal definierter Typ, um Build-Probleme mit Type-Imports zu vermeiden
type TimeRangeOption = "7d" | "30d" | "90d" | "custom";

interface DataPoint {
  date: string;
  revenue: number;
  sessions: number;
  conversions: number;
}

interface Metrics {
  totalRevenue: number;
  totalSessions: number;
  totalConversions: number;
  conversionRate: number;
  avgBasket: number;
}

// Beispiel-Daten für verschiedene Zeiträume
const timeSeriesData: Record<Exclude<TimeRangeOption, "custom">, DataPoint[]> = {
  "7d": [
    { date: "Mo", revenue: 1200, sessions: 320, conversions: 32 },
    { date: "Di", revenue: 1450, sessions: 340, conversions: 36 },
    { date: "Mi", revenue: 1600, sessions: 360, conversions: 40 },
    { date: "Do", revenue: 1700, sessions: 380, conversions: 43 },
    { date: "Fr", revenue: 2100, sessions: 420, conversions: 52 },
    { date: "Sa", revenue: 1900, sessions: 390, conversions: 45 },
    { date: "So", revenue: 1300, sessions: 310, conversions: 30 }
  ],
  "30d": Array.from({ length: 30 }, (_, i) => ({
    date: `Tag ${i + 1}`,
    revenue: 800 + Math.round(Math.random() * 1500),
    sessions: 250 + Math.round(Math.random() * 250),
    conversions: 20 + Math.round(Math.random() * 35)
  })),
  "90d": Array.from({ length: 13 }, (_, i) => ({
    date: `KW ${i + 1}`,
    revenue: 15000 + Math.round(Math.random() * 10000),
    sessions: 4000 + Math.round(Math.random() * 3500),
    conversions: 300 + Math.round(Math.random() * 250)
  }))
};

function getAggregatedMetrics(data: DataPoint[]): Metrics {
  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);
  const totalSessions = data.reduce((sum, d) => sum + d.sessions, 0);
  const totalConversions = data.reduce((sum, d) => sum + d.conversions, 0);
  const conversionRate = totalSessions
    ? (totalConversions / totalSessions) * 100
    : 0;
  const avgBasket = totalConversions
    ? totalRevenue / totalConversions
    : 0;

  return {
    totalRevenue,
    totalSessions,
    totalConversions,
    conversionRate,
    avgBasket
  };
}

export default function Page(): JSX.Element {
  const [timeRange, setTimeRange] = useState<TimeRangeOption>("7d");
  const [customStart, setCustomStart] = useState<string>("");
  const [customEnd, setCustomEnd] = useState<string>("");

  const effectiveRange: Exclude<TimeRangeOption, "custom"> =
    timeRange === "custom" ? "30d" : timeRange;

  const currentData = useMemo(
    () => timeSeriesData[effectiveRange],
    [effectiveRange]
  );

  const metrics = useMemo(
    () => getAggregatedMetrics(currentData),
    [currentData]
  );

  const categoryData = useMemo(
    () => [
      { category: "Abo", revenue: Math.round(metrics.totalRevenue * 0.35) },
      {
        category: "Einmalkauf",
        revenue: Math.round(metrics.totalRevenue * 0.45)
      },
      { category: "Upsell", revenue: Math.round(metrics.totalRevenue * 0.2) }
    ],
    [metrics.totalRevenue]
  );

  const trafficData = [
    { name: "Organic", value: 45 },
    { name: "Paid", value: 25 },
    { name: "Direct", value: 18 },
    { name: "Referral", value: 7 },
    { name: "Email", value: 5 }
  ];

  const formatCurrency = (value: number): string =>
    value.toLocaleString("de-DE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0
    });

  const formatNumber = (value: number): string =>
    value.toLocaleString("de-DE", { maximumFractionDigits: 0 });

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #1e293b 0, #020617 55%, #000000 100%)",
        padding: "24px 16px"
      }}
      className="min-h-screen bg-gradient-to-b from-slate-900 via-black to-black px-4 py-6 md:py-10"
    >
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }}
        className="max-w-6xl mx-auto flex flex-col gap-6"
      >
        {/* Header */}
        <header
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
          className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
        >
          <div>
            <h1
              style={{
                fontSize: "28px",
                fontWeight: 700,
                margin: 0,
                backgroundImage:
                  "linear-gradient(to right, #ffffff, #a1a1aa)",
                WebkitBackgroundClip: "text",
                color: "transparent"
              }}
              className="text-2xl md:text-3xl font-semibold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent"
            >
              Analytics Dashboard
            </h1>
            <p
              style={{
                marginTop: "4px",
                fontSize: "14px",
                color: "#a1a1aa"
              }}
              className="text-sm text-zinc-400 mt-1"
            >
              Übersicht über Umsatz, Sessions und Conversions im gewählten
              Zeitraum.
            </p>
          </div>

          <DateRangeSelector
            timeRange={timeRange}
            onChangeRange={setTimeRange}
            customStart={customStart}
            customEnd={customEnd}
            onChangeCustomStart={setCustomStart}
            onChangeCustomEnd={setCustomEnd}
          />
        </header>

        {/* KPI Cards */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
            gap: "16px"
          }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6"
        >
          <KpiCard
            label="Gesamtumsatz"
            value={formatCurrency(metrics.totalRevenue)}
            change="+12,4 %"
            trend="up"
          />
          <KpiCard
            label="Sessions"
            value={formatNumber(metrics.totalSessions)}
            change="+4,1 %"
            trend="up"
          />
          <KpiCard
            label="Conversion Rate"
            value={`${metrics.conversionRate.toFixed(1)} %`}
            change="+0,6 %-Punkte"
            trend="up"
          />
          <KpiCard
            label="Ø Warenkorbwert"
            value={formatCurrency(metrics.avgBasket)}
            change="-1,2 %"
            trend="down"
          />
        </section>

        {/* Charts */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "16px"
          }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6"
        >
          <div
            style={{ gridColumn: "span 1" }}
            className="lg:col-span-2"
          >
            <ChartCard
              title="Umsatzentwicklung"
              description="Täglicher bzw. wöchentlicher Umsatz im gewählten Zeitraum."
            >
              <LineRevenueChart data={currentData} />
            </ChartCard>
          </div>

          <ChartCard
            title="Umsatz nach Kategorie"
            description="Verteilung des Umsatzes auf verschiedene Produktsegmente."
          >
            <BarCategoryChart data={categoryData} />
          </ChartCard>

          <ChartCard
            title="Traffic nach Quelle"
            description="Verteilung der Sitzungen auf die wichtigsten Traffic-Kanäle."
          >
            <PieTrafficChart data={trafficData} />
          </ChartCard>
        </section>
      </div>
    </main>
  );
}