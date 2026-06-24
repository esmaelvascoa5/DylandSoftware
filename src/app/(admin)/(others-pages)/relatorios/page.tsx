import RelatoriosModule from "@/components/relatorios/RelatoriosModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Relatorio",
};
export default function RelatoriosPage() {
  return <RelatoriosModule />;
}
