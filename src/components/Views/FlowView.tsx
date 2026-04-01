import { DataContract } from '../../types/contract';
import { motion } from 'motion/react';
import { ArrowRight, Database, Server, ExternalLink, GitBranch, Box } from 'lucide-react';
import { cn } from '../../lib/utils';

interface FlowViewProps {
  contract: DataContract;
}

export function FlowView({ contract }: FlowViewProps) {
  const isIntegration = contract.contract_type === 'integration';
  const isExport = contract.contract_type === 'export';

  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-50 p-12">
      <div className="flex items-center gap-12 max-w-5xl w-full">
        {/* Source */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex-1 p-8 bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center relative"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest">
            Source
          </div>
          <Database className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-bold uppercase tracking-tighter mb-2">
            {isIntegration ? (Object.values(contract.ownership.source_of_truth)[0] || 'Source System') : 'Canonical Model'}
          </h3>
          <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">
            {isIntegration ? 'System of Record' : 'Internal Domain'}
          </p>
        </motion.div>

        {/* Connection */}
        <div className="flex flex-col items-center gap-4 flex-shrink-0">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <motion.div
                key={i}
                animate={{ x: [0, 20, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                className="w-2 h-2 bg-black rounded-full"
              />
            ))}
          </div>
          <div className="px-6 py-3 bg-black text-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Interface</p>
            <p className="text-sm font-bold uppercase">{contract.interface.delivery_mode} / {contract.interface.transport}</p>
            <p className="text-[8px] font-mono mt-1 opacity-70">{contract.interface.frequency}</p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map(i => (
              <motion.div
                key={i}
                animate={{ x: [0, 20, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                className="w-2 h-2 bg-black rounded-full"
              />
            ))}
          </div>
        </div>

        {/* Target */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="flex-1 p-8 bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center relative"
        >
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest">
            Destination
          </div>
          {isExport ? <ExternalLink className="w-12 h-12 mx-auto mb-4 text-gray-300" /> : <Server className="w-12 h-12 mx-auto mb-4 text-gray-300" />}
          <h3 className="text-xl font-bold uppercase tracking-tighter mb-2">
            {contract.metadata.consumers[0] || 'Consumer System'}
          </h3>
          <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">
            {isExport ? 'External Consumer' : 'Target System'}
          </p>
        </motion.div>
      </div>

      {/* Transformation Details */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-full max-w-4xl grid grid-cols-3 gap-6">
        <div className="p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-3 tracking-widest">Data Format</h4>
          <div className="flex items-center gap-3">
            <Box className="w-5 h-5" />
            <span className="text-lg font-bold uppercase">{contract.interface.format}</span>
          </div>
        </div>
        <div className="p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-3 tracking-widest">Quality SLA</h4>
          <div className="flex items-center gap-3">
            <GitBranch className="w-5 h-5" />
            <span className="text-lg font-bold uppercase">{contract.data_quality.freshness}</span>
          </div>
        </div>
        <div className="p-6 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h4 className="text-[10px] font-bold uppercase text-gray-400 mb-3 tracking-widest">Security</h4>
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5" />
            <span className="text-lg font-bold uppercase">{contract.security.classification}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shield(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
