"use client";

import React, { useState } from "react";

const TABS = [
  { id: "turno", label: "Turno" },
  { id: "turno-geral", label: "Turno Geral" },
  { id: "confirmar", label: "Confirmar" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function SearchIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-gray-600" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-gray-600" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14z" />
    </svg>
  );
}

function TurnoInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white px-3 text-sm text-gray-800 outline-none focus:border-[#4da4ff] focus:ring-1 focus:ring-[#4da4ff]/25"
      {...props}
    />
  );
}

function InputSearch({ className = "w-full sm:w-[170px]" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <input
        type="text"
        placeholder="Pesquisar..."
        className="
          h-[34px]
          w-full
          rounded-full
          border
          border-[#b8cfe8]
          bg-white
          px-3
          pr-10
          text-xs
          text-gray-700
          outline-none
          focus:border-[#4da4ff]
          focus:ring-1
          focus:ring-[#4da4ff]/25
        "
      />

      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
        <SearchIcon />
      </span>
    </div>
  );
}

function InputDate({ className = "w-full sm:w-[170px]" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <input
        type="datetime-local"
        defaultValue="2026-03-25T03:50"
        className="
          h-[34px]
          w-full
          rounded-full
          border
          border-[#b8cfe8]
          bg-white
          px-3
          pr-10
          text-xs
          text-gray-700
          outline-none
          focus:border-[#4da4ff]
        "
      />
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center">
        <CalendarIcon />
      </span>
    </div>
  );
}

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="overflow-hidden border border-[#8eb8e0] border-t-0 shadow-sm"
      style={{
        background:
          "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.45) 0%, transparent 40%), linear-gradient(180deg, #d4e9f8 0%, #c5dff3 100%)",
      }}
    >
      {children}
    </div>
  );
}

function ToolbarHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-white">
          {title}
        </h2>
        {children && (
          <div className="flex w-full flex-wrap items-center justify-start gap-2 sm:ml-auto sm:justify-end">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

function DataTable({
  columns,
  minHeight = "320px",
}: {
  columns: { label: string; flex?: number; align?: "left" | "right" }[];
  minHeight?: string;
}) {
  const gridCols = columns.map((c) => `${c.flex ?? 1}fr`).join(" ");

  return (
    <div className="overflow-x-auto border border-[#7eb3e8] bg-white">
      <div
        className="grid min-w-[640px] border-b border-[#7eb3e8] bg-white"
        style={{ gridTemplateColumns: gridCols }}
      >
        {columns.map((col, i) => (
          <div
            key={`${col.label}-${i}`}
            className={`border-r border-[#7eb3e8] px-4 py-2 text-[11px] font-bold uppercase text-gray-800 last:border-r-0 ${
              col.align === "right" ? "text-right" : "text-left"
            }`}
          >
            {col.label}
          </div>
        ))}
      </div>
      <div className="min-w-[640px]" style={{ minHeight }} />
    </div>
  );
}

function HeaderIconButton({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
    >
      {children}
    </button>
  );
}

function WhiteActionButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="h-[32px] shrink-0 rounded-full border border-white/30 bg-white px-4 text-[12px] font-bold uppercase text-[#1a5fad] shadow-sm transition hover:bg-white/95"
    >
      {label}
    </button>
  );
}

/* ── Painéis ── */

function TurnoPanel() {
  return (
    <div className="flex flex-col">
      <ToolbarHeader title="Meu Turno">
        <HeaderIconButton label="Relatório">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8zm2 16H8v-2h8zm0-4H8v-2h8zm-3-5V3.5L18.5 9z" />
          </svg>
        </HeaderIconButton>
        <HeaderIconButton label="Numerário">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
          </svg>
        </HeaderIconButton>
        <HeaderIconButton label="Eliminar">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z" />
          </svg>
        </HeaderIconButton>
      </ToolbarHeader>

      <div className="grid gap-4 p-4 lg:grid-cols-[300px_1fr]">
        <div className="flex flex-col gap-4">
          <button
            type="button"
            className="w-full bg-gradient-to-b from-[#5aade8] to-[#2a6eb5] py-4 text-[15px] font-bold uppercase tracking-wide text-white shadow-lg transition hover:from-[#6eb5f0] rounded-full"
          >
            Abrir Turno
          </button>
          <div className="overflow-hidden border border-[#7eb3e8] bg-white">
            <div className="border-b border-[#7eb3e8] bg-white px-4 py-2">
              <span className="text-[11px] font-bold uppercase text-gray-800">
                Informações do Turno
              </span>
            </div>
            <div className="min-h-[280px] p-4" />
          </div>
        </div>

        <DataTable
          columns={[
            { label: "Descrição", flex: 2 },
            { label: "Finança", flex: 1 },
            { label: "Total", flex: 1 },
            { label: "Nome", flex: 1, align: "right" },
          ]}
          minHeight="380px"
        />
      </div>
    </div>
  );
}

function TurnoGeralPanel() {
  const stats = [
    { label: "Abertos", value: "0" },
    { label: "Fechados", value: "0" },
    { label: "Confirmados", value: "0" },
  ];

  return (
    <div className="flex flex-col">
      <ToolbarHeader title="Turno Geral">
        <InputSearch />
        <InputDate />
        <InputDate />
        <WhiteActionButton label="Resumo" />
        <WhiteActionButton label="Movimento" />
      </ToolbarHeader>

      <div className="grid grid-cols-1 gap-3 px-4 pt-4 sm:grid-cols-3 sm:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="px-4 py-4 text-center shadow-md rounded-full"
            style={{
              background: "linear-gradient(180deg, #5aade8 0%, #2a6eb5 100%)",
            }}
          >
            <p className="text-[12px] font-bold uppercase text-white/90">
              {s.label}
            </p>
            <p className="mt-1 text-3xl font-bold text-white">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="p-4">
        <div
          className="overflow-hidden border border-[#7eb3e8] bg-white"
          style={{ minHeight: "300px" }}
        />
      </div>
    </div>
  );
}

function ConfirmarPanel() {
  return (
    <div className="flex flex-col">
      <ToolbarHeader title="Confirmação de Turno">
        <WhiteActionButton label="Confirmar Turno" />
        <WhiteActionButton label="Reajustar Turno" />
        <WhiteActionButton label="Ver Histórico" />
      </ToolbarHeader>

      <div className="p-4">
        <DataTable
          columns={[
            { label: "Nome", flex: 2 },
            { label: "Estado", flex: 1 },
            { label: "Data Fecho", flex: 1, align: "right" },
          ]}
          minHeight="360px"
        />
      </div>
    </div>
  );
}

const PANELS: Record<TabId, React.FC> = {
  turno: TurnoPanel,
  "turno-geral": TurnoGeralPanel,
  confirmar: ConfirmarPanel,
};

export default function TurnoModule() {
  const [activeTab, setActiveTab] = useState<TabId>("turno");
  const ActivePanel = PANELS[activeTab];

  return (
    <div className="w-full">

      <div className="flex h-[40px] w-full overflow-x-auto overflow-y-hidden bg-[#5eb8f0] shadow-md">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex min-w-max flex-1 items-center justify-center whitespace-nowrap px-3 text-[12px] font-bold uppercase transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-[#1a4f94] text-white"
                : "bg-[#5eb8f0] text-white hover:bg-[#4da8ed]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <PanelShell>
        <ActivePanel />
      </PanelShell>
    </div>
  );
}
