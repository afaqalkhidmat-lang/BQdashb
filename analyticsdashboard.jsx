import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, FunnelChart, Funnel, LabelList } from "recharts";
import { ChevronDown, TrendingUp, TrendingDown, MapPinned, Users, GraduationCap, BriefcaseBusiness, UserRoundCheck, Building2, Filter, ArrowRight, Activity, BookOpen, ClipboardCheck, Sparkles } from "lucide-react";

const COLORS = {
  primary: "#2D8E84",
  bg: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  text: "#0F172A",
  subtext: "#64748B",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  slate900: "#0F172A",
  slate700: "#334155",
  slate600: "#475569",
  slate500: "#64748B",
  slate400: "#94A3B8",
  slate300: "#CBD5E1",
  slate200: "#E2E8F0",
  slate100: "#F1F5F9",
};

const provinces = [
  { name: "Punjab", districts: 42, centers: 124, applicants: 45200, enrolled: 17840, score: 92 },
  { name: "Sindh", districts: 19, centers: 63, applicants: 21350, enrolled: 9015, score: 81 },
  { name: "KP", districts: 16, centers: 49, applicants: 16420, enrolled: 7030, score: 78 },
  { name: "Balochistan", districts: 9, centers: 24, applicants: 6480, enrolled: 2120, score: 63 },
  { name: "ICT", districts: 1, centers: 7, applicants: 2750, enrolled: 1110, score: 74 },
  { name: "AJK", districts: 5, centers: 11, applicants: 3210, enrolled: 1280, score: 70 },
  { name: "GB", districts: 4, centers: 8, applicants: 1880, enrolled: 760, score: 68 },
];

const applicantsTrend = [
  { month: "Jan", applicants: 8200, registered: 6200, enrolled: 3100 },
  { month: "Feb", applicants: 9100, registered: 7010, enrolled: 3400 },
  { month: "Mar", applicants: 10800, registered: 8200, enrolled: 3980 },
  { month: "Apr", applicants: 12400, registered: 9100, enrolled: 4470 },
  { month: "May", applicants: 13600, registered: 9980, enrolled: 5200 },
  { month: "Jun", applicants: 14850, registered: 11050, enrolled: 5850 },
  { month: "Jul", applicants: 15900, registered: 11800, enrolled: 6400 },
  { month: "Aug", applicants: 17120, registered: 12640, enrolled: 6940 },
];

const genderData = [
  { name: "Male", value: 58, color: COLORS.slate400 },
  { name: "Female", value: 39, color: COLORS.primary },
  { name: "Other", value: 3, color: COLORS.slate200 },
];

const testsPassFail = [
  { stage: "Appeared", value: 24550, fill: COLORS.slate400 },
  { stage: "Passed", value: 16980, fill: COLORS.primary },
  { stage: "Failed", value: 7570, fill: COLORS.slate200 },
];

const interviewFunnel = [
  { stage: "Registered", value: 38120, fill: COLORS.slate300 },
  { stage: "Test Passed", value: 16980, fill: COLORS.slate400 },
  { stage: "Interviewed", value: 12460, fill: COLORS.slate500 },
  { stage: "Enrolled", value: 8420, fill: COLORS.primary },
];

const earningsData = [
  { label: "0-25k", value: 26 },
  { label: "25k-50k", value: 34 },
  { label: "50k-100k", value: 23 },
  { label: "100k+", value: 17 },
];

const trainerEducation = [
  { name: "Intermediate", value: 18 },
  { name: "Bachelor", value: 41 },
  { name: "Master", value: 29 },
  { name: "Other", value: 12 },
];

const districtHeat = [
  [86, 74, 68, 45, 34],
  [91, 78, 72, 52, 38],
  [88, 81, 69, 49, 33],
  [93, 84, 73, 57, 41],
];

