import UsuariosModule from "@/components/usuarios/UsuariosModule";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Usuario",
};
export default function UsuariosPage() {
  return <UsuariosModule />;
}
