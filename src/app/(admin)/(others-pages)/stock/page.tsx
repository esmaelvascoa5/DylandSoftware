import StockModule from "@/components/stock/StockModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Stock",
};
export default function StockPage() {
  return <StockModule />;
}
