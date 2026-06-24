import DocumentosModule from "@/components/documentos/DocumentosModule";
import { Metadata } from "next";
import React from "react";
export const metadata: Metadata = {
  title: "Documentos",
};
export default function DocumentosPage() {
  return <DocumentosModule />;
}
