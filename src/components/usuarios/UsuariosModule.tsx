"use client";

import { useState } from "react";
import { Camera, Save, Mail, Phone, Eye, EyeOff, Lock } from "lucide-react";

interface UserProfile {
  nome: string;
  email: string;
  telefone: string;
  morada: string;
  cargo: string;
  foto?: string;
}

export default function PerfilUsuario() {
  const [profile, setProfile] = useState<UserProfile>({
    nome: "Dyland Software",
    email: "dylandsoftware@gmail.com",
    telefone: "912 345 678",
    morada: "Zango, 3, Icolo e Bengo",
    cargo: "Adminstrador",
    foto: "/images/user/dyland.jpg",
  });

  const [passwordData, setPasswordData] = useState({
    senhaAtual: "",
    novaSenha: "",
    confirmarSenha: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    atual: false,
    nova: false,
    confirmar: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSaving(false);
    setIsEditing(false);
    alert("Perfil atualizado com sucesso!");
  };

  const handleChangePassword = async () => {
    if (passwordData.novaSenha !== passwordData.confirmarSenha) {
      alert("As senhas não coincidem!");
      return;
    }
    if (passwordData.novaSenha.length < 8) {
      alert("A nova senha deve ter pelo menos 8 caracteres!");
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 600));
    alert("Senha alterada com sucesso!");
    setPasswordData({ senhaAtual: "", novaSenha: "", confirmarSenha: "" });
    setIsPasswordModalOpen(false);
  };

  const resetPasswordForm = () => {
    setPasswordData({ senhaAtual: "", novaSenha: "", confirmarSenha: "" });
    setShowPasswords({ atual: false, nova: false, confirmar: false });
    setIsPasswordModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - Foto e Info Básica */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center sticky top-8">
              <div className="relative mx-auto w-40 h-40">
                <img
                  src={profile.foto}
                  alt="Foto de perfil"
                  className="w-40 h-40 rounded-full object-cover border-4 border-slate-200 shadow-lg"
                />
                <button className="absolute bottom-2 right-2 bg-gradient-to-br from-[#2178df] to-[#1e66d4] hover:from-[#2d82e8] hover:to-[#2178df] text-white p-3 rounded-full shadow-lg transition-all transform hover:scale-110">
                  <Camera size={20} />
                </button>
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900">{profile.nome}</h2>
              <p className="text-slate-600 font-semibold mt-1">{profile.cargo}</p>

              <div className="mt-8 pt-6 border-t border-slate-200 text-left space-y-4 text-sm">
                <div className="flex items-center gap-3 text-slate-600 hover:text-slate-900 transition-colors">
                  <Mail size={18} className="text-slate-400" />
                  <span className="truncate">{profile.email}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 hover:text-slate-900 transition-colors">
                  <Phone size={18} className="text-slate-400" />
                  <span>{profile.telefone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Informações Pessoais */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
              <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <h3 className="text-2xl font-bold text-slate-900">Informações Pessoais</h3>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className={`px-6 py-2 text-sm font-semibold rounded-full transition-all transform hover:scale-105 ${
                      isEditing
                        ? "bg-slate-200 text-slate-800 hover:bg-slate-300"
                        : "bg-gradient-to-r from-[#2178df] to-[#1e66d4] text-white hover:from-[#2d82e8] hover:to-[#2178df] shadow-lg"
                    }`}
                  >
                    {isEditing ? "Cancelar" : "Editar"}
                  </button>

                  <button
                    onClick={() => setIsPasswordModalOpen(true)}
                    className="flex items-center gap-2 px-6 py-2 text-sm font-semibold rounded-full bg-white border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 transition-all"
                  >
                    <Lock size={18} />
                    Alterar Senha
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nome Completo</label>
                  <input
                    type="text"
                    name="nome"
                    value={profile.nome}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cargo</label>
                  <input
                    type="text"
                    name="cargo"
                    value={profile.cargo}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Telefone</label>
                  <input
                    type="tel"
                    name="telefone"
                    value={profile.telefone}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Morada</label>
                  <textarea
                    name="morada"
                    value={profile.morada}
                    onChange={handleInputChange}
                    disabled={!isEditing}
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500 disabled:bg-slate-100 disabled:text-slate-600 disabled:cursor-not-allowed resize-y transition-all"
                  />
                </div>
              </div>

              {isEditing && (
                <button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="mt-8 w-full bg-gradient-to-r from-[#2178df] to-[#1e66d4] hover:from-[#2d82e8] hover:to-[#2178df] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <Save size={20} />
                  {isSaving ? "A guardar..." : "Guardar Alterações"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MODAL ALTERAR SENHA ==================== */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-9">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                  <Lock className="text-slate-700" size={28} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Alterar Senha</h3>
                  <p className="text-slate-500">Mantenha sua conta protegida</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Senha Atual</label>
                  <div className="relative">
                    <input
                      type={showPasswords.atual ? "text" : "password"}
                      name="senhaAtual"
                      value={passwordData.senhaAtual}
                      onChange={handlePasswordChange}
                      className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords(prev => ({ ...prev, atual: !prev.atual }))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPasswords.atual ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nova Senha</label>
                  <div className="relative">
                    <input
                      type={showPasswords.nova ? "text" : "password"}
                      name="novaSenha"
                      value={passwordData.novaSenha}
                      onChange={handlePasswordChange}
                      className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords(prev => ({ ...prev, nova: !prev.nova }))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPasswords.nova ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Confirmar Nova Senha</label>
                  <div className="relative">
                    <input
                      type={showPasswords.confirmar ? "text" : "password"}
                      name="confirmarSenha"
                      value={passwordData.confirmarSenha}
                      onChange={handlePasswordChange}
                      className="w-full px-4 py-3 pr-12 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-500 focus:border-slate-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords(prev => ({ ...prev, confirmar: !prev.confirmar }))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPasswords.confirmar ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 px-8 py-6 flex gap-3 bg-slate-50">
              <button
                onClick={resetPasswordForm}
                className="flex-1 py-3.5 text-sm font-semibold border border-slate-300 rounded-2xl hover:bg-slate-100 transition"
              >
                Cancelar
              </button>
              <button
                onClick={handleChangePassword}
                className="flex-1 py-3.5 bg-gradient-to-r from-[#2178df] to-[#1e66d4] hover:from-[#2d82e8] hover:to-[#2178df] text-white font-semibold rounded-2xl transition"
              >
                Alterar Senha
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}