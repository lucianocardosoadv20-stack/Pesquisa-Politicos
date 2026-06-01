import React from 'react';
import { Search, MapPin, User, Clock, Building2 } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchFormProps {
  onSearch: (params: { nome: string; cargo: string; cidade: string; ano: string; entidade: string }) => void;
  isLoading: boolean;
}

export function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSearch({
      nome: formData.get('nome') as string,
      cargo: formData.get('cargo') as string,
      cidade: formData.get('cidade') as string,
      ano: formData.get('ano') as string,
      entidade: formData.get('entidade') as string,
    });
  };

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit} 
      className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-8 space-y-6 max-w-4xl mx-auto border border-slate-200"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label htmlFor="nome" className="block text-sm font-medium text-slate-700">
            Nome do Político
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              name="nome"
              id="nome"
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-colors"
              placeholder="Ex: João da Silva"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="cargo" className="block text-sm font-medium text-slate-700">
            Cargo Político
          </label>
          <div className="relative">
            <select
              name="cargo"
              id="cargo"
              className="block w-full pl-3 pr-10 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-colors appearance-none"
            >
              <option value="">Qualquer cargo</option>
              <option value="Vereador">Vereador</option>
              <option value="Deputado Estadual">Deputado Estadual</option>
              <option value="Deputado Federal">Deputado Federal</option>
              <option value="Senador">Senador</option>
              <option value="Prefeito">Prefeito</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="cidade" className="block text-sm font-medium text-slate-700">
            Cidade
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              name="cidade"
              id="cidade"
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-colors"
              placeholder="Ex: São Paulo"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="ano" className="block text-sm font-medium text-slate-700">
            Ano da Verba / Despesa
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Clock className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              name="ano"
              id="ano"
              min="2000"
              max="2100"
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-colors"
              placeholder="Ex: 2023"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="entidade" className="block text-sm font-medium text-slate-700">
            Entidade (ONG, OSC, Filantrópica)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Building2 className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              name="entidade"
              id="entidade"
              className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-slate-50 transition-colors"
              placeholder="Ex: APAE, Associação, Hospital..."
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full md:w-auto px-8 py-4 bg-[#fedf00] hover:bg-[#e6c900] text-[#002776] font-bold rounded-xl shadow-lg shadow-[#fedf00]/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#fedf00] transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide"
        >
          {isLoading ? (
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
              <Clock className="w-5 h-5" />
            </motion.div>
          ) : (
            <Search className="w-5 h-5" />
          )}
          <span>{isLoading ? 'Consultando...' : 'CONSULTAR VERBAS'}</span>
        </button>
      </div>
    </motion.form>
  );
}
