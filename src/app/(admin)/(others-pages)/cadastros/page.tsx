import CadastrosModule from "@/components/cadastros/CadastrosModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Cadastro",
};
export default function CadastrosPage() {
  return <CadastrosModule />;
}
