"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import React, { useState } from "react";
import { Filter, Download, RefreshCw } from "lucide-react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const reportTypes = [
  { id: "vendas", label: "Vendas", color: "#2d91ec" },
  { id: "clientes", label: "Clientes", color: "#7c4de9" },
  { id: "produtos", label: "Produtos & Stock", color: "#3cb371" },
  { id: "financas", label: "Finanças", color: "#f59e0b" },
  { id: "funcionarios", label: "Funcionários", color: "#ec4899" },
  { id: "armazem", label: "Armazém & Veículos", color: "#10b981" },
];

export default function RelatoriosModule() {
  const [selectedReport, setSelectedReport] = useState("vendas");
  const [dateFrom, setDateFrom] = useState("2026-01-01");
  const [dateTo, setDateTo] = useState("2026-06-07");
  const [period, setPeriod] = useState("month");
  const [selectedMonth, setSelectedMonth] = useState("06");
  const [selectedYear, setSelectedYear] = useState("2026");

  const barOptions: ApexOptions = {
    chart: { 
      type: "bar", 
      toolbar: { show: false }, 
      fontFamily: "Outfit, sans-serif" 
    },
    colors: ["#2d91ec", "#ff6b74", "#3cb371"],
    plotOptions: { 
      bar: { 
        borderRadius: 6, 
        columnWidth: "60%" 
      } 
    },
    dataLabels: { enabled: false },
    grid: { borderColor: "#f1f5f9" },
    xaxis: { 
      axisTicks: { show: false }, 
      axisBorder: { show: false } 
    },
    yaxis: { 
      title: { text: "Valor (KZ)" } 
    },
  };

  return (
    <div className="w-full space-y-6 pb-10">
      {/* Header - Fundo azul como na imagem enviada */}
      <div className="bg-gradient-to-r from-[#1e6bd8] to-[#3b9eff] px-4 py-6 sm:px-8 sm:py-8 text-white rounded-2xl shadow-lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Relatórios e Estatísticas</h1>
            <p className="text-blue-100 mt-2 text-base sm:text-lg">
              Análise completa do seu negócio
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 sm:gap-3 sm:mt-1">
            <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl transition-all text-sm font-medium">
              <Download size={18} /> Exportar
            </button>
            <button className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl transition-all text-sm font-medium">
              <RefreshCw size={18} /> Atualizar
            </button>
          </div>
        </div>
      </div>

      {/* Filtros Avançados */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5 text-gray-700 font-medium">
          <Filter size={20} />
          <h3>Filtros Avançados</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {/* Tipo de Relatório */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Tipo de Relatório</label>
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {reportTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Período Rápido */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Período Rápido</label>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="today">Hoje</option>
              <option value="week">Esta Semana</option>
              <option value="month">Este Mês</option>
              <option value="quarter">Este Trimestre</option>
              <option value="year">Este Ano</option>
              <option value="custom">Personalizado</option>
            </select>
          </div>

          {/* Data Inicial */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Data Inicial</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Data Final */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Data Final</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Mês */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Mês</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i} value={String(i + 1).padStart(2, "0")}>
                  {new Date(2026, i).toLocaleString("pt", { month: "long" })}
                </option>
              ))}
            </select>
          </div>

          {/* Ano */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Ano</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
            >
              {[2024, 2025, 2026, 2027, 2028].map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Conteúdo dos Relatórios */}
      <div className="grid gap-6">
        {selectedReport === "vendas" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a508f] mb-4">Vendas por Mês</h2>
              <Chart
                options={barOptions}
                series={[
                  { 
                    name: "Vendas", 
                    data: [120000, 150000, 180000, 110000, 220000, 300000, 250000, 280000, 310000, 290000, 350000, 485000] 
                  }
                ]}
                type="bar"
                height={380}
              />
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a508f] mb-4">Evolução de Vendas</h2>
              <Chart
                options={{
                  ...barOptions,
                  chart: { ...barOptions.chart, type: "area" },
                  colors: ["#10b981"],
                }}
                series={[
                  { 
                    name: "Vendas", 
                    data: [85000, 92000, 110000, 135000, 168000, 195000, 210000, 245000, 278000, 310000, 365000, 420000] 
                  }
                ]}
                type="area"
                height={380}
              />
            </div>
          </div>
        )}

        {/* Placeholder para outros relatórios */}
        {(selectedReport === "clientes" || 
          selectedReport === "produtos" || 
          selectedReport === "financas" || 
          selectedReport === "funcionarios" || 
          selectedReport === "armazem") && (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
            <p className="text-gray-500 text-lg">
              Relatório de <span className="font-medium capitalize">{selectedReport}</span> em desenvolvimento
            </p>
            <p className="text-sm text-gray-400 mt-2">
              Os filtros aplicados serão usados quando o relatório estiver pronto.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}