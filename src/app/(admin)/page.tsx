import type { Metadata } from "next";
import React from "react";
import SalesDashboard from "@/components/dashboard/SalesDashboard";

export const metadata: Metadata = {
  title: "Home",
};

export default function Ecommerce() {
  return <SalesDashboard />;
}
