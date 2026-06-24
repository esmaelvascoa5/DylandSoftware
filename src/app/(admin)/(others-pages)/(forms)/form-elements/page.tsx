import CadastrosModule from "@/components/cadastros/CadastrosModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Cadastros | Sistema de Faturação",
  description: "Gestão de entidades, armazém, finanças e outros cadastros",
};

export default function CadastrosPage() {
  return <CadastrosModule />;
}
