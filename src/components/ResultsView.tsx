import { Building2, Calendar, MapPin, User, FileText, Activity, AlertOctagon, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { Verba } from '../types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function ResultsView({ results }: { results: Verba[] }) {
  if (results.length === 0) {
    return null;
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pago':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Empenhado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Liquidado':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Aguardando':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Suspenso':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const handlePrintPDF = async () => {
    try {
      const doc = new jsPDF('landscape');
      
      doc.setFontSize(22);
      doc.setTextColor(0, 39, 118); // Azul Brasil
      doc.text('Relatório Oficial - Fiscaliza Brasil', 14, 22);
      
      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`Gerado em: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}`, 14, 30);
      doc.text(`Total de registros indexados nesta consulta: ${results.length}`, 14, 36);

      const tableData = results.map(r => [
        r.politico?.nome || 'N/I',
        r.politico?.partido || 'N/I',
        r.destino?.cidade || 'N/I',
        r.destino?.entidade || 'N/I',
        r.detalhes?.finalidade || 'N/I',
        formatCurrency(r.destino?.valor || 0),
        r.detalhes?.situacao || 'N/I'
      ]);

      autoTable(doc, {
        startY: 45,
        head: [['Político', 'Partido', 'Destino', 'Entidade Beneficiada', 'Finalidade', 'Valor', 'Situação']],
        body: tableData,
        theme: 'grid',
        headStyles: { fillColor: [0, 155, 58], textColor: 255, fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [248, 250, 252] },
        styles: { fontSize: 8, cellPadding: 3, textColor: [15, 23, 42] },
        columnStyles: {
          4: { cellWidth: 50 }, // Finalidade pode ser grande
          5: { fontStyle: 'bold', halign: 'right', textColor: [0, 0, 0] }
        }
      });

      doc.save('Fiscaliza_Brasil_Relatorio.pdf');
    } catch (e) {
      console.error("PDF generation failed:", e);
      alert("Houve um erro ao gerar o arquivo PDF. Tente novamente.");
    }
  };

  return (
    <div id="report-pdf-content" className="w-full max-w-5xl mx-auto mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white sm:bg-transparent">
      <h3 className="text-xl font-bold text-slate-900 text-center uppercase tracking-wider pt-4 sm:pt-0">Resultados ({results.length} indexados)</h3>
      <p className="text-center text-sm text-slate-500 mb-6">Extração validada de APIs Públicas. Processamento local + Cache ativo.</p>

      {results.some(r => r.id.toString().startsWith('camara-')) && (
        <div className="bg-sky-50 border border-sky-200 text-sky-800 rounded-lg p-4 mb-8 text-sm flex gap-3 text-center md:text-left shadow-sm">
          <Activity className="w-5 h-5 flex-shrink-0 mt-0.5 text-sky-600" />
          <div>
            <strong>Fonte em Tempo Real (Câmara dos Deputados):</strong> Detectamos que partes destes dados não existiam no banco local, portanto o sistema varreu os Dados Abertos da Câmara automaticamente. Os dados de Cota Parlamentar / Emendas foram baixados, normalizados e indexados no nosso cache para as próximas consultas serem instantâneas.
          </div>
        </div>
      )}

      <div className="space-y-6">
        {results.map((verba, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            key={verba.id || String(index)}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              
              {/* CARD 1: Político */}
              <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{verba.politico?.cargo || 'Político'}</p>
                    <h4 className="text-lg font-bold text-slate-900">{verba.politico?.nome || 'Não Registrado'}</h4>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-sm bg-slate-100 text-xs font-bold text-slate-700 w-fit">
                    {verba.politico?.partido || 'S/P'}
                  </span>
                </div>
              </div>

              {/* CARD 2: Destino */}
              <div className="p-6 md:p-8 flex flex-col justify-center space-y-5 bg-slate-50">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <MapPin className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Destino</span>
                  </div>
                  <p className="text-lg font-bold text-slate-900">{verba.destino?.cidade || 'Não Informado'}</p>
                </div>
                
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Building2 className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Entidade Beneficiada</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700">{verba.destino?.entidade || 'Não Registrada'}</p>
                </div>
              </div>

              {/* CARD 3: Detalhes e Valores */}
              <div className="p-6 md:p-8 flex flex-col justify-center space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-slate-500">
                      <FileText className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Tipo de Verba</span>
                    </div>
                    <p className="text-sm text-slate-900 font-medium">{verba.detalhes?.tipo || 'Não Informado'}</p>
                  </div>
                  
                  <div className="text-right flex flex-col items-end gap-1">
                    {verba.detalhes?.data_emissao ? (
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-600 rounded-sm text-xs font-bold ring-1 ring-slate-200">
                        <Calendar className="w-3 h-3" /> {verba.detalhes.data_emissao}
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-slate-900 text-amber-500 rounded-sm text-xs font-bold">{verba.destino?.ano || 'N/A'}</span>
                    )}
                  </div>
                </div>

                {verba.detalhes?.finalidade && (
                  <div className="space-y-1 py-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Finalidade / Objeto</span>
                    <p className="text-sm text-slate-700 italic border-l-2 border-amber-500 pl-2">
                      "{verba.detalhes.finalidade}"
                    </p>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-200">
                  <div className="flex justify-between items-end gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Valor Registrado</p>
                      <p className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight">{formatCurrency(verba.destino?.valor || 0)}</p>
                    </div>
                    <div className={`px-3 py-1.5 rounded-sm text-xs font-bold border ${getStatusColor(verba.detalhes?.situacao || 'Desconhecido')} flex items-center space-x-1`}>
                      <Activity className="w-3.5 h-3.5" />
                      <span>{verba.detalhes?.situacao || 'Desconhecido'}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4 pt-8 pb-4 print:hidden" id="print-action-btn">
        <button 
          onClick={handlePrintPDF}
          className="flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-bold transition-colors shadow-sm"
        >
          <Printer className="w-5 h-5 text-amber-500" />
          <span>Baixar PDF (Gravar)</span>
        </button>
        <button 
          onClick={() => window.print()}
          className="flex items-center justify-center space-x-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-lg font-bold transition-colors shadow-sm"
        >
          <FileText className="w-5 h-5 text-slate-500" />
          <span>Imprimir Tela</span>
        </button>
      </div>
    </div>
  );
}
