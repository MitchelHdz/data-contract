import { DataContract } from '../../types/contract';
import { ShieldAlert, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface RulesViewProps {
  contract: DataContract;
}

export function RulesView({ contract }: RulesViewProps) {
  return (
    <div className="w-full h-full overflow-auto p-12 bg-gray-50">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h3 className="text-3xl font-bold uppercase tracking-tighter">Business Rules</h3>
            <p className="text-gray-500 font-medium mt-1">Invariants and validation logic for this contract.</p>
          </div>
          <div className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-widest">
            {contract.business_rules.length} Rules Defined
          </div>
        </header>

        <div className="grid gap-4">
          {contract.business_rules.map((rule, i) => (
            <div 
              key={rule.id} 
              className="p-6 bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex gap-6 items-start group hover:-translate-x-1 hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 bg-gray-100 border border-black flex items-center justify-center flex-shrink-0 group-hover:bg-black group-hover:text-white transition-colors">
                <span className="text-sm font-bold font-mono">0{i + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest">{rule.id}</span>
                  <div className="h-px flex-1 bg-gray-100" />
                  <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[8px] font-bold uppercase border border-green-200 rounded-sm">Active</span>
                </div>
                <p className="text-lg font-bold leading-tight">{rule.rule}</p>
                <div className="mt-4 flex gap-4">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
                    <CheckCircle2 className="w-3 h-3" /> Validation
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-gray-500">
                    <FileText className="w-3 h-3" /> Documentation
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {contract.business_rules.length === 0 && (
          <div className="p-12 border-2 border-black border-dashed rounded-sm text-center bg-white">
            <ShieldAlert className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <h4 className="text-xl font-bold uppercase">No Rules Defined</h4>
            <p className="text-gray-500 text-sm mt-2">This contract currently has no explicit business rules or invariants.</p>
          </div>
        )}

        <section className="pt-12 border-t-2 border-black border-dashed">
          <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest mb-6">Operational Policies</h4>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white border-2 border-black">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <h5 className="text-xs font-bold uppercase tracking-widest">Rejection Policy</h5>
              </div>
              <p className="text-sm font-medium">{contract.operations.rejection_policy}</p>
            </div>
            <div className="p-6 bg-white border-2 border-black">
              <div className="flex items-center gap-2 mb-4">
                <ShieldAlert className="w-4 h-4 text-blue-500" />
                <h5 className="text-xs font-bold uppercase tracking-widest">Validation Mode</h5>
              </div>
              <p className="text-sm font-medium">{contract.operations.validation}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
