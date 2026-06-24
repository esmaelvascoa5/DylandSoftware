"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import {
  BoxCubeIcon,
  CalenderIcon,
  ChevronDownIcon,
  DocsIcon,
  ArrowUpIcon,
  GroupIcon,
  MoreDotIcon,
  UserCircleIcon,
  UserIcon,
} from "@/icons";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const metricCards = [
  {
    label: "Total vendas",
    value: "685057,62 KZ",
    icon: "lines",
    className: "from-[#7162ff] via-[#5c55e8] to-[#4d37cc]",
  },
  {
    label: "Total Custo",
    value: "85000,01 KZ",
    icon: "lines",
    className: "from-[#78ccff] via-[#55b7f6] to-[#4d95ed]",
  },
  {
    label: "Número vendas",
    value: "7",
    icon: "lines",
    className: "from-[#b845f6] via-[#9d30ee] to-[#7d23db]",
  },
  {
    label: "Total lucro",
    value: "0 KZ",
    extra: "-57,67%",
    icon: "profit",
    className: "from-[#f276dc] via-[#c758ea] to-[#7558e8]",
  },
];

const totals = [
  { label: "Funcionários", value: "5", icon: <GroupIcon />, tone: "blue" },
  { label: "Clientes", value: "14", icon: <UserIcon />, tone: "purple" },
  { label: "Produtos", value: "14", icon: <BoxCubeIcon />, tone: "red" },
  { label: "Promoções", value: "3", icon: <DocsIcon />, tone: "green" },
];

const purchases = [
  { code: "2651", amount: "470.00", meta: "11-12/Jan/22206    n. 4.200 KZ" },
  { code: "5849", amount: "470.7Kz", meta: "1-12/Dez/21025    p. 4.600 KZ" },
  { code: "3978", amount: "320.00", meta: "08-01/Jan/2026    n. 2.120 KZ" },
];

const summaryOptions: ApexOptions = {
  chart: {
    type: "area",
    toolbar: { show: false },
    fontFamily: "Outfit, sans-serif",
  },
  colors: ["#4da4ff", "#ff6b74"],
  dataLabels: { enabled: false },
  stroke: { curve: "smooth", width: 2 },
  fill: {
    type: "gradient",
    gradient: { opacityFrom: 0.3, opacityTo: 0.04 },
  },
  markers: {
    size: 5,
    strokeWidth: 2,
    strokeColors: "#fff",
  },
  grid: {
    borderColor: "#edf0f7",
    xaxis: { lines: { show: true } },
  },
  legend: { show: false },
  xaxis: {
    categories: [
      "01/jan/2026",
      "14/jan/2026",
      "17/jan/2026",
      "27/jan/2026",
      "20/jan/2026",
      "24/jan/2026",
    ],
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: { style: { colors: "#667085", fontSize: "12px" } },
  },
  yaxis: {
    min: 0,
    max: 500000,
    tickAmount: 5,
    labels: {
      formatter: (value) => `${Math.round(value)}`,
      style: { colors: "#667085", fontSize: "12px" },
    },
    title: { text: "Total/F$" },
  },
  tooltip: {
    y: { formatter: (value) => `${value.toLocaleString("pt-AO")} KZ` },
  },
};

const donutOptions: ApexOptions = {
  chart: { type: "donut", fontFamily: "Outfit, sans-serif" },
  labels: ["Produtos A", "Produtos B", "Produtos D", "Produtos E"],
  colors: ["#2099ef", "#ffc20d", "#778899", "#ff5149"],
  dataLabels: {
    enabled: true,
    formatter: (value, options) => String(options.w.config.series[options.seriesIndex]),
    style: { fontSize: "18px", fontWeight: 700 },
  },
  legend: {
    show: true,
    position: "bottom",
    horizontalAlign: "center",
    markers: { size: 7 },
  },
  plotOptions: {
    pie: {
      donut: {
        size: "38%",
        labels: {
          show: false,
          total: {
            show: false,
            label: "Vendas",
            formatter: () => "9",
          },
        },
      },
    },
  },
  stroke: { width: 3, colors: ["#fff"] },
};

