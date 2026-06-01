import { useState } from 'react';
import { ShieldCheck, Info, AlertTriangle, LayoutDashboard, Search } from 'lucide-react';
import { SearchForm } from './components/SearchForm';
import { ResultsView } from './components/ResultsView';
import { DashboardView } from './components/DashboardView';
import { Verba } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'search'>('dashboard');
  const [results, setResults] = useState<Verba[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = async (params: { nome: string; cargo: string; cidade: string; ano?: string }) => {
    setIsLoading(true);
    setHasSearched(true);
    setResults([]);
    setErrorMsg('');
    
    try {
      const response = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setResults(data.results || []);
      } else {
        setErrorMsg(data.error || 'Ocorreu um erro ao consultar as verbas.');
      }
    } catch (e) {
      setErrorMsg('Erro de conexão ao acessar os dados locais.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col text-slate-800 print:bg-white">
      {/* Header Institucional */}
      <header className="bg-[#002776] border-b-4 border-[#009b3a] py-6 px-6 lg:px-8 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-[#fedf00] flex items-center justify-center rounded-sm">
              <ShieldCheck className="w-6 h-6 text-[#fedf00]" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tight uppercase">Fiscaliza <span className="text-[#fedf00]">Brasil</span></h1>
              <p className="text-xs text-[#009b3a] tracking-widest uppercase font-bold">Sistema Nacional de Transparência</p>
            </div>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0 font-bold uppercase text-sm tracking-wider">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${activeTab === 'dashboard' ? 'bg-[#fedf00] text-[#002776]' : 'text-white hover:bg-white/10'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Painel Nacional
            </button>
            <button 
              onClick={() => setActiveTab('search')}
              className={`flex items-center gap-2 px-4 py-2 rounded-sm transition-colors ${activeTab === 'search' ? 'bg-[#fedf00] text-[#002776]' : 'text-white hover:bg-white/10'}`}
            >
              <Search className="w-4 h-4" />
              Pesquisar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow px-6 lg:px-8 py-10 print:py-0">
        <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
          
          {activeTab === 'dashboard' && (
            <DashboardView />
          )}

          {activeTab === 'search' && (
            <div className="space-y-8 zoom-in-95 duration-300 print:space-y-4">
              <div className="text-center max-w-2xl mx-auto mb-10 print:hidden">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Consulte o destino das verbas</h2>
                <p className="text-slate-500">O maior motor de busca de dados públicos. Rastreia verbas parlamentares conectando-se diretamente a APIs governamentais, sem processamento de IA.</p>
              </div>

              <div className="print:hidden">
                <SearchForm onSearch={handleSearch} isLoading={isLoading} />
              </div>
              
              {hasSearched && !isLoading && errorMsg && (
                <div className="text-center mt-12 p-6 bg-white rounded-xl shadow-sm border-l-4 border-l-red-500 max-w-lg mx-auto print:hidden">
                  <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-900">Erro na Consulta</h3>
                  <p className="text-sm text-slate-600 mt-2">{errorMsg}</p>
                </div>
              )}

              {hasSearched && !isLoading && !errorMsg && results.length > 0 && (
                <>
                  <div className="hidden print:block text-center mb-8 border-b pb-4">
                    <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">RELATÓRIO FISCALIZA BRASIL</h1>
                    <p className="text-sm text-slate-500">Documento Oficial de Transparência Pública</p>
                    <p className="text-xs text-slate-400 mt-1">Gerado em: {new Date().toLocaleDateString('pt-BR')} às {new Date().toLocaleTimeString('pt-BR')}</p>
                  </div>
                  <ResultsView results={results} />
                </>
              )}

              {hasSearched && !isLoading && !errorMsg && results.length === 0 && (
                <div className="text-center mt-12 p-8 bg-white rounded-xl shadow-sm border border-slate-200 max-w-lg mx-auto print:hidden">
                  <Info className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-900">Nenhum registro localizado</h3>
                  <p className="text-sm text-slate-500 mt-2">
                    Não localizamos despesas ativas ou emendas indexadas para os termos de busca atuais, nem no nosso banco estruturado, nem na API ao vivo da Câmara dos Deputados no momento. Tente utilizar nomes mais simples ou apenas o primeiro nome do parlamentar.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-10 mt-auto px-6 border-t-[8px] border-[#009b3a] print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <ShieldCheck className="w-5 h-5 text-[#fedf00]" />
            <span className="font-bold text-white uppercase tracking-wider">Fiscaliza Brasil</span>
          </div>
          <div className="text-center md:text-right space-y-1">
            <p>Sistema indexador de alta velocidade com cache distribuído. Zero IA.</p>
            <p className="text-xs">Dados oficiais conectados via APIs REST (Portal Transparência Gov.br, Dados Abertos Câmara e Senado).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
