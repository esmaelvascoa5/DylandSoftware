import StockModule from "@/components/stock/StockModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Gestão de Stock | Sistema de Faturação",
  description: "Entrada em stock, transferências, baixas e inventário",
};

export default function StockPage() {
  return <StockModule />;
}
