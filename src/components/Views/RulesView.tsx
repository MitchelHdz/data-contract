import { DataContract } from '../../types/contract';
import { ShieldAlert, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface RulesViewProps {
  contract: DataContract;
}

export function RulesView({ contract }: RulesViewProps) {
  return (
    <div className="w-full h-full overflow-auto p-12 bg-gray-50/30">
      <div className="max-w-4xl mx-auto space-y-12 pb-24">
        <header className="flex items-end justify-between border-b-4 border-black pb-8">
          <div>
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.4em] block mb-2">Governance Engine</span>
            <h3 className="text-4xl font-black uppercase tracking-tighter">Business Logic</h3>
            <p className="text-gray-500 font-bold mt-2">Explicit invariants and field-level validation constraints.</p>
          </div>
          <div className="px-6 py-3 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]">
            {contract.business_rules?.length || 0} Registered
          </div>
        </header>

        <div className="grid gap-6">
          {contract.business_rules?.map((rule, i) => (
            <div 
              key={rule.id} 
              className="p-8 bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex gap-8 items-start group hover:-translate-x-1 hover:-translate-y-1 transition-all"
            >
              <div className="w-14 h-14 bg-black text-white border-2 border-black flex flex-col items-center justify-center flex-shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                <span className="text-[8px] font-black uppercase opacity-60">Rule</span>
                <span className="text-xl font-black font-mono leading-none">{(i + 1).toString().padStart(2, '0')}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[11px] font-black font-mono text-black uppercase tracking-widest bg-gray-100 px-2 py-0.5 border border-gray-200">{rule.id}</span>
                  <div className="h-[2px] flex-1 bg-gray-100" />
                  <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-green-600">
                    <CheckCircle2 className="w-3 h-3" /> Active State
                  </span>
                </div>
                <p className="text-xl font-bold leading-tight text-gray-900 break-words line-clamp-4 hover:line-clamp-none cursor-default transition-all">{rule.rule}</p>
                <div className="mt-8 pt-6 border-t border-gray-100 flex gap-6">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    Structural
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    Enforced
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {(!contract.business_rules || contract.business_rules.length === 0) && (
          <div className="p-20 border-4 border-black border-dashed rounded-sm text-center bg-white space-y-4">
            <ShieldAlert className="w-16 h-16 text-gray-200 mx-auto" />
            <h4 className="text-2xl font-black uppercase tracking-widest">No Active Rules</h4>
            <p className="text-gray-500 font-medium max-w-sm mx-auto italic">This contract relies solely on structural schema validation without custom business invariants.</p>
          </div>
        )}

        <section className="pt-16">
          <h4 className="text-[10px] font-black uppercase text-gray-300 tracking-[0.5em] mb-8 text-center">Runtime Policies</h4>
          <div className="grid grid-cols-2 gap-8">
            <div className="p-8 bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
              <AlertTriangle className="absolute -right-4 -bottom-4 w-24 h-24 text-amber-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-500 text-white border-2 border-black rounded-sm">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <h5 className="text-[11px] font-black uppercase tracking-[0.2em]">Rejection Strategy</h5>
              </div>
              <p className="text-sm font-bold text-gray-700 leading-relaxed italic relative z-10">{contract.operations.rejection_policy}</p>
            </div>
            <div className="p-8 bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
              <ShieldAlert className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-blue-600 text-white border-2 border-black rounded-sm">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h5 className="text-[11px] font-black uppercase tracking-[0.2em]">Validation Engine</h5>
              </div>
              <p className="text-sm font-bold text-gray-700 leading-relaxed italic relative z-10">{contract.operations.validation}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