const barOptions: ApexOptions = {
  chart: { type: "bar", toolbar: { show: false }, fontFamily: "Outfit, sans-serif" },
  colors: ["#2d91ec"],
  plotOptions: {
    bar: { borderRadius: 0, columnWidth: "48%" },
  },
  dataLabels: { enabled: false },
  grid: { borderColor: "#edf0f7" },
  xaxis: {
    categories: ["Jan", "Feb", "Mar", "Abr", "Mai", "Jun", "Dez"],
    axisTicks: { show: false },
    axisBorder: { show: false },
  },
  yaxis: {
    labels: {
      formatter: (value) => (value === 0 ? "0" : `${value / 1000}K`),
    },
    title: { text: "Total/F$" },
  },
  tooltip: { y: { formatter: (value) => `${value.toLocaleString("pt-AO")} KZ` } },
};

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-lg border border-[#d9deea] bg-white/82 shadow-[0_3px_10px_rgba(33,55,99,0.08)] backdrop-blur ${className}`}
    >
      {children}
    </section>
  );
}

function MetricCardIcon({ type }: { type: string }) {
  if (type === "profit") {
    return (
      <span className="flex items-center gap-2 text-white/80">
        <span className="relative h-5 w-5">
          <span className="absolute inset-y-0 left-0 w-4 rounded-full border-r-4 border-white" />
          <span className="absolute inset-y-0 left-1 w-4 rounded-full border-r-4 border-white/25" />
        </span>
        <ArrowUpIcon className="h-7 w-7 rotate-45 text-white/75" />
      </span>
    );
  }

  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white/55 bg-white/10">
      <span className="flex flex-col gap-0.5">
        <span className="h-0.5 w-2.5 rounded-full bg-white/75" />
        <span className="h-0.5 w-2.5 rounded-full bg-white/75" />
      </span>
    </span>
  );
}

