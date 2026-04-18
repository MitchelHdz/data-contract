import { useState } from 'react';
import { motion } from 'motion/react';
import { Info, Shield, Activity, Clock, Settings, User, Users, Download, Lock, ChevronRight } from 'lucide-react';
import yaml from 'js-yaml';
import { DataContract } from '../../types/contract';
import { cn, downloadFile } from '../../lib/utils';

interface InspectorProps {
  contract: DataContract;
}

export function Inspector({ contract }: InspectorProps) {
  const [activeTab, setActiveTab] = useState<'metadata' | 'security' | 'quality' | 'ops'>('metadata');

  const handleExport = (format: 'json' | 'yaml') => {
    const content = format === 'json' 
      ? JSON.stringify(contract, null, 2) 
      : yaml.dump(contract);
    const fileName = `${contract.metadata.contract_id}.${format}`;
    const contentType = format === 'json' ? 'application/json' : 'text/yaml';
    downloadFile(content, fileName, contentType);
  };

  const tabs = [
    { id: 'metadata', icon: Info, label: 'Meta' },
    { id: 'security', icon: Shield, label: 'Security' },
    { id: 'quality', icon: Activity, label: 'Quality' },
    { id: 'ops', icon: Settings, label: 'Ops' },
  ];

  return (
    <aside className="w-[420px] border-l-2 border-black flex flex-col bg-white">
      <div className="flex border-b-2 border-black bg-gray-50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 py-5 flex flex-col items-center gap-1.5 transition-all border-r-2 border-black last:border-r-0 group",
              activeTab === tab.id ? "bg-black text-white" : "bg-white text-gray-400 hover:bg-gray-100/50"
            )}
          >
            <tab.icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", activeTab === tab.id ? "text-white" : "text-gray-400")} />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar overflow-x-hidden">
        {activeTab === 'metadata' && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Strategic Purpose</h4>
              <div className="p-5 border-2 border-black bg-gray-50/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-1 opacity-10">
                  <Info className="w-12 h-12" />
                </div>
                <p className="text-sm font-bold leading-relaxed text-black/80 italic">"{contract.purpose}"</p>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Accountability</h4>
              <div className="space-y-3">
                <div className="p-4 border-2 border-black bg-white flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-default">
                  <div className="p-2 bg-black rounded-sm shrink-0">
                    <Users className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <label className="text-[8px] font-black uppercase text-gray-400 tracking-tighter block mb-1 font-mono">Owner Team</label>
                    <p className="text-xs font-black uppercase tracking-tight break-words">{contract.metadata.owner.team}</p>
                  </div>
                </div>
                <div className="p-4 border-2 border-black bg-white flex items-start gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-default">
                  <div className="p-2 bg-gray-100 rounded-sm shrink-0">
                    <User className="w-4 h-4 text-black" />
                  </div>
                  <div className="min-w-0">
                    <label className="text-[8px] font-black uppercase text-gray-400 tracking-tighter block mb-1 font-mono">Point of Contact</label>
                    <p className="text-xs font-bold leading-tight text-gray-600 break-words">{contract.metadata.owner.contact}</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Authorization Scope</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-[9px] font-black uppercase text-gray-500 mb-2 block font-mono">Authorized Consumers</label>
                  <div className="flex flex-wrap gap-2">
                    {contract.metadata.consumers?.map(consumer => (
                      <span key={consumer} className="px-3 py-1.5 bg-black text-white text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-black border-2 border-black transition-all cursor-default">
                        {consumer}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'security' && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Risk Classification</h4>
              <div className={cn(
                "p-6 border-2 border-black text-center font-black uppercase tracking-[0.4em] text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
                contract.security.classification === 'confidential' ? "bg-red-500 text-white border-red-900" : "bg-black text-white"
              )}>
                {contract.security.classification}
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Sensitive Data Inventory</h4>
              <div className="grid gap-2">
                {contract.security.pii_fields?.map(field => (
                  <div key={field} className="flex items-center justify-between p-3 border-2 border-black bg-white group hover:bg-gray-50 transition-colors cursor-default">
                    <div className="flex items-center gap-3">
                      <Lock className="w-3.5 h-3.5 text-red-500" />
                      <span className="text-xs font-black font-mono tracking-tight">{field}</span>
                    </div>
                    <span className="text-[8px] font-black text-gray-200 uppercase opacity-0 group-hover:opacity-100 transition-opacity">PHI Guarded</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Privacy Architecture</h4>
              <div className="p-5 border-2 border-black bg-gray-50 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-3 h-3 text-gray-400" />
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">In Transit</label>
                  </div>
                  <p className="text-xs font-bold font-mono text-black leading-relaxed italic">{contract.security.encryption.in_transit}</p>
                </div>
                <div className="pt-4 border-t-2 border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-3 h-3 text-gray-400" />
                    <label className="text-[9px] font-black uppercase text-gray-400 tracking-widest">At Rest</label>
                  </div>
                  <p className="text-xs font-bold font-mono text-black leading-relaxed italic">{contract.security.encryption.at_rest}</p>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'quality' && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {Object.entries(contract.data_quality).map(([key, value]) => (
              <section key={key}>
                <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-3">{key}</h4>
                <div className="p-5 border-2 border-black bg-white group relative hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all cursor-default overflow-hidden">
                  <span className="absolute -right-4 -bottom-4 text-4xl font-black text-gray-50 uppercase tracking-tighter pointer-events-none select-none">
                    {key}
                  </span>
                  <p className="text-xs font-black uppercase tracking-tight relative z-10">{value}</p>
                </div>
              </section>
            ))}
          </motion.div>
        )}

        {activeTab === 'ops' && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
             <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Operational Stack</h4>
              <div className="grid gap-3">
                <div className="p-5 border-2 border-black bg-black text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <label className="text-[8px] font-black uppercase opacity-60 block mb-1 font-mono">Delivery Protocol</label>
                  <span className="text-sm font-black uppercase tracking-widest break-words block">{(contract.interface.delivery_mode as any)}</span>
                </div>
                <div className="p-5 border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <label className="text-[8px] font-black uppercase text-gray-400 block mb-1 font-mono">Transport Layer</label>
                  <span className="text-sm font-black uppercase tracking-widest leading-none block">{contract.interface.transport}</span>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.3em] mb-4">Governance Policies</h4>
              <div className="space-y-4">
                <div className="p-5 border-2 border-black bg-gray-50/50">
                  <label className="text-[9px] font-black uppercase text-gray-400 mb-2 block font-mono">Validation Logic</label>
                  <p className="text-xs font-bold text-gray-700 leading-relaxed italic">{contract.operations.validation}</p>
                </div>
                <div className="p-5 border-2 border-black bg-gray-50/50">
                  <label className="text-[9px] font-black uppercase text-gray-400 mb-2 block font-mono">Rejection Policy</label>
                  <p className="text-xs font-bold text-gray-700 leading-relaxed italic">{contract.operations.rejection_policy}</p>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </div>

      <div className="p-8 border-t-2 border-black bg-gray-50">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">Export Spec</span>
          <div className="flex gap-4">
            <button 
              onClick={() => handleExport('json')}
              className="text-[11px] font-black uppercase hover:text-red-600 transition-colors"
            >
              JSON
            </button>
            <div className="w-[1.5px] h-3 bg-black/10" />
            <button 
              onClick={() => handleExport('yaml')}
              className="text-[11px] font-black uppercase hover:text-red-600 transition-colors"
            >
              YAML
            </button>
          </div>
        </div>
        <button className="group relative w-full overflow-hidden border-2 border-black bg-black py-4 px-8 text-white transition-all hover:bg-white hover:text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none active:translate-x-1 active:translate-y-1">
          <span className="relative z-10 text-xs font-black uppercase tracking-[0.3em]">Generate SDK Artifacts</span>
        </button>
      </div>
    </aside>
  );
}
