import FaturasModule from "@/components/documentos/FaturasModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Listagem de Faturas",
};

export default function FaturasPage() {
  return <FaturasModule />;
}