export default function SalesDashboard() {
  return (
    <div className="min-h-[calc(100vh-112px)] bg-[#f4f5fd] text-[#344054]">
      <div className="mb-5 flex items-center">
        <button className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d5d9e4] bg-white px-3 text-sm font-medium text-[#344054] shadow-sm">
          <CalenderIcon className="h-5 w-5" />
          Últimos 30 dias
          <ChevronDownIcon className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {metricCards.map((card) => (
          <div
            key={card.label}
            className={`relative col-span-12 min-h-[92px] overflow-hidden rounded-lg bg-gradient-to-r px-4 py-4 text-white shadow-[0_8px_18px_rgba(72,64,177,0.18)] sm:col-span-6 xl:col-span-3 ${card.className}`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_84%_16%,rgba(255,255,255,0.18),transparent_28%),linear-gradient(155deg,transparent_39%,rgba(255,255,255,0.16)_58%,transparent_60%)]" />
            <div className="absolute -bottom-8 right-0 h-20 w-[70%] rounded-tl-full bg-white/10 blur-[1px]" />
            <div className="relative z-10 flex h-full items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-base font-medium text-white/90">{card.label}</p>
                <p className="mt-2 break-words text-[28px] font-bold leading-none tracking-normal">{card.value}</p>
              </div>
              <div className="flex shrink-0 items-start gap-3">
                {card.extra && <p className="pt-1 text-[28px] font-bold leading-none">{card.extra}</p>}
                <MetricCardIcon type={card.icon} />
              </div>
            </div>
          </div>
        ))}

        <Panel className="col-span-12 p-4 xl:col-span-8">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold">Resumo das Vendas</h2>
            <button className="inline-flex h-8 items-center gap-2 rounded-md border border-[#d5d9e4] bg-white px-3 text-sm">
              Últimos 30 dias
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          </div>
          <Chart
            options={summaryOptions}
            series={[
              { name: "Total Vendas", data: [440000, 170000, 205000, 110000, 172000, 205000] },
              { name: "Produtos C", data: [100000, 100000, 115000, 202000, 112000, 102000] },
            ]}
            type="area"
            height={255}
          />
          <div className="grid gap-3 border-t border-[#eef1f7] pt-3 md:grid-cols-[1.1fr_2fr]">
            <div className="rounded-lg bg-white px-4 py-3 shadow-[0_2px_12px_rgba(33,55,99,0.12)]">
              <p className="text-xs">Brigeasrata. senranu</p>
              <p className="text-lg font-semibold">Compra 5849</p>
              <p className="text-right text-2xl font-bold">470.000 <span className="text-xs">KZ</span></p>
            </div>
            <div className="grid grid-cols-2 items-center gap-3 text-xs sm:grid-cols-4">
              {["Total Vendas", "Formurieso A", "Produtos B", "Produtos C"].map((label, index) => (
                <div key={label} className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      index === 3 ? "bg-[#ff6b74]" : index === 2 ? "bg-[#7c4de9]" : "bg-[#39baf2]"
                    }`}
                  />
                  <span>
                    {label}
                    <br />
                    <strong className="font-medium">{index === 0 ? "" : index === 1 ? "470.000 KZ" : index === 2 ? "685057 KZ" : "470.667 KZ"}</strong>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel className="col-span-12 p-4 xl:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold">Categoria de Produtos Vendidos</h2>
            <MoreDotIcon className="text-gray-400" />
          </div>
          <div className="relative">
            <Chart options={donutOptions} series={[5, 1, 1, 1]} type="donut" height={335} />
            <div className="pointer-events-none absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center leading-none text-[#344054]">
              <span className="text-[28px] font-bold">9</span>
              <span className="mt-1 text-[14px] font-medium">Vendas</span>
            </div>
          </div>
        </Panel>

        <Panel className="col-span-12 p-4 md:col-span-6 xl:col-span-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold">Faturamento</h2>
            <button className="inline-flex h-8 items-center gap-2 rounded-md border border-[#d5d9e4] bg-white px-3 text-sm">
              Ano
              <ChevronDownIcon className="h-4 w-4" />
            </button>
          </div>
          <Chart options={barOptions} series={[{ name: "Faturamento", data: [0, 0, 0, 0, 0, 0, 485000] }]} type="bar" height={220} />
        </Panel>

        <Panel className="col-span-12 p-4 md:col-span-6 xl:col-span-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold">Total de Vendas</h2>
            <MoreDotIcon className="text-gray-400" />
          </div>
          <Chart options={barOptions} series={[{ name: "Vendas", data: [65000, 53000, 72000, 65000, 165000, 390000, 500000] }]} type="bar" height={220} />
        </Panel>

        <Panel className="col-span-12 p-4 xl:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Totalizador</h2>
            <MoreDotIcon className="text-gray-400" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {totals.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-3 rounded-md border p-3 shadow-md ${
                  item.tone === "blue"
                    ? "border-blue-400 bg-blue-400 text-white"
                    : item.tone === "purple"
                    ? "border-purple-400 bg-purple-400 text-white"
                    : item.tone === "red"
                    ? "border-red-400 bg-red-400 text-white"
                    : "border-emerald-400 bg-emerald-400 text-white"
                }`}
              >
                <span className="text-white/90 [&_svg]:h-8 [&_svg]:w-8">{item.icon}</span>
                <p className="font-semibold leading-tight">
                  {item.label}
                  <br />
                  <span className="text-xl font-bold">{item.value}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {purchases.map((purchase) => (
              <div key={purchase.code} className="flex items-center justify-between rounded-md border border-[#eef1f7] bg-white px-3 py-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-500">
                    <UserCircleIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-semibold">Compra <span className="font-normal">{purchase.code}</span></p>
                    <p className="text-xs text-gray-500">{purchase.meta}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{purchase.amount}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}