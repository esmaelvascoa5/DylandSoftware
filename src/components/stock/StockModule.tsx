"use client";

import React, { useState } from "react";

const TABS = [
  { id: "entrada", label: "Entrada em Stock" },
  { id: "transferencia", label: "Transferência" },
  { id: "baixas", label: "Baixas" },
  { id: "inventario", label: "Inventário" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function SearchIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-gray-600" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-[#2a6eb5]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M7 10l5 5 5-5z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-white stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function StockInput({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white px-4 text-sm text-gray-800 outline-none focus:border-[#4da4ff] focus:ring-1 focus:ring-[#4da4ff]/25 ${className}`}
      {...props}
    />
  );
}

function StockSelect({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <select className="h-[34px] w-full appearance-none rounded-full border border-[#b8cfe8] bg-white pl-4 pr-10 text-sm text-gray-800 outline-none">
        {children}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center">
        <ChevronDownIcon />
      </span>
    </div>
  );
}

function InputSearch({ className = "w-full sm:w-[180px]" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <StockInput className="pr-10" />
      <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center">
        <SearchIcon />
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
          "radial-gradient(circle at 25% 15%, rgba(255,255,255,0.4) 0%, transparent 40%), linear-gradient(180deg, #d4e9f8 0%, #c5dff3 100%)",
      }}
    >
      {children}
    </div>
  );
}

