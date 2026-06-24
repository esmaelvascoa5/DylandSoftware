"use client";

import React, { useState } from "react";
import { 
  Search, 
  Calendar, 
  ChevronDown, 
  Trash2, 
  RotateCcw, 
  XCircle,
  Check,
  Box,
  Clock,
  User,
  DollarSign
} from "lucide-react";

const TABS = [
  { id: "pos", label: "POS" },
  { id: "emitidos", label: "Emitidos" },
  { id: "recibo", label: "Recibo" },
  { id: "nota-pagamento", label: "Nota de Pagamento" },
  { id: "deposito", label: "Depósito de ContaCorrente" },
  { id: "fornecedor", label: "Pagamentos ao Fornecedor" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* ── UI Components ── */

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex flex-col overflow-hidden border border-[#8eb8e0] border-t-0 shadow-sm min-h-[calc(100vh-142px)]"
      style={{
        background:
          "radial-gradient(circle at 25% 15%, rgba(255,255,255,0.4) 0%, transparent 40%), linear-gradient(180deg, #d4e9f8 0%, #c5dff3 100%)",
      }}
    >
      {children}
    </div>
  );
}

function Toolbar({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5">
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-white">
          {title}
        </h2>
        {children && (
          <div className="flex w-full flex-wrap items-center justify-start gap-3 sm:ml-auto sm:justify-end">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}

function SearchInput({ placeholder = "Pesquisar...", className = "w-full sm:w-[180px]" }: { placeholder?: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <input
        className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white pl-4 pr-9 text-sm text-gray-800 outline-none focus:border-[#4da4ff]"
        placeholder={placeholder}
      />
      <Search className="absolute right-3 top-2 text-gray-500" size={16} />
    </div>
  );
}

// Search com estilo azul (igual aos campos do FornecedorPanel)
function SearchInputBlue({ placeholder = "Pesquisar...", className = "w-full" }: { placeholder?: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <input
        className="h-[34px] w-full rounded-full border border-white/20 bg-white/10 pl-4 pr-9 text-sm text-white placeholder-white/50 outline-none focus:bg-white/20 transition"
        placeholder={placeholder}
      />
      <Search className="absolute right-3 top-2 text-white/60" size={16} />
    </div>
  );
}

function DateInput() {
  return (
    <div className="relative w-full sm:w-[180px]">
      <input
        type="text"
        className="h-[34px] w-full rounded-full border border-[#b8cfe8] bg-white pl-4 pr-9 text-sm text-gray-800 outline-none focus:border-[#4da4ff]"
        placeholder="25/03/2026 03:50:01"
      />
      <Calendar className="absolute right-3 top-2 text-gray-500" size={16} />
    </div>
  );
}

function SelectInput({ options, className = "w-full sm:w-[160px]" }: { options: string[]; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <select className="h-[34px] w-full appearance-none rounded-full border border-[#b8cfe8] bg-white pl-4 pr-9 text-sm text-gray-800 outline-none focus:border-[#4da4ff]">
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-2 text-[#2a6eb5]" size={16} />
    </div>
  );
}

function ActionButton({ label, color = "blue", icon: Icon }: { label: string; color?: "blue" | "green" | "red" | "orange"; icon?: any }) {
  const colors = {
    blue: "from-[#4a9ee8] to-[#2a6eb5] hover:from-[#5aade8] hover:to-[#3a7ec5]",
    green: "from-[#4cdb8b] to-[#27ae60] hover:from-[#5edfa3] hover:to-[#2ecc71]",
    red: "from-[#e74c3c] to-[#c0392b] hover:from-[#ff5e4d] hover:to-[#d35400]",
    orange: "from-[#f39c12] to-[#d35400] hover:from-[#fbc531] hover:to-[#e67e22]",
  };

  return (
    <button className={`h-[32px] shrink-0 rounded-full bg-gradient-to-b ${colors[color]} px-4 text-[12px] font-semibold text-white shadow-sm transition flex items-center gap-2 sm:px-6`}>
      {Icon && <Icon size={14} />}
      {label}
    </button>
  );
}

function DataTable({ columns, minHeight = "350px" }: { columns: string[]; minHeight?: string }) {
  return (
    <div className="mx-3 my-4 overflow-x-auto rounded-sm border border-[#7eb3e8] bg-white sm:mx-4">
      <div className="grid min-w-[720px] bg-[#e8f4fc] border-b border-[#7eb3e8]" style={{ gridTemplateColumns: `repeat(${columns.length}, 1fr)` }}>
        {columns.map((col, i) => (
          <div key={i} className="px-4 py-2 text-[11px] font-bold uppercase tracking-wide text-[#1a5fad] border-r border-[#7eb3e8] last:border-r-0">
            {col}
          </div>
        ))}
      </div>
      <div style={{ minHeight }} className="min-w-[720px] bg-white" />
    </div>
  );
}

function FooterTotal() {
  return (
    <div className="bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-2.5">
      <span className="text-[13px] font-bold uppercase text-white">Total:</span>
    </div>
  );
}

/* ── Panels ── */

function EmitidosPanel() {
  const leftCols = ["Número", "Cliente"];
  const rightCols = ["Tipo", "Data", "Vencimento", "Total", "Moeda", "Estado"];
  
  return (
    <div className="flex flex-col flex-1">
      <Toolbar title="DOCUMENTOS EMITIDOS">
        <DateInput />
        <DateInput />
        <SelectInput options={["Todos Documetos", "Fatura", "Fatura Recibo", "Guia de Remessa"]} />
        <SearchInput placeholder="Pesquisar" />
      </Toolbar>
      
      {/* Cabeçalho da tabela estilizado com divisão lateral e margens */}
      <div className="mx-3 mt-4 overflow-x-auto rounded-t-sm bg-white shadow-sm sm:mx-4">
      <div className="flex min-w-[920px] border-b-2 border-[#4a9ee8]">
        {/* Lado Esquerdo */}
        <div className="flex">
          {leftCols.map((col, index) => (
            <div 
              key={col} 
              className={`px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase min-w-[140px] ${
                index !== leftCols.length - 1 ? "border-r border-[#4a9ee8]" : ""
              }`}
            >
              {col}
            </div>
          ))}
        </div>

        {/* Espaço vazio no meio */}
        <div className="flex-1" />

        {/* Lado Direito */}
        <div className="flex">
          {rightCols.map((col) => (
            <div key={col} className="px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase border-l border-[#4a9ee8] min-w-[100px]">
              {col}
            </div>
          ))}
        </div>
      </div>
      </div>

      <div className="mx-3 flex-1 bg-white border-x border-[#aac8e8] shadow-sm sm:mx-4" />
      <FooterTotal />
    </div>
  );
}

function ReciboPanel() {
  return (
    <div className="flex flex-col flex-1" style={{
      background: "radial-gradient(ellipse at 30% 80%, rgba(255,255,255,0.6) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(200,230,255,0.5) 0%, transparent 50%), linear-gradient(160deg, #c8e6f8 0%, #daeefa 40%, #e8f4fd 100%)"
    }}>
      {/* Toolbar azul */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5 flex items-center gap-4">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-white">
          RECIBO - PAGAMENTO DE FATURA
        </h2>
        <span className="text-white/40 text-lg select-none">|</span>
        <div className="flex w-full flex-wrap items-center gap-3 sm:ml-auto sm:w-auto sm:gap-4">
          {/* Toggle switch */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded border-[#aac8e8]" /> Filtro de Datas
            </label>
          <div className="flex items-center gap-3">
            <DateInput />
            <DateInput />
          </div>
        </div>
      </div>

      {/* Linha de campos brancos */}
      <div className="bg-white px-4 py-3 grid grid-cols-1 gap-4 border-b border-[#c5dff3] md:grid-cols-2 xl:grid-cols-4">
        {/* Nome */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Nome:</label>
          <SearchInput placeholder="" className="w-full" />
        </div>
        {/* Total a Liquidar */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Total a Liquidar</label>
          <input className="h-[34px] w-full rounded-full border border-[#aac8e8] bg-white px-4 text-sm text-gray-800 outline-none focus:border-[#4da4ff]" />
        </div>
        {/* Saldo Disponível */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Saldo Disponível</label>
          <input className="h-[34px] w-full rounded-full border border-[#aac8e8] bg-white px-4 text-sm text-gray-800 outline-none" readOnly />
        </div>
        {/* Número de documentos a liquidar */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Número de documentos a liquidar</label>
          <SearchInput placeholder="" className="w-full" />
        </div>
      </div>

      {/* Cabeçalho da tabela */}
      <div className="grid min-w-[520px] grid-cols-3 overflow-x-auto bg-white border-b-2 border-[#4a9ee8]">
        {["FATURA", "EMISSÃO", "TOTAL"].map((col, i) => (
          <div key={i} className={`px-6 py-2 text-[12px] font-bold text-gray-700 text-center ${i < 2 ? "border-r border-[#4a9ee8]" : ""}`}>
            {col}
          </div>
        ))}
      </div>

      {/* Área vazia com fundo de ondas */}
      <div className="flex-1" />

      {/* Footer com botões */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-2.5 flex items-center">
        <span className="text-[13px] font-bold uppercase text-white min-w-[80px]">Total:</span>
        <div className="flex-1 flex justify-center gap-4">
          <ActionButton label="TOTAL" color="green" />
          <ActionButton label="PARCELAR" color="orange" />
        </div>
        <div className="min-w-[80px]" />
      </div>
    </div>
  );
}

function NotaPagamentoPanel() {
  return (
    <div className="flex flex-col flex-1" style={{
      background: "radial-gradient(ellipse at 30% 80%, rgba(255,255,255,0.6) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(200,230,255,0.5) 0%, transparent 50%), linear-gradient(160deg, #c8e6f8 0%, #daeefa 40%, #e8f4fd 100%)"
    }}>
      {/* Toolbar azul */}
      <div className="bg-gradient-to-r from-[#1a508f] via-[#225f9e] to-[#2d72b0] px-5 py-2.5 flex items-center gap-4">
        <h2 className="shrink-0 text-[13px] font-bold uppercase tracking-wide text-white">
          NOTA DE PAGAMENTO
        </h2>
        <span className="text-white/40 text-lg select-none">|</span>

        {/* Radio Numérário */}
        <label className="flex items-center gap-2 cursor-pointer">
          <div className="w-4 h-4 rounded-full border-2 border-white bg-white flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-[#1a508f]" />
          </div>
          <span className="text-white text-xs font-semibold">Numérário</span>
        </label>

        {/* Radio Conta Bancária */}
        <label className="flex items-center gap-2 cursor-pointer">
          <div className="w-4 h-4 rounded-full border-2 border-white bg-transparent" />
          <span className="text-white text-xs font-semibold">Conta Bancária</span>
        </label>

        <div className="flex w-full flex-wrap items-center gap-3 sm:ml-auto sm:w-auto">
          <span className="text-white text-xs font-bold uppercase">ENTIDADE</span>
          <SearchInput placeholder="" className="w-full sm:w-[260px]" />
        </div>
      </div>

      {/* Linha de campos */}
      <div className="px-5 py-3 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {/* Finalidade */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Finalidade</label>
          <SearchInput placeholder="" className="w-full" />
        </div>

        {/* Conta */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Conta</label>
          <SelectInput options={["", "Caixa Geral", "Banco BFA", "Banco BIC"]} className="w-full" />
        </div>

        {/* Saldo */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Saldo</label>
          <input
            className="h-[34px] w-full rounded-full border border-[#aac8e8] bg-white px-4 text-sm text-gray-800 outline-none"
            readOnly
          />
        </div>

        {/* Valor */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] text-gray-700">Valor</label>
          <input
            className="h-[34px] w-full rounded-full border border-[#aac8e8] bg-white px-4 text-sm text-gray-800 outline-none focus:border-[#4da4ff]"
            defaultValue="0,00"
          />
        </div>
      </div>

      {/* Área vazia com fundo de ondas */}
      <div className="flex-1" />

      {/* Botão CONCLUIR */}
      <div className="px-5 pb-5 pt-0 flex justify-end">
        <button className="bg-[#3cb371] hover:bg-[#2ecc71] text-white px-10 py-2.5 rounded-full font-bold uppercase tracking-wider shadow transition flex items-center gap-2">
          <Check size={16} />
          CONCLUIR
        </button>
      </div>
    </div>
  );
}

function NumericKeypad({ onInput }: { onInput: (v: string) => void }) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "BACK"];
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-4">
      {keys.map((k) => (
        <button
          key={k}
          onClick={() => onInput(k)}
          className="w-full h-full rounded-xl font-bold text-3xl shadow-lg transition-all flex items-center justify-center text-white border border-white/20 active:scale-95 active:brightness-110"
          style={{
            background: "linear-gradient(135deg, #326ACE 0%, #6FA8FF 100%)"
          }}
        >
          {k === "C" ? <RotateCcw size={32} /> : k === "BACK" ? <XCircle size={32} /> : k}
        </button>
      ))}
    </div>
  );
}

function DepositoPanel() {
  return (
    <div className="flex flex-col h-full">
      <Toolbar title="DEPÓSITO NA CONTA CORRENTE">
        <div className="flex items-center gap-8">
          {/* Cliente */}
          <div className="flex items-center gap-3">
            <span className="text-white text-[11px] font-bold uppercase whitespace-nowrap">CLIENTE</span>
            <SearchInput placeholder="" className="w-full sm:w-[260px]" />
          </div>

          {/* Valor a Depositar */}
          <div className="flex items-center gap-3">
            <span className="text-white text-[11px] font-bold uppercase whitespace-nowrap">VALOR A DEPOSITAR</span>
            <div className="h-[34px] bg-white border border-[#b8cfe8] rounded-full px-6 flex items-center justify-center min-w-[140px]">
              <span className="text-[15px] font-bold text-gray-800">0,00 KZ</span>
            </div>
          </div>
        </div>
      </Toolbar>
      <div className="flex gap-10 p-10 flex-1">
        <div className="w-full shrink-0 flex flex-col gap-5 xl:w-[360px] xl:gap-8">
          <div className="flex-1">
            <NumericKeypad onInput={() => {}} />
          </div>
          <button className="w-full py-6 bg-gradient-to-b from-[#4a9ee8] to-[#2a6eb5] text-white font-black rounded-full shadow-[0_15px_30px_rgba(42,110,181,0.3)] hover:from-[#5aade8] transition uppercase text-xl tracking-[0.2em] border-b-4 border-[#1a508f] active:border-b-0 active:translate-y-1">
            DEPOSITAR
          </button>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="bg-white border border-[#7eb3e8] rounded-xl overflow-hidden flex flex-col shadow-xl">
            {/* Cabeçalho da tabela estilizado como ReciboPanel */}
            <div className="bg-white grid grid-cols-3 border-b-2 border-[#4a9ee8]">
              {["Nº DOCUMENTO", "DATA", "VALOR"].map((col, i) => (
                <div key={i} className={`px-6 py-2 text-[12px] font-bold text-gray-700 text-center ${i < 2 ? "border-r border-[#4a9ee8]" : ""}`}>
                  {col}
                </div>
              ))}
            </div>
            <div className="min-h-[450px] bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FornecedorPanel() {
  return (
    <div className="flex flex-col flex-1">
      <Toolbar title="RECIBO PAGAMENTO AO FORNECEDOR">
        <div className="flex items-center gap-10">
          <label className="flex items-center gap-2 text-white text-xs font-semibold cursor-pointer">
            <input type="radio" name="pf" defaultChecked /> Numérário
          </label>
          <label className="flex items-center gap-2 text-white text-xs font-semibold cursor-pointer">
            <input type="radio" name="pf" /> Conta Bancária
          </label>
        </div>
        <SearchInput placeholder="PESQUISAR FORNECEDOR..." className="w-full sm:w-[250px]" />
      </Toolbar>

      {/* Linha de campos integrada ao background */}
      <div className="px-5 py-4 grid grid-cols-1 gap-4 relative z-10 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-700 uppercase">Total a Liquidar</label>
          <SearchInput placeholder="0,00" className="w-full" />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-700 uppercase">Conta</label>
          <div className="relative w-full">
            <select className="h-[34px] w-full appearance-none rounded-full border border-[#aac8e8] bg-white pl-4 pr-9 text-sm text-gray-800 outline-none focus:border-[#4da4ff]">
              <option>Selecionar Conta</option>
              <option>Caixa Geral</option>
              <option>Banco BFA</option>
              <option>Banco BIC</option>
            </select>
            <ChevronDown className="absolute right-3 top-2 text-[#2a6eb5]" size={16} />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-700 uppercase">Saldo Disponível</label>
          <input
            className="h-[34px] w-full rounded-full border border-[#aac8e8] bg-white/50 px-4 text-sm text-gray-800 outline-none"
            readOnly
            value="0,00 KZ"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-gray-700 uppercase">Nº Documento a Liquidar</label>
          <SearchInput placeholder="Pesquisar documento..." className="w-full" />
        </div>
      </div>

      <div className="px-5 pb-4 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-end md:gap-6">
        <label className="flex items-center gap-2 text-gray-700 text-xs font-bold uppercase cursor-pointer">
          <input type="checkbox" className="rounded border-[#aac8e8]" /> Filtro de Datas
        </label>
        <div className="flex items-center gap-3">
          <DateInput />
          <DateInput />
        </div>
      </div>

      {/* Cabeçalho da tabela estilizado como DepositoPanel */}
      <div className="mx-4 bg-white grid grid-cols-3 border-b-2 border-[#4a9ee8] shadow-sm">
        {["COMPRA", "EMISSÃO", "TOTAL"].map((col, i) => (
          <div 
            key={i} 
            className={`px-6 py-2 text-[12px] font-bold text-gray-700 text-center uppercase ${
              i < 2 ? "border-r border-[#4a9ee8]" : ""
            }`}
          >
            {col}
          </div>
        ))}
      </div>

      <div className="mx-4 flex-1 bg-white border-x border-[#aac8e8] shadow-sm" />

      <div className="bg-gradient-to-r from-[#1a508f] via-[#2d72b0] to-[#5aade8] px-5 py-2.5 flex items-center">
        <span className="text-[13px] font-bold uppercase text-white min-w-[80px]">Total:</span>
        <div className="flex-1 flex justify-center gap-4">
          <ActionButton label="TOTAL" color="green" />
          <ActionButton label="PARCELAR" color="orange" />
        </div>
        <div className="min-w-[80px]" />
      </div>
    </div>
  );
}

function POSPanel() {
  const [selectedCategory, setSelectedCategory] = useState("Geral");
  const categories = ["Geral", "Eletrônicos", "Software", "Sapatos", "Redes Sociais", "Produtos"];
  
  const allProducts = [1, 2, 3, 4, 5]; // Simulação de produtos

  return (
    <div className="flex min-h-[calc(100vh-140px)] flex-col overflow-hidden xl:flex-row">
      <div className="flex w-full shrink-0 overflow-x-auto bg-gradient-to-b from-[#1a508f] to-[#1a4080] xl:w-[180px] xl:flex-col xl:overflow-x-visible">
        <div className="bg-[#1a3a7a] px-4 py-3 text-center text-[13px] font-bold uppercase text-white">
          INÍCIO
        </div>
        {["TROCAR DOCUMENTO","DOCUMENTOS PENDENTES","CONVERTER DOCUMENTO","TURNO","SAÍDA DE CAIXA","HISTÓRICO","GESTÃO STOCK","DEFINIÇÕES"].map((label) => (
          <button key={label} className="flex min-w-max items-center gap-3 border-b border-white/10 px-4 py-2.5 text-left text-[11px] font-semibold text-white/90 hover:bg-white/10 xl:min-w-0">
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col bg-white min-w-0">
        <div className="border-b border-[#dde8f5] px-4 py-3 flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="relative w-full md:w-[220px]">
              <input className="h-9 w-full rounded-full border border-[#b8cfe8] pl-5 pr-10 text-sm focus:border-[#2a6eb5] outline-none" placeholder="Pesquisar produto..." />
              <Search className="absolute right-3.5 top-2.5 text-[#5a8ab5]" size={16} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-[10px] border rounded-full transition font-bold uppercase ${
                  selectedCategory === cat 
                    ? "bg-[#2a6eb5] text-white border-[#2a6eb5] shadow-sm" 
                    : "border-[#b8cfe8] text-[#1a508f] hover:bg-[#eaf4ff] hover:border-[#2a6eb5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4 flex flex-col">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {allProducts.map(i => (
              <div key={i} className="border-2 border-[#c5dff3] rounded-2xl p-3 hover:border-[#2a6eb5] cursor-pointer transition bg-white shadow-sm">
                <div className="h-32 bg-gradient-to-br from-[#5aade8] to-[#2a6eb5] rounded-xl flex items-center justify-center mb-3">
                  <span className="text-white/20 font-bold text-4xl">P{i}</span>
                </div>
                <p className="text-sm font-semibold line-clamp-2 text-gray-700">Produto de Exemplo {i}</p>
                <p className="text-[#1a508f] font-bold mt-1 text-lg">Kz 10.000,00</p>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <div className="bg-[#f0f8ff] border-2 border-[#c5dff3] rounded-2xl p-4 flex flex-col gap-4 shadow-sm xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#2a6eb5] shadow-sm border border-[#c5dff3]">
                    <Box size={24} />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xl font-bold text-[#1a508f]">0</p>
                    <p className="text-[11px] font-bold uppercase text-gray-500">Produto</p>
                  </div>
                </div>

                <div className="hidden h-10 w-px bg-[#c5dff3] md:block" />

                <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#2a6eb5] shadow-sm border border-[#c5dff3]">
                      <Clock size={18} />
                    </div>
                    <div className="leading-tight">
                      <p className="text-lg font-bold text-[#1a508f]">0</p>
                      <p className="text-[10px] font-bold uppercase text-gray-500">Pendente</p>
                    </div>
                  </div>

                  <div className="hidden h-10 w-px bg-[#c5dff3] md:block" />

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#2a6eb5] shadow-sm border border-[#c5dff3]">
                      <User size={18} />
                    </div>
                    <div className="leading-tight">
                      <p className="text-lg font-bold text-[#1a508f]">0</p>
                      <p className="text-[10px] font-bold uppercase text-gray-500">Turno</p>
                    </div>
                  </div>

                  <div className="hidden h-10 w-px bg-[#c5dff3] md:block" />

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#2a6eb5] shadow-sm border border-[#c5dff3]">
                      <DollarSign size={18} />
                    </div>
                    <div className="leading-tight">
                      <p className="text-lg font-bold text-[#1a508f]">0,00 Kz</p>
                      <p className="text-[10px] font-bold uppercase text-gray-500">Vendas de hoje</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full shrink-0 border-t border-[#c5dff3] bg-white flex flex-col xl:w-[280px] xl:border-l xl:border-t-0">
        <div className="bg-[#f0f8ff] px-4 py-4 text-center font-bold text-[#1a508f] border-b uppercase tracking-wide">
          CONSUMIDOR FINAL
        </div>
        <div className="p-4 border-b grid grid-cols-3 gap-2">
          <button className="text-[10px] font-bold py-2.5 border-2 border-[#2a6eb5] text-[#2a6eb5] rounded-full hover:bg-[#eaf4ff] transition">CLIENTE</button>
          <button className="text-[10px] font-bold py-2.5 border-2 border-[#2a6eb5] text-[#2a6eb5] rounded-full hover:bg-[#eaf4ff] transition">DESC.</button>
          <button className="text-[10px] font-bold py-2.5 border-2 border-[#2a6eb5] text-[#2a6eb5] rounded-full hover:bg-[#eaf4ff] transition">NOTA</button>
        </div>
        <div className="flex-1 p-4 overflow-auto">
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-dashed border-gray-200">
              <Trash2 className="text-gray-300" size={24} />
            </div>
            <p className="text-gray-400 text-sm font-medium">Carrinho vazio</p>
          </div>
        </div>
        <div className="p-5 border-t bg-[#f8fcff]">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-500 font-medium"><span>Subtotal</span><span>Kz 0,00</span></div>
            <div className="flex justify-between text-gray-500 font-medium"><span>Taxa</span><span>Kz 0,00</span></div>
            <div className="flex justify-between text-gray-500 font-medium"><span>Desconto</span><span>Kz 0,00</span></div>
            <div className="flex justify-between text-gray-500 font-medium"><span>Retenção</span><span>Kz 0,00</span></div>
            <div className="flex justify-between font-bold text-xl pt-3 border-t-2 border-[#dde8f5]">
              <span className="text-[#344054]">Total</span>
              <span className="text-[#1a508f]">Kz 0,00</span>
            </div>
          </div>
        </div>
        <div className="p-5 grid grid-cols-2 gap-3">
          <button className="py-3.5 text-xs font-bold border-2 border-gray-300 rounded-2xl text-gray-500 hover:bg-gray-50 transition">CANCELAR</button>
          <button className="py-3.5 text-xs font-bold bg-[#2a6eb5] text-white rounded-2xl hover:bg-[#1a508f] shadow-lg shadow-blue-200 transition">PAGAR</button>
        </div>
      </div>
    </div>
  );
}

export default function DocumentosModule() {
  const [activeTab, setActiveTab] = useState<TabId>("pos");

  return (
    <div className="w-full">
      <div className="flex h-[42px] w-full overflow-x-auto overflow-y-hidden bg-[#5eb8f0] shadow-md">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-w-max flex-1 px-3 text-[12px] font-bold uppercase transition-all duration-200 ${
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
        {activeTab === "pos" && <POSPanel />}
        {activeTab === "emitidos" && <EmitidosPanel />}
        {activeTab === "recibo" && <ReciboPanel />}
        {activeTab === "nota-pagamento" && <NotaPagamentoPanel />}
        {activeTab === "deposito" && <DepositoPanel />}
        {activeTab === "fornecedor" && <FornecedorPanel />}
      </PanelShell>
    </div>
  );
}
