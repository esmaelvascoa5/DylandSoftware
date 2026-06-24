import UsuariosModule from "@/components/usuarios/UsuariosModule";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Perfil",
};

export default function UsuariosPage() {
  return <UsuariosModule />;
}
