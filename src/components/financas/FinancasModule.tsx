"use client";

import React, { useState } from "react";

// ==========================================
// CONFIGURAÇÕES, TIPOS E CONSTANTES
// ==========================================
const TABS = [
  { id: "transferencias", label: "TRANSFERÊNCIAS DE VALORES" },
  { id: "saft", label: "SAFT-AO" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const defaultDate = "3/25/2026 3:50:01";

// ==========================================
// COMPONENTES DE SUPORTE / ÍCONES
// ==========================================
function CalendarIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-[#5a8ab5]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="h-[18px] w-[18px] text-[#5a8ab5]" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C8.01 14 6 11.99 6 9.5S8.01 5 10.5 5 15 7.01 15 9.5 12.99 14 10.5 14" />
    </svg>
  );
}

function FinInputDate({ value }: { value: string }) {
  return (
    <div className="relative w-[190px]">
      <input
        type="text"
        value={value}
        readOnly
        className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white pl-4 pr-10 text-sm text-gray-800 outline-none focus:border-[#4da4ff]"
      />
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <CalendarIcon />
      </div>
    </div>
  );
}

function FinInputSearch({ defaultValue }: { defaultValue?: string }) {
  return (
    <div className="relative w-full">
      <input
        type="text"
        defaultValue={defaultValue}
        className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white pl-4 pr-10 text-sm text-gray-800 outline-none focus:border-[#4da4ff]"
      />
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <SearchIcon />
      </div>
    </div>
  );
}

// ==========================================
// PAINEL: SAFT-AO
// ==========================================
function SaftPanel() {
  return (
    <div className="overflow-hidden border border-[#8eb8e0] border-t-0 bg-gradient-to-b from-[#d4e9f8] to-[#c5dff3] shadow-sm">
      
      {/* Cabeçalho */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5 flex items-center justify-between">
        <h2 className="text-[13px] font-bold uppercase text-white">SAFT-AO</h2>
        <div className="flex items-center gap-3">
          <FinInputDate value={defaultDate} />
          <FinInputDate value={defaultDate} />
        </div>
      </div>

      {/* Tabela */}
      <div className="mx-4 mt-4 bg-white flex border-b-2 border-[#4a9ee8] rounded-t-sm shadow-sm">
        {/* Lado Esquerdo */}
        <div className="flex">
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase min-w-[140px] border-r border-[#4a9ee8]">
            Número
          </div>
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase min-w-[140px]">
            Assinatura
          </div>
        </div>

        {/* Espaço vazio no meio */}
        <div className="flex-1" />

        {/* Lado Direito */}
        <div className="flex">
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
            Emissão
          </div>
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
            Total
          </div>
        </div>
      </div>

      <div className="mx-4 min-h-[350px] bg-white border-x border-[#aac8e8] shadow-sm flex items-center justify-center text-gray-400">
        <div className="text-[11px] font-semibold uppercase tracking-wide">Nenhum registo encontrado</div>
      </div>

      {/* Rodapé */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-2.5 flex items-center justify-between">
        <div className="text-white font-bold text-[13px] uppercase">TOTAL:</div>
        <div className="flex gap-3">
          <button className="min-w-[120px] bg-[#3cb371] rounded-full px-8 py-1.5 text-[11px] font-bold uppercase text-white shadow-md transition hover:bg-[#34a366]">
            ASSINAR
          </button>
          <button className="min-w-[120px] bg-[#c87830] rounded-full px-8 py-1.5 text-[11px] font-bold uppercase text-white shadow-md transition hover:bg-[#b56c2a]">
            REASSINAR
          </button>
        </div>
      </div>

    </div>
  );
}

// ==========================================
// PAINEL: TRANSFERÊNCIAS DE VALORES
// ==========================================
function TransferenciasPanel() {
  const [origemTipo, setOrigemTipo] = useState<"numerario" | "banco">("numerario");
  const [destinoTipo, setDestinoTipo] = useState<"numerario" | "banco">("numerario");

  return (
    <div className="overflow-hidden border border-[#8eb8e0] border-t-0 bg-gradient-to-b from-[#d4e9f8] to-[#c5dff3] shadow-sm">
      
      {/* Título do Painel */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5">
        <h2 className="text-[13px] font-bold uppercase text-white">TRANSFERÊNCIA DE VALORES</h2>
      </div>

      {/* Grid de Blocos (Origem / Destino) */}
      <div className="grid grid-cols-1 gap-5 p-4 lg:grid-cols-2">
        
        {/* BLOCO ORIGEM */}
        <div className="border border-[#1a508f]/20 bg-gradient-to-br from-[#2a6eb5] via-[#1f5a9e] to-[#1a508f] p-5 shadow-md">
          <h3 className="mb-4 border-b border-white/30 pb-2 text-[11px] font-bold uppercase tracking-widest text-white">
            ORIGEM
          </h3>
          
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase text-white/90">Conta</label>
              <input className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white px-4 text-sm outline-none focus:border-[#4da4ff]" />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase text-white/90">Saldo</label>
              <input className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white px-4 text-sm outline-none focus:border-[#4da4ff]" defaultValue="0,00" />
            </div>

            <div className="flex items-end pb-1">
              <div className="flex items-center gap-6 text-[12px] font-semibold text-white">
                <label className="flex cursor-pointer items-center gap-2">
                  <input 
                    type="radio" 
                    checked={origemTipo === "numerario"} 
                    onChange={() => setOrigemTipo("numerario")} 
                    className="accent-white" 
                  />
                  Númerário
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input 
                    type="radio" 
                    checked={origemTipo === "banco"} 
                    onChange={() => setOrigemTipo("banco")} 
                    className="accent-white" 
                  />
                  Conta Bancária
                </label>
              </div>
            </div>
            
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase text-white/90">Valor</label>
              <FinInputSearch defaultValue="0,00" />
            </div>
          </div>
        </div>

        {/* BLOCO DESTINO */}
        <div className="border border-[#1a508f]/20 bg-gradient-to-br from-[#2a6eb5] via-[#1f5a9e] to-[#1a508f] p-5 shadow-md flex flex-col">
          <h3 className="mb-4 border-b border-white/30 pb-2 text-[11px] font-bold uppercase tracking-widest text-white">
            DESTINO
          </h3>
          
          <div className="grid grid-cols-2 gap-x-6 items-end mb-8">
            <div className="flex items-center gap-6 text-[12px] font-semibold text-white pb-2">
              <label className="flex cursor-pointer items-center gap-2">
                <input 
                  type="radio" 
                  checked={destinoTipo === "numerario"} 
                  onChange={() => setDestinoTipo("numerario")} 
                  className="accent-white" 
                />
                Númerário
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <input 
                  type="radio" 
                  checked={destinoTipo === "banco"} 
                  onChange={() => setDestinoTipo("banco")} 
                  className="accent-white" 
                />
                Conta Bancária
              </label>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase text-white/90">Saldo Disponível</label>
              <select className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white px-4 text-sm outline-none focus:border-[#4da4ff]">
                <option>Selecionar</option>
              </select>
            </div>
          </div>

          <div className="mt-auto flex justify-end">
            <button className="min-w-[140px] bg-[#3cb371] rounded-full px-10 py-2 text-[11px] font-bold uppercase text-white shadow-md transition hover:bg-[#34a366]">
              CONCLUIR
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
// MAPEAMENTO DE ABAS (DICIONÁRIO)
// ==========================================
const PANELS: Record<TabId, React.FC> = {
  transferencias: TransferenciasPanel,
  saft: SaftPanel,
};

// ==========================================
// COMPONENTE PRINCIPAL (EXPORT)
// ==========================================
export default function FinancasModule() {
  const [activeTab, setActiveTab] = useState<TabId>("transferencias");
  const ActivePanel = PANELS[activeTab];

  return (
    <div className="w-full">
      {/* Barra de Abas (Tabs) */}
      <div className="flex h-[40px] w-full overflow-hidden bg-[#5eb8f0] shadow-md">
        {TABS.map((tab) => (
          <button
            key={tab.id}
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

      {/* Renderização do Painel Ativo */}
      <ActivePanel />
    </div>
  );
}