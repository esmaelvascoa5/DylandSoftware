import TurnoModule from "@/components/turno/TurnoModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Turno",
};

export default function TurnoPage() {
  return <TurnoModule />;
}
