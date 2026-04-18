/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Database, 
  ArrowRightLeft, 
  ExternalLink, 
  LayoutGrid, 
  Table, 
  GitBranch, 
  ShieldCheck, 
  ChevronRight,
  Download
} from 'lucide-react';
import yaml from 'js-yaml';
import { useContractStore } from './store/useContractStore';
import { ContractType } from './types/contract';
import { cn, downloadFile } from './lib/utils';
import { GraphView } from './components/Views/GraphView';
import { SchemaView } from './components/Views/SchemaView';
import { FlowView } from './components/Views/FlowView';
import { RulesView } from './components/Views/RulesView';
import { Inspector } from './components/Layout/Inspector';
import { ImportModal } from './components/Import/ImportModal';

export default function App() {
  const { 
    contracts,
    selectedContractId, 
    filterType, 
    viewMode,
    selectContract,
    setFilterType,
    setViewMode,
    getFilteredContracts,
    getSelectedContract
  } = useContractStore();

  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleExportAll = (format: 'json' | 'yaml') => {
    const content = format === 'json' 
      ? JSON.stringify(contracts, null, 2) 
      : yaml.dump(contracts);
    const fileName = `all_contracts_${new Date().toISOString().split('T')[0]}.${format}`;
    const contentType = format === 'json' ? 'application/json' : 'text/yaml';
    downloadFile(content, fileName, contentType);
  };

  const filteredContracts = getFilteredContracts().filter(c => 
    c.metadata.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.metadata.contract_id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedContract = getSelectedContract();

  const getTypeColor = (type: ContractType) => {
    switch (type) {
      case 'canonical': return 'bg-gray-100 text-gray-900 border-gray-300';
      case 'integration': return 'bg-blue-50 text-blue-900 border-blue-200';
      case 'export': return 'bg-green-50 text-green-900 border-green-200';
    }
  };

  const getTypeIcon = (type: ContractType) => {
    switch (type) {
      case 'canonical': return <Database className="w-4 h-4" />;
      case 'integration': return <ArrowRightLeft className="w-4 h-4" />;
      case 'export': return <ExternalLink className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex h-screen bg-white font-sans text-black overflow-hidden">
      {/* Sidebar */}
      <aside className="w-80 border-r border-black flex flex-col bg-gray-50">
        <div className="p-6 border-b border-black bg-white">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-black flex items-center justify-center rounded-sm">
              <GitBranch className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tighter uppercase">Contract Studio</h1>
          </div>

          <button 
            onClick={() => setIsImportModalOpen(true)}
            className="w-full py-3 bg-black text-white flex items-center justify-center gap-2 font-bold hover:bg-gray-800 transition-colors uppercase text-sm tracking-widest mb-2"
          >
            <Plus className="w-4 h-4" /> Import Contract
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => handleExportAll('json')}
              className="py-2 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-1"
            >
              <Download className="w-3 h-3" /> All JSON
            </button>
            <button 
              onClick={() => handleExportAll('yaml')}
              className="py-2 border border-black text-[10px] font-bold uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-1"
            >
              <Download className="w-3 h-3" /> All YAML
            </button>
          </div>
        </div>

        <div className="p-4 space-y-4 flex-1 overflow-y-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search contracts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-black text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
            />
          </div>

          <div className="flex gap-1">
            {(['all', 'canonical', 'integration', 'export'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={cn(
                  "px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border border-black transition-all",
                  filterType === type ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-4">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Contracts ({filteredContracts.length})</p>
            {filteredContracts.map(contract => (
              <button
                key={contract.metadata.contract_id}
                onClick={() => selectContract(contract.metadata.contract_id)}
                className={cn(
                  "w-full p-5 text-left border-2 border-black transition-all group relative",
                  selectedContractId === contract.metadata.contract_id 
                    ? "bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] -translate-x-1 -translate-y-1" 
                    : "bg-white hover:bg-gray-100/50"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={cn(
                    "text-[9px] font-black px-2 py-0.5 border-2 rounded-sm uppercase tracking-widest",
                    getTypeColor(contract.contract_type)
                  )}>
                    {contract.contract_type}
                  </span>
                  <span className="text-[9px] font-black font-mono text-gray-400">v{contract.metadata.version}</span>
                </div>
                <h3 className="font-black text-sm leading-tight pr-4 break-words">{contract.metadata.name}</h3>
                <p className="text-[9px] text-gray-500 font-bold font-mono mt-2 uppercase tracking-wide opacity-60 truncate">{contract.metadata.contract_id}</p>
                
                {selectedContractId === contract.metadata.contract_id && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-white">
        {selectedContract ? (
          <>
            {/* Toolbar */}
            <header className="h-20 border-b-2 border-black flex items-center justify-between px-8 bg-white z-10">
              <div className="flex items-center gap-6 min-w-0">
                <div className={cn("p-2.5 border-2 border-black rounded-sm shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]", getTypeColor(selectedContract.contract_type))}>
                  {getTypeIcon(selectedContract.contract_type)}
                </div>
                <div className="min-w-0">
                  <h2 className="font-black text-xl leading-none truncate tracking-tight uppercase">{selectedContract.metadata.name}</h2>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] font-black font-mono text-gray-500 uppercase tracking-widest bg-gray-100 px-1.5 py-0.5 border border-gray-200">
                      {selectedContract.metadata.domain}
                    </span>
                    <span className="text-[10px] font-black font-mono text-green-600 uppercase tracking-widest bg-green-50 px-1.5 py-0.5 border border-green-200">
                      {selectedContract.metadata.status}
                    </span>
                    <span className="text-[10px] font-black font-mono text-gray-400 uppercase tracking-widest">
                      ID: {selectedContract.metadata.contract_id}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex border-2 border-black p-1.5 bg-gray-50 rounded-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                {[
                  { id: 'graph', icon: LayoutGrid, label: 'Graph' },
                  { id: 'schema', icon: Table, label: 'Schema' },
                  { id: 'flow', icon: ArrowRightLeft, label: 'Flow' },
                  { id: 'rules', icon: ShieldCheck, label: 'Rules' },
                ].map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as any)}
                    className={cn(
                      "flex items-center gap-2 px-6 py-2 text-[11px] font-black uppercase tracking-[0.1em] transition-all",
                      viewMode === mode.id 
                        ? "bg-black text-white shadow-md scale-105 z-10" 
                        : "text-gray-400 hover:text-black hover:bg-gray-100"
                    )}
                  >
                    <mode.icon className="w-4 h-4" />
                    {mode.label}
                  </button>
                ))}
              </div>
            </header>

            {/* Canvas */}
            <div className="flex-1 relative overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full"
                >
                  {viewMode === 'graph' && <GraphView contract={selectedContract} />}
                  {viewMode === 'schema' && <SchemaView contract={selectedContract} />}
                  {viewMode === 'flow' && <FlowView contract={selectedContract} />}
                  {viewMode === 'rules' && <RulesView contract={selectedContract} />}
                </motion.div>
              </AnimatePresence>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 border-2 border-black border-dashed rounded-full flex items-center justify-center mb-6">
              <Database className="w-10 h-10 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No Contract Selected</h2>
            <p className="text-gray-500 max-w-md">Select a contract from the sidebar or import a new one to get started with the Data Contract Studio.</p>
          </div>
        )}
      </main>

      {/* Inspector */}
      {selectedContract && <Inspector contract={selectedContract} />}

      {/* Modals */}
      <ImportModal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} />
    </div>
  );
}
