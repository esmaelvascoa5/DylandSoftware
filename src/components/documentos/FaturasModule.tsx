"use client";

import React, { useState } from "react";
import { Search, Calendar, ChevronDown, Eye, Printer, Plus, X, Save } from "lucide-react";

/* ==========================================================
   CONFIGURAÇÕES E TIPOS
========================================================== */

type Fatura = {
  id: string;
  numero: string;
  data: string;
  cliente: string;
  total: number;
  estado: "Pago" | "Pendente" | "Anulado";
};

const FATURAS_MOCK: Fatura[] = [
  { id: "1", numero: "FT 2026/001", data: "10/06/2026", cliente: "João Silva", total: 15000, estado: "Pago" },
  { id: "2", numero: "FT 2026/002", data: "11/06/2026", cliente: "Maria Oliveira", total: 25500, estado: "Pendente" },
  { id: "3", numero: "FT 2026/003", data: "12/06/2026", cliente: "Empresa ABC", total: 45000, estado: "Pago" },
];

/* ==========================================================
   COMPONENTES DE LAYOUT (Estilo Perfil/Descrição)
========================================================== */

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden border border-[#8eb8e0] border-t-0 bg-gradient-to-b from-[#d4e9f8] to-[#c5dff3] shadow-sm min-h-[500px] flex flex-col">
      {children}
    </div>
  );
}

function SectionBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5 text-white">
      {children}
    </div>
  );
}

function ActionButton({
  label,
  green = false,
  icon: Icon,
  onClick,
}: {
  label: string;
  green?: boolean;
  icon?: any;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`
      flex items-center gap-2
      min-w-[100px]
      px-6
      py-1.5
      text-[11px]
      font-bold
      uppercase
      text-white
      rounded-full
      shadow-md
      transition
      ${green ? "bg-[#3cb371] hover:bg-[#34a366]" : "bg-[#2a6eb5] hover:bg-[#1a5fad]"}
    `}
    >
      {Icon && <Icon size={14} />}
      {label}
    </button>
  );
}

/* ==========================================================
   FILTROS (Integrados ao Estilo)
========================================================== */

