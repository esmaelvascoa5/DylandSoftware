import FinancasModule from "@/components/financas/FinancasModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Finanças",
};
export default function FinancasPage() {
  return <FinancasModule />;
}
