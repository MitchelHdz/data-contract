import { useState } from 'react';
import { motion } from 'motion/react';
import { Info, Shield, Activity, Clock, Settings, User, Users, Download } from 'lucide-react';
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
    <aside className="w-96 border-l border-black flex flex-col bg-white">
      <div className="flex border-b border-black">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex-1 py-4 flex flex-col items-center gap-1 transition-all border-r border-black last:border-r-0",
              activeTab === tab.id ? "bg-black text-white" : "bg-white text-gray-500 hover:bg-gray-50"
            )}
          >
            <tab.icon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {activeTab === 'metadata' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Core Identity</h4>
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500">Purpose</label>
                  <p className="text-sm mt-1 leading-relaxed">{contract.purpose}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-gray-500">Domain</label>
                    <p className="text-sm font-bold mt-1">{contract.metadata.domain}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase text-gray-500">Version</label>
                    <p className="text-sm font-mono mt-1">{contract.metadata.version}</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Ownership</h4>
              <div className="p-4 border border-black rounded-sm bg-gray-50 space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-xs font-bold">{contract.metadata.owner.team}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-xs font-mono">{contract.metadata.owner.contact}</span>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Consumers</h4>
              <div className="flex flex-wrap gap-2">
                {contract.metadata.consumers.map(consumer => (
                  <span key={consumer} className="px-2 py-1 bg-white border border-black text-[10px] font-bold uppercase">
                    {consumer}
                  </span>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'security' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Classification</h4>
              <div className={cn(
                "p-4 border border-black rounded-sm text-center font-bold uppercase tracking-widest",
                contract.security.classification === 'confidential' ? "bg-red-50 text-red-900 border-red-200" : "bg-gray-50"
              )}>
                {contract.security.classification}
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">PII Fields</h4>
              <div className="space-y-2">
                {contract.security.pii_fields.map(field => (
                  <div key={field} className="flex items-center gap-2 p-2 border border-black bg-white text-xs font-mono">
                    <Shield className="w-3 h-3 text-red-500" />
                    {field}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Encryption</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500">In Transit</label>
                  <p className="text-xs font-mono mt-1">{contract.security.encryption.in_transit}</p>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500">At Rest</label>
                  <p className="text-xs font-mono mt-1">{contract.security.encryption.at_rest}</p>
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'quality' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {Object.entries(contract.data_quality).map(([key, value]) => (
              <section key={key}>
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{key}</h4>
                <div className="p-3 border border-black bg-white text-xs font-medium">
                  {value}
                </div>
              </section>
            ))}
          </motion.div>
        )}

        {activeTab === 'ops' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Interface</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 border border-black bg-gray-50">
                  <label className="text-[8px] font-bold uppercase text-gray-400 block mb-1">Mode</label>
                  <span className="text-xs font-bold uppercase">{contract.interface.delivery_mode}</span>
                </div>
                <div className="p-3 border border-black bg-gray-50">
                  <label className="text-[8px] font-bold uppercase text-gray-400 block mb-1">Transport</label>
                  <span className="text-xs font-bold uppercase">{contract.interface.transport}</span>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Policies</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500">Rejection Policy</label>
                  <p className="text-xs mt-1">{contract.operations.rejection_policy}</p>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500">Alerting</label>
                  <p className="text-xs mt-1">{contract.operations.alerting}</p>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </div>

      <div className="p-6 border-t border-black bg-gray-50">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold uppercase text-gray-400">Export Artifact</span>
          <div className="flex gap-2">
            <button 
              onClick={() => handleExport('json')}
              className="text-[10px] font-bold uppercase hover:underline"
            >
              JSON
            </button>
            <button 
              onClick={() => handleExport('yaml')}
              className="text-[10px] font-bold uppercase hover:underline"
            >
              YAML
            </button>
          </div>
        </div>
        <button className="w-full py-2 border border-black bg-white font-bold text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">
          Generate Docs
        </button>
      </div>
    </aside>
  );
}
