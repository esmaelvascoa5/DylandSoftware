"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Settings, CheckCircle2, Cpu, BarChart3 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.setItem("isLoggedIn", "true");
      router.push("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-[#f8fafc]">
      
      {/* COLUNA ESQUERDA: Boas-vindas e Informações do Sistema */}
      <div className="w-full md:w-[45%] lg:w-[40%] bg-white p-8 sm:p-12 md:p-16 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4da4ff] via-[#9bd0ff] to-[#0056cc]" />
        
        {/* Identidade Superior com Logótipo em Imagem */}
        <div className="flex items-center gap-3">
          <img 
            src="/images/logo.png" 
            alt="Dyland Software Logo" 
            className="w-9 h-9 object-contain"
          />
          <span className="text-lg font-black text-slate-800 tracking-tight uppercase">Dyland Software</span>
        </div>

        {/* Bloco de Mensagem Principal */}
        <div className="my-auto py-12 md:py-0 space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
              Bem-vindo ao seu <span className="text-[#1b77f2]">Painel de Gestão</span>
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Simplifique a faturação, monitorize o seu stock em tempo real e impulsione o crescimento do seu negócio numa única plataforma integrada.
            </p>
          </div>

          {/* Lista de Recursos/Destaques */}
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 bg-blue-50 p-1 rounded-md text-[#1b77f2]">
                <BarChart3 size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Faturação Avançada</h4>
                <p className="text-xs text-slate-500">Emita documentos certificados em poucos segundos e sem complicações.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 bg-blue-50 p-1 rounded-md text-[#1b77f2]">
                <Cpu size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Automação Inteligente</h4>
                <p className="text-xs text-slate-500">Relatórios automáticos e sincronização em nuvem em tempo real.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 bg-green-50 p-1 rounded-md text-emerald-600">
                <CheckCircle2 size={16} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Conformidade Legal</h4>
                <p className="text-xs text-slate-500">Sistema totalmente atualizado de acordo com as regras fiscais vigentes.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:block" />
      </div>

      {/* COLUNA DIREITA: Área de Login com fundo azul integrado */}
      <div 
        className="w-full md:w-[55%] lg:w-[60%] flex items-center justify-center p-6 sm:p-12 relative overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #4da4ff 0%, #3593ff 35%, #9bd0ff 55%, #1b77f2 75%, #0056cc 100%)"
        }}
      >
        {/* Linha/Brilho sedoso extra */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-gradient-to-tr from-transparent via-white to-transparent" />

        {/* CONTAINER DA LETRA "D" */}
        <div 
          className="w-full max-w-[440px] aspect-[1/1] rounded-l-[24px] rounded-r-[50%] p-1.5 shadow-[0_30px_70px_rgba(0,0,0,0.35)] relative z-10 flex items-center justify-start overflow-hidden border border-white/40"
          style={{
            background: "linear-gradient(145deg, #4da4ff 0%, #3593ff 35%, #9bd0ff 55%, #1b77f2 75%, #0056cc 100%)"
          }}
        >
          {/* Miolo Interno do "D" (O elemento com a letra "S" foi removido daqui) */}
          <div className="w-[78%] h-[84%] bg-[#edf5fd] rounded-l-[16px] rounded-r-[45%] ml-[11%] flex flex-col items-center justify-center px-6 sm:px-10 relative shadow-inner">
            
            <h3 className="text-xl font-extrabold text-slate-800 tracking-tight mb-4 uppercase text-center">
              Login
            </h3>

            <form onSubmit={handleLogin} className="w-full max-w-[240px] flex flex-col items-center gap-3">
              
              {/* Campo Usuário */}
              <div className="w-full relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Digite o seu email"
                  className="w-full h-10 rounded-md bg-[#b8d7ff]/60 border-none px-4 text-xs font-medium text-slate-800 placeholder-slate-500 outline-none focus:bg-[#b8d7ff]/80 transition-all text-center"
                />
              </div>

              {/* Campo Senha */}
              <div className="w-full relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite a sua senha"
                  className="w-full h-10 rounded-md bg-[#b8d7ff]/60 border-none px-4 text-xs font-medium text-slate-800 placeholder-slate-500 outline-none focus:bg-[#b8d7ff]/80 transition-all text-center"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-500 hover:text-slate-700 transition"
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>

              {/* Recuperar Senha */}
              <a href="#" className="text-[10px] font-bold text-slate-600 hover:underline transition-all mt-0.5">
                Recuperar Senha
              </a>

              {/* Botão Entrar */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-10 bg-gradient-to-r from-[#217bf4] to-[#6bb3fa] text-white font-bold rounded-full flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] mt-2 text-xs uppercase tracking-wider border border-white/20"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "ENTRAR"
                )}
              </button>

              {/* Ícone de Configurações */}
              <button type="button" className="mt-1 text-slate-700 hover:text-slate-900 transition">
                <Settings size={18} className="animate-[spin_16s_linear_infinite]" />
              </button>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}