function FilterBar() {
  return (
    <div className="bg-white/50 px-5 py-3 flex flex-wrap items-center gap-4 border-b border-[#aac8e8]">
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-[#1a5fad] uppercase">Período</label>
        <div className="flex items-center gap-2">
            <input type="date" className="h-[30px] rounded-full border border-[#b8cfe8] bg-white px-3 text-[12px] outline-none focus:border-[#4da4ff]" />
            <span className="text-gray-400 text-xs">até</span>
            <input type="date" className="h-[30px] rounded-full border border-[#b8cfe8] bg-white px-3 text-[12px] outline-none focus:border-[#4da4ff]" />
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-[#1a5fad] uppercase">Pesquisar</label>
        <div className="relative">
          <input type="text" placeholder="Nº ou Cliente..." className="h-[30px] w-[200px] rounded-full border border-[#b8cfe8] bg-white px-3 pr-8 text-[12px] outline-none focus:border-[#4da4ff]" />
          <Search className="absolute right-2.5 top-1.5 text-gray-400" size={14} />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-[10px] font-bold text-[#1a5fad] uppercase">Estado</label>
        <div className="relative">
          <select className="h-[30px] w-[120px] appearance-none rounded-full border border-[#b8cfe8] bg-white px-3 text-[12px] outline-none focus:border-[#4da4ff]">
            <option>Todos</option>
            <option>Pago</option>
            <option>Pendente</option>
          </select>
          <ChevronDown className="absolute right-2.5 top-1.5 text-[#2a6eb5]" size={14} />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   TABELA (Estilo Perfil - Descrição)
========================================================== */

function FaturasTable({ onNovo }: { onNovo: () => void }) {
  return (
    <div className="flex flex-col flex-1">
      {/* Cabeçalho no estilo Perfil (UsuariosModule) */}
      <div className="mx-4 mt-4 bg-white flex border-b-2 border-[#4a9ee8] rounded-t-sm shadow-sm">
        {/* Lado Esquerdo - Descrição principal */}
        <div className="flex">
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase min-w-[150px]">
            Número
          </div>
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[200px]">
            Cliente
          </div>
        </div>

        {/* Espaço vazio no meio */}
        <div className="flex-1" />

        {/* Lado Direito - Metadados/Ações */}
        <div className="flex">
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
            Total
          </div>
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
            Estado
          </div>
          <div className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
            Ações
          </div>
        </div>
      </div>

      {/* Corpo da Tabela */}
      <div className="mx-4 bg-white border-x border-[#aac8e8] shadow-sm flex-1">
        {FATURAS_MOCK.length > 0 ? (
          <div className="flex flex-col">
            {FATURAS_MOCK.map((f) => (
              <div key={f.id} className="flex border-b border-gray-100 hover:bg-[#f0f7ff] transition-colors items-center group">
                <div className="px-6 py-2 text-[12px] text-gray-600 text-center min-w-[150px]">{f.numero}</div>
                <div className="px-6 py-2 text-[12px] text-gray-600 text-center border-l border-gray-100 min-w-[200px] flex-1">{f.cliente}</div>
                
                <div className="flex-1" />
                
                <div className="px-6 py-2 text-[12px] font-bold text-[#1a5fad] text-center border-l border-gray-100 min-w-[100px]">
                  {f.total.toLocaleString()} KZ
                </div>
                <div className="px-6 py-2 text-[12px] text-center border-l border-gray-100 min-w-[100px]">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    f.estado === "Pago" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                  }`}>
                    {f.estado}
                  </span>
                </div>
                <div className="px-6 py-2 text-[12px] text-center border-l border-gray-100 min-w-[100px] flex justify-center gap-3">
                    <button className="text-[#2a6eb5] hover:scale-110 transition" title="Visualizar"><Eye size={16}/></button>
                    <button className="text-gray-500 hover:scale-110 transition" title="Imprimir"><Printer size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="min-h-[300px] flex items-center justify-center text-gray-400 text-[11px] font-semibold uppercase tracking-wide">
            Nenhuma fatura encontrada
          </div>
        )}
      </div>
      
      {/* Rodapé no estilo Perfil */}
      <div className="mx-4 mb-4">
        <div className="bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-2.5 rounded-b-sm">
          <span className="text-[13px] font-bold uppercase text-white">
            TOTAL FATURADO: {FATURAS_MOCK.reduce((acc, f) => acc + f.total, 0).toLocaleString()} KZ
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   FORMULÁRIO (Estilo Cadastro)
========================================================== */

function FaturaForm({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex-1 flex flex-col p-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div 
        className="w-full max-w-4xl mx-auto overflow-hidden rounded-3xl border border-[#6aace8] shadow-2xl"
        style={{
          background: "linear-gradient(90deg, #3d85c9 0%, #5aade8 50%, #8ec8f5 100%)",
        }}
      >
        {/* Header do Form */}
        <div className="px-8 py-5 text-center relative">
          <h3 className="text-[16px] font-bold uppercase tracking-widest text-white drop-shadow-sm">
            Cadastro de Nova Fatura
          </h3>
          <button onClick={onBack} className="absolute right-6 top-5 text-white/70 hover:text-white transition">
            <X size={24} />
          </button>
        </div>

        {/* Grid de Campos - Estilo Cadastro */}
        <div className="px-8 pb-8 pt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase text-white ml-1">Cliente</label>
            <input 
              type="text" 
              className="h-[38px] w-full rounded-full border border-white/30 bg-white px-5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-white/50 transition"
              placeholder="Selecionar Cliente..."
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase text-white ml-1">Data de Emissão</label>
            <input 
              type="date" 
              className="h-[38px] w-full rounded-full border border-white/30 bg-white px-5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-white/50 transition"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase text-white ml-1">Tipo de Documento</label>
            <div className="relative">
              <select className="h-[38px] w-full appearance-none rounded-full border border-white/30 bg-white px-5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-white/50 transition">
                <option>Fatura (FT)</option>
                <option>Fatura Recibo (FR)</option>
                <option>Proforma (PP)</option>
              </select>
              <ChevronDown className="absolute right-4 top-2.5 text-[#2d82e8]" size={18} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase text-white ml-1">Moeda</label>
            <div className="relative">
              <select className="h-[38px] w-full appearance-none rounded-full border border-white/30 bg-white px-5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-white/50 transition">
                <option>Kwanza (AOA)</option>
                <option>Dólar (USD)</option>
                <option>Euro (EUR)</option>
              </select>
              <ChevronDown className="absolute right-4 top-2.5 text-[#2d82e8]" size={18} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 lg:col-span-2">
            <label className="text-[11px] font-bold uppercase text-white ml-1">Observações</label>
            <input 
              type="text" 
              className="h-[38px] w-full rounded-full border border-white/30 bg-white px-5 text-sm text-gray-800 outline-none focus:ring-2 focus:ring-white/50 transition"
              placeholder="Notas adicionais..."
            />
          </div>
        </div>

        {/* Footer do Form com botões estilo Cadastro */}
        <div className="px-8 py-6 flex justify-center gap-6">
          <button
            onClick={onBack}
            className="min-w-[140px] rounded-full bg-gradient-to-b from-[#4a9ee8] to-[#2a6eb5] px-8 py-2.5 text-xs font-bold uppercase text-white shadow-md transition hover:from-[#5aade8] active:scale-95"
          >
            Fechar
          </button>
          <button
            className="min-w-[140px] rounded-full bg-[#3cb371] px-8 py-2.5 text-xs font-bold uppercase text-white shadow-md transition hover:bg-[#34a366] active:scale-95 flex items-center justify-center gap-2"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================
   MÓDULO PRINCIPAL
========================================================== */

export default function FaturasModule() {
  const [view, setView] = useState<"list" | "form">("list");

  return (
    <div className="w-full">
      {/* Abas Superiores (opcional, mantendo padrão Documentos/Cadastros) */}
      <div className="flex h-[40px] w-full overflow-hidden bg-[#5eb8f0] shadow-md">
        <div className="flex flex-1 items-center justify-center bg-[#1a4f94] text-white text-[12px] font-bold uppercase">
          Listagem de Faturas
        </div>
      </div>

      <PanelShell>
        {view === "list" ? (
          <>
            <SectionBar>
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-bold uppercase tracking-wide">
                  Documentos Emitidos
                </h2>

                <div className="flex gap-3">
                  <ActionButton label="Novo" green icon={Plus} onClick={() => setView("form")} />
                  <ActionButton label="Editar" />
                  <ActionButton label="Eliminar" />
                </div>
              </div>
            </SectionBar>
            
            <FilterBar />
            <FaturasTable onNovo={() => setView("form")} />
          </>
        ) : (
          <FaturaForm onBack={() => setView("list")} />
        )}
      </PanelShell>
    </div>
  );
}