/* Componente de Tabela Modificado para remover as linhas vazias do fundo */
function StockTable({
  columns,
  minHeight = "280px",
  headerBar,
  data = [], // Pode receber dados reais futuramente
}: {
  columns: { label: string; flex?: number; align?: "left" | "right" }[];
  minHeight?: string;
  headerBar?: React.ReactNode;
  data?: any[];
}) {
  const gridCols = columns.map((c) => `${c.flex ?? 1}fr`).join(" ");

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-x-auto border border-[#7eb3e8] bg-white">
      {headerBar}
      {/* Cabeçalho da Tabela */}
      <div
        className="grid min-w-[640px] shrink-0 border-b border-[#7eb3e8] bg-white"
        style={{ gridTemplateColumns: gridCols }}
      >
        {columns.map((col, i) => (
          <div
            key={`${col.label}-${i}`}
            className={`border-r border-[#7eb3e8] px-3 py-2 text-[11px] font-bold uppercase text-gray-800 last:border-r-0 ${
              col.align === "right" ? "text-right" : "text-left"
            }`}
          >
            {col.label}
          </div>
        ))}
      </div>

      {/* Corpo da Tabela: Apenas exibe linhas se houver dados (linhas vazias removidas) */}
      <div className="min-w-[640px] flex-1 overflow-y-auto" style={{ minHeight }}>
        {data.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="grid border-b border-[#7eb3e8]/60 h-[34px]"
            style={{ gridTemplateColumns: gridCols }}
          >
            {columns.map((col, colIndex) => (
              <div
                key={colIndex}
                className={`border-r border-[#7eb3e8]/60 last:border-r-0 px-3 flex items-center text-sm text-gray-800 ${
                  col.align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                {row[col.label.toLowerCase()]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function FooterActions({ showTotal = true }: { showTotal?: boolean }) {
  return (
    <div className="flex flex-col gap-3 bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
      {showTotal && (
        <span className="text-[13px] font-bold uppercase text-white">Total:</span>
      )}
      {!showTotal && <div />}
      <div className="grid w-full grid-cols-1 gap-3 sm:w-auto sm:grid-cols-2 sm:justify-end sm:gap-4">
        <button
          type="button"
          className="flex items-center justify-center gap-2 min-w-[140px] bg-[#3cb371] px-8 py-2.5 text-[11px] font-bold uppercase text-white shadow-md transition hover:bg-[#34a366] rounded-full"
        >
          <CheckIcon />
          Concluir
        </button>
        <button
          type="button"
          className="min-w-[140px] bg-[#c0392b] px-8 py-2.5 text-[11px] font-bold uppercase text-white shadow-md transition hover:bg-[#a93226] rounded-full"
        >
          Cancelar
        </button>
      </div>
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
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-white">
          {title}
        </h2>
        {children && (
          <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Painéis ── */

function EntradaPanel() {
  const fields = [
    "Código de Barra",
    "Descrição",
    "Unidade",
    "Quantidade",
    "Custos",
    "Preço",
    "Preço de Venda",
    "Margem de Lucro",
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="w-full shrink-0 lg:w-[280px]">
          <div className="px-4 py-4 rounded-[8px]" style={{ background: "linear-gradient(90deg, #2a6eb5 0%, #4a9ee8 50%, #6eb5f0 100%)" }}>
            <div className="space-y-3">
              {fields.map((label) => (
                <div key={label} className="flex flex-col gap-1">
                  <label className="text-[11px] font-semibold text-white">
                    {label}
                  </label>
                  <StockInput />
                </div>
              ))}
              <button
                type="button"
                className="mt-2 w-full bg-gradient-to-b from-[#6eb5f0] to-[#4a9ee8] py-2.5 text-[12px] font-bold uppercase tracking-wide text-white shadow-md rounded-full"
              >
                Inserir Produto
              </button>
            </div>
          </div>
        </div>

        <div className="flex min-h-[400px] min-w-0 flex-1 flex-col">
          <StockTable
            columns={[
              { label: "Descrição", flex: 3 },
              { label: "Unidade", flex: 1 },
              { label: "Quantidade", flex: 1 },
              { label: "Custo", flex: 1 },
              { label: "Preço Venda", flex: 1, align: "right" },
            ]}
            minHeight="340px"
            headerBar={
              <div className="flex items-center justify-between rounded-t-[8px] bg-gradient-to-r from-[#1a508f] to-[#2d72b0] px-4 py-2">
                <span className="text-[11px] font-bold uppercase text-white">
                  Kicare Studio Comércio e Serviço (SU), LDA
                </span>
                <button
                  type="button"
                  className="flex h-6 w-6 items-center justify-center rounded bg-white/20 text-sm font-bold text-white"
                >
                  +
                </button>
              </div>
            }
          />
        </div>
      </div>
      <FooterActions />
    </div>
  );
}

function TransferenciaPanel() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="px-4 py-4 rounded-[8px]" style={{ background: "linear-gradient(90deg, #2a6eb5 0%, #4a9ee8 50%, #6eb5f0 100%)" }}>
            <div className="space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold text-white">Nome</label>
                <StockInput />
              </div>
              <div className="flex gap-2">
                <div className="min-w-0 flex-[0.6] flex flex-col gap-1">
                  <label className="text-[11px] font-semibold text-white">Família</label>
                  <StockSelect>
                    <option>Selecionar</option>
                  </StockSelect>
                </div>
                <div className="flex flex-1 items-end">
                  <InputSearch className="w-full" />
                </div>
              </div>
            </div>
          </div>
          <StockTable
            columns={[
              { label: "Descrição", flex: 3 },
              { label: "Quantidade", flex: 1, align: "right" },
            ]}
            minHeight="260px"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="px-4 py-4 rounded-[8px]" style={{ background: "linear-gradient(90deg, #2a6eb5 0%, #4a9ee8 50%, #6eb5f0 100%)" }}>
            <div className="space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold text-white">Armazém de destino</label>
                <StockSelect>
                  <option>Selecionar armazém</option>
                </StockSelect>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[11px] font-semibold text-white">Total transferência</label>
                <StockInput />
              </div>
            </div>
          </div>
          <StockTable
            columns={[
              { label: "Descrição", flex: 2 },
              { label: "Preço", flex: 1 },
              { label: "Quantidade", flex: 1, align: "right" },
            ]}
            minHeight="260px"
          />
        </div>
      </div>
      <FooterActions showTotal={false} />
    </div>
  );
}

function BaixasPanel() {
  return (
    <div className="flex flex-col">
      <ToolbarHeader title="Baixa de Produtos">
        <InputSearch className="w-[280px]" />
        <StockSelect className="w-[140px]">
          <option>Armazém</option>
        </StockSelect>
      </ToolbarHeader>
      <div className="grid gap-4 p-4 lg:grid-cols-2">
        <StockTable
          columns={[
            { label: "Descrição", flex: 3 },
            { label: "Quantidade", flex: 1, align: "right" },
          ]}
          minHeight="320px"
        />
        <StockTable
          columns={[
            { label: "Descrição", flex: 2 },
            { label: "Preço", flex: 1 },
            { label: "Quantidade", flex: 1, align: "right" },
          ]}
          minHeight="320px"
        />
      </div>
      <FooterActions showTotal={false} />
    </div>
  );
}

function InventarioPanel() {
  return (
    <div className="flex flex-col">
      <ToolbarHeader title="Inventário de Produtos">
        <InputSearch className="w-[280px]" />
        <StockSelect className="w-[140px]">
          <option>Categoria</option>
        </StockSelect>
        <StockSelect className="w-[140px]">
          <option>Armazém</option>
        </StockSelect>
      </ToolbarHeader>
      <div className="grid gap-4 p-4 lg:grid-cols-2">
        <StockTable
          columns={[
            { label: "Descrição", flex: 3 },
            { label: "Quantidade", flex: 1, align: "right" },
          ]}
          minHeight="320px"
        />
        <StockTable
          columns={[
            { label: "Descrição", flex: 3 },
            { label: "Quantidade", flex: 1, align: "right" },
          ]}
          minHeight="320px"
        />
      </div>
      <FooterActions showTotal={false} />
    </div>
  );
}

const PANELS: Record<TabId, React.FC> = {
  entrada: EntradaPanel,
  transferencia: TransferenciaPanel,
  baixas: BaixasPanel,
  inventario: InventarioPanel,
};

export default function StockModule() {
  const [activeTab, setActiveTab] = useState<TabId>("entrada"); // Inicializa em entrada de stock
  const ActivePanel = PANELS[activeTab];

  return (
    <div className="w-full">
      <div className="flex h-[40px] w-full overflow-hidden bg-[#5eb8f0] shadow-md">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-1 items-center justify-center whitespace-nowrap px-3 text-[12px] font-bold uppercase transition-all duration-200 ${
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