const kpis = [
  { title: "Active Districts", value: "96", delta: "+8.4%", up: true, icon: MapPinned, highlight: false },
  { title: "Applicants", value: "97.3K", delta: "+12.1%", up: true, icon: Users, highlight: false },
  { title: "Enrolled Students", value: "42.8K", delta: "+6.8%", up: true, icon: GraduationCap, highlight: true },
  { title: "Earners", value: "11.4K", delta: "+3.2%", up: true, icon: BriefcaseBusiness, highlight: false },
  { title: "Trainer Ratio", value: "1:31", delta: "-2.4%", up: false, icon: UserRoundCheck, highlight: false },
];

function MetricCard({ title, value, delta, up, icon: Icon, highlight = false }) {
  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium" style={{ color: COLORS.subtext }}>{title}</p>
            <div className="flex items-end gap-2">
              <h3 className="text-3xl font-semibold tracking-tight" style={{ color: COLORS.text }}>{value}</h3>
              <Badge
                variant="secondary"
                className="rounded-full border px-2 py-0.5 text-xs font-medium"
                style={{
                  color: up ? COLORS.success : COLORS.danger,
                  borderColor: highlight ? COLORS.primary : COLORS.border,
                  background: "#fff",
                }}
              >
                {up ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                {delta}
              </Badge>
            </div>
          </div>
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl border"
            style={{
              background: highlight ? "rgba(45,142,132,0.08)" : COLORS.slate100,
              borderColor: highlight ? "rgba(45,142,132,0.24)" : COLORS.border,
            }}
          >
            <Icon className="h-5 w-5" style={{ color: highlight ? COLORS.primary : COLORS.slate600 }} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold" style={{ color: COLORS.text }}>{title}</h2>
        <p className="text-sm" style={{ color: COLORS.subtext }}>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function FilterPill({ label, active = false }) {
  return (
    <button
      className="rounded-xl border px-3 py-2 text-sm font-medium transition-all"
      style={{
        background: active ? COLORS.primary : COLORS.card,
        color: active ? "white" : COLORS.text,
        borderColor: active ? COLORS.primary : COLORS.border,
      }}
    >
      {label}
    </button>
  );
}

function GeoHeatmap() {
  return (
    <div className="grid gap-2">
      {districtHeat.map((row, rowIndex) => (
        <div key={rowIndex} className="grid grid-cols-5 gap-2">
          {row.map((v, colIndex) => {
            const alpha = 0.12 + v / 120;
            return (
              <TooltipProvider key={`${rowIndex}-${colIndex}`}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className="h-12 rounded-xl border"
                      style={{
                        background: `rgba(45,142,132,${alpha})`,
                        borderColor: COLORS.border,
                      }}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">Coverage score: {v}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          })}
        </div>
      ))}
      <div className="mt-2 flex items-center justify-between text-xs" style={{ color: COLORS.subtext }}>
        <span>Lower coverage</span>
        <span>Higher coverage</span>
      </div>
    </div>
  );
}

function PakistanMapCard() {
  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardHeader className="pb-2">
        <CardTitle className="text-base" style={{ color: COLORS.text }}>Active Districts Coverage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-2xl border p-4" style={{ borderColor: COLORS.border, background: COLORS.bg }}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: COLORS.text }}>Pakistan Coverage View</p>
              <p className="text-xs" style={{ color: COLORS.subtext }}>Heat intensity indicates district activity and expansion readiness</p>
            </div>
            <Badge className="rounded-full border bg-white text-xs" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>Top performing province: Punjab</Badge>
          </div>
          <GeoHeatmap />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            ["Covered", "96 districts"],
            ["High activity", "31 districts"],
            ["Expansion potential", "18 districts"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border p-3" style={{ borderColor: COLORS.border }}>
              <p className="text-xs" style={{ color: COLORS.subtext }}>{k}</p>
              <p className="mt-1 text-sm font-semibold" style={{ color: COLORS.text }}>{v}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function NeutralBarChart({ data, dataKey, xKey = "name", highlightIndex = 0, height = 280, formatter }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barCategoryGap={18}>
        <CartesianGrid stroke={COLORS.slate200} vertical={false} />
        <XAxis dataKey={xKey} tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
        <ChartTooltip
          formatter={(value) => [formatter ? formatter(value) : value, dataKey]}
          contentStyle={{ borderRadius: 12, borderColor: COLORS.border, backgroundColor: "#fff" }}
        />
        <Bar dataKey={dataKey} radius={[10, 10, 0, 0]}>
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={index === highlightIndex ? COLORS.primary : COLORS.slate300} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function TrendLineCard() {
  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardHeader className="pb-0">
        <CardTitle className="text-base" style={{ color: COLORS.text }}>Applicant to Enrollment Trend</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={applicantsTrend}>
            <CartesianGrid stroke={COLORS.slate200} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
            <ChartTooltip contentStyle={{ borderRadius: 12, borderColor: COLORS.border, backgroundColor: "#fff" }} />
            <Line type="monotone" dataKey="applicants" stroke={COLORS.slate400} strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="registered" stroke={COLORS.slate600} strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="enrolled" stroke={COLORS.primary} strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function DonutCard({ title, data }) {
  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardHeader className="pb-0">
        <CardTitle className="text-base" style={{ color: COLORS.text }}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="grid grid-cols-[180px,1fr] items-center gap-4">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={52} outerRadius={74} paddingAngle={3}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip contentStyle={{ borderRadius: 12, borderColor: COLORS.border, backgroundColor: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-xl border px-3 py-2" style={{ borderColor: COLORS.border }}>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-sm" style={{ color: COLORS.text }}>{item.name}</span>
                </div>
                <span className="text-sm font-semibold" style={{ color: COLORS.text }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FunnelCard({ title, data }) {
  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardHeader className="pb-0">
        <CardTitle className="text-base" style={{ color: COLORS.text }}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ResponsiveContainer width="100%" height={300}>
          <FunnelChart>
            <ChartTooltip contentStyle={{ borderRadius: 12, borderColor: COLORS.border, backgroundColor: "#fff" }} />
            <Funnel dataKey="value" data={data} isAnimationActive>
              <LabelList position="right" fill={COLORS.slate700} stroke="none" dataKey="stage" />
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Funnel>
          </FunnelChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

function InsightList() {
  const items = [
    { label: "Top performing province", value: "Punjab", tone: "primary" },
    { label: "Best application growth", value: "+18.2% this session", tone: "success" },
    { label: "Highest pass rate risk", value: "Balochistan - needs intervention", tone: "warning" },
    { label: "Lowest trainer ratio", value: "1:44 in South Sindh", tone: "danger" },
  ];

  const toneColor = {
    primary: COLORS.primary,
    success: COLORS.success,
    warning: COLORS.warning,
    danger: COLORS.danger,
  };

  return (
    <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
      <CardHeader className="pb-0">
        <CardTitle className="flex items-center gap-2 text-base" style={{ color: COLORS.text }}>
          <Sparkles className="h-4 w-4" style={{ color: COLORS.primary }} /> Smart Highlights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-xl border p-3" style={{ borderColor: COLORS.border }}>
            <p className="text-xs" style={{ color: COLORS.subtext }}>{item.label}</p>
            <p className="mt-1 text-sm font-semibold" style={{ color: toneColor[item.tone] }}>{item.value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function DashboardScreen({ view }) {
  const title = useMemo(() => {
    if (view === "overview") return "National Overview";
    if (view === "admissions") return "Admissions & Conversion";
    if (view === "outcomes") return "Outcomes & Workforce Impact";
    return "Operations & Quality";
  }, [view]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <MetricCard key={kpi.title} {...kpi} />
        ))}
      </div>

      {view === "overview" && (
        <>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7"><PakistanMapCard /></div>
            <div className="col-span-5">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>Province Performance Comparison</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <NeutralBarChart data={provinces} dataKey="enrolled" formatter={(v) => `${v.toLocaleString()} students`} />
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7"><TrendLineCard /></div>
            <div className="col-span-5"><DonutCard title="Applicant Gender Distribution" data={genderData} /></div>
          </div>
        </>
      )}

      {view === "admissions" && (
        <>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7"><FunnelCard title="Registration to Enrollment Funnel" data={interviewFunnel} /></div>
            <div className="col-span-5"><DonutCard title="Test Outcome Distribution" data={[{ name: "Passed", value: 69, color: COLORS.primary }, { name: "Failed", value: 31, color: COLORS.slate300 }]} /></div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>Tests Pass / Fail by Province</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <NeutralBarChart data={provinces.map(p => ({ name: p.name, value: Math.round(p.score * 120) }))} dataKey="value" highlightIndex={0} formatter={(v) => `${v} passed`} />
                </CardContent>
              </Card>
            </div>
            <div className="col-span-4"><InsightList /></div>
          </div>
        </>
      )}

      {view === "outcomes" && (
        <>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>Graduate vs Earner Comparison</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={provinces}>
                      <CartesianGrid stroke={COLORS.slate200} vertical={false} />
                      <XAxis dataKey="name" tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: COLORS.slate500, fontSize: 12 }} axisLine={false} tickLine={false} />
                      <ChartTooltip contentStyle={{ borderRadius: 12, borderColor: COLORS.border, backgroundColor: "#fff" }} />
                      <Bar dataKey="enrolled" fill={COLORS.slate300} radius={[10,10,0,0]} />
                      <Bar dataKey="centers" fill={COLORS.primary} radius={[10,10,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
            <div className="col-span-5">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>Income Distribution of Earners</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <NeutralBarChart data={earningsData} dataKey="value" xKey="label" highlightIndex={1} formatter={(v) => `${v}%`} />
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8"><TrendLineCard /></div>
            <div className="col-span-4"><InsightList /></div>
          </div>
        </>
      )}

      {view === "operations" && (
        <>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>BQ Centers Capacity Distribution</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <NeutralBarChart data={provinces.map(p => ({ name: p.name, value: p.centers }))} dataKey="value" formatter={(v) => `${v} centers`} />
                </CardContent>
              </Card>
            </div>
            <div className="col-span-5">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>Trainer Education Profile</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <NeutralBarChart data={trainerEducation} dataKey="value" highlightIndex={1} formatter={(v) => `${v}%`} />
                </CardContent>
              </Card>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8">
              <Card className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
                <CardHeader className="pb-0">
                  <CardTitle className="text-base" style={{ color: COLORS.text }}>MEQA Compliance Snapshot</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  {[
                    ["Regional performance score", 92, COLORS.primary],
                    ["Center compliance", 86, COLORS.success],
                    ["Infrastructure compliance", 74, COLORS.warning],
                    ["Attendance verification", 69, COLORS.danger],
                  ].map(([label, value, color]) => (
                    <div key={label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span style={{ color: COLORS.text }}>{label}</span>
                        <span className="font-semibold" style={{ color }}>{value}%</span>
                      </div>
                      <Progress value={value} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
            <div className="col-span-4"><InsightList /></div>
          </div>
        </>
      )}
    </div>
  );
}

export default function BQAnalyticsDashboardUI() {
  const [screen, setScreen] = useState("overview");

  return (
    <div className="min-h-screen w-full" style={{ background: COLORS.bg }}>
      <div className="mx-auto max-w-[1600px] p-6">
        <div className="mb-6 rounded-[28px] border bg-white p-6 shadow-sm" style={{ borderColor: COLORS.border }}>
          <div className="flex items-start justify-between gap-6">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Badge className="rounded-full border bg-white" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>National Youth Skill Development Program</Badge>
                <Badge className="rounded-full border bg-white" style={{ borderColor: COLORS.border, color: COLORS.subtext }}>Pakistan</Badge>
              </div>
              <h1 className="text-3xl font-semibold tracking-tight" style={{ color: COLORS.text }}>Bano Qabil Dynamic Analytics Dashboard</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6" style={{ color: COLORS.subtext }}>
                Executive-grade monitoring across districts, centers, admissions, academic flow, workforce outcomes, and MEQA quality signals.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button className="rounded-xl px-4" style={{ background: COLORS.primary, color: "white" }}>
                Export Report <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="mr-2 flex items-center gap-2 rounded-xl border px-3 py-2" style={{ borderColor: COLORS.border }}>
              <Filter className="h-4 w-4" style={{ color: COLORS.slate500 }} />
              <span className="text-sm font-medium" style={{ color: COLORS.text }}>Global Filters</span>
            </div>
            <FilterPill label="Country" active />
            <FilterPill label="Province" />
            <FilterPill label="Region" />
            <FilterPill label="District" />
            <FilterPill label="Gender" />
            <FilterPill label="Course" />
            <FilterPill label="Session" />
          </div>
        </div>

        <div className="mb-6 grid grid-cols-[1fr,auto] items-center gap-4">
          <Tabs value={screen} onValueChange={setScreen}>
            <TabsList className="grid w-full max-w-3xl grid-cols-4 rounded-2xl p-1" style={{ background: COLORS.slate100 }}>
              <TabsTrigger value="overview" className="rounded-xl data-[state=active]:text-white" style={{ background: screen === "overview" ? COLORS.primary : "transparent" }}>Overview</TabsTrigger>
              <TabsTrigger value="admissions" className="rounded-xl data-[state=active]:text-white" style={{ background: screen === "admissions" ? COLORS.primary : "transparent" }}>Admissions</TabsTrigger>
              <TabsTrigger value="outcomes" className="rounded-xl data-[state=active]:text-white" style={{ background: screen === "outcomes" ? COLORS.primary : "transparent" }}>Outcomes</TabsTrigger>
              <TabsTrigger value="operations" className="rounded-xl data-[state=active]:text-white" style={{ background: screen === "operations" ? COLORS.primary : "transparent" }}>Operations</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            {[
              { value: "Pakistan", label: "Province" },
              { value: "All Courses", label: "Course" },
              { value: "2026 Session", label: "Session" },
            ].map((f) => (
              <div key={f.label} className="w-44">
                <Select defaultValue={f.value}>
                  <SelectTrigger className="rounded-xl border bg-white" style={{ borderColor: COLORS.border }}>
                    <SelectValue placeholder={f.label} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={f.value}>{f.value}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </div>

        <SectionHeader
          title={screen === "overview" ? "Overview screen" : screen === "admissions" ? "Admissions screen" : screen === "outcomes" ? "Outcomes screen" : "Operations screen"}
          subtitle={screen === "overview" ? "Active districts, reach, applicants, registrations, and national trend intelligence." : screen === "admissions" ? "Conversion funnel from application to interview and enrollment with test analytics." : screen === "outcomes" ? "Graduation, earnings, and impact distribution for donor and leadership reporting." : "Centers, trainer strength, capacity monitoring, and MEQA compliance."}
          action={<Badge className="rounded-full border bg-white" style={{ borderColor: COLORS.border, color: COLORS.subtext }}>{title}</Badge>}
        />

        <DashboardScreen view={screen} />

        <div className="mt-6 grid grid-cols-4 gap-4">
          {[
            { title: "KPI Card", icon: Activity, text: "Trend arrows, compact metadata, emphasis only on critical metric." },
            { title: "Filter Chips", icon: Filter, text: "Primary color reserved for active selection state only." },
            { title: "Insight Tooltips", icon: ClipboardCheck, text: "Every chart segment supports context-based drill-down insight." },
            { title: "Auto Layout", icon: BookOpen, text: "12-column desktop grid, consistent 8px spacing rhythm, developer-ready composition." },
          ].map((item) => (
            <Card key={item.title} className="rounded-2xl border shadow-sm" style={{ background: COLORS.card, borderColor: COLORS.border }}>
              <CardContent className="p-4">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border" style={{ borderColor: COLORS.border, background: COLORS.slate100 }}>
                  <item.icon className="h-5 w-5" style={{ color: COLORS.slate600 }} />
                </div>
                <h3 className="text-sm font-semibold" style={{ color: COLORS.text }}>{item.title}</h3>
                <p className="mt-1 text-xs leading-5" style={{ color: COLORS.subtext }}>{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
