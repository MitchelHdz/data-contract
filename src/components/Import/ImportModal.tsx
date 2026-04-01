import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, FileCode, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import Editor from '@monaco-editor/react';
import yaml from 'js-yaml';
import { useContractStore } from '../../store/useContractStore';
import { validateContract } from '../../utils/validator';
import { ValidationResult } from '../../types/contract';
import { cn } from '../../lib/utils';

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ImportModal({ isOpen, onClose }: ImportModalProps) {
  const [content, setContent] = useState('');
  const [format, setFormat] = useState<'json' | 'yaml'>('json');
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const addContract = useContractStore(state => state.addContract);

  const handleValidate = () => {
    try {
      const parsed = format === 'json' ? JSON.parse(content) : yaml.load(content);
      const result = validateContract(parsed);
      setValidation(result);
      return result.errors.length === 0 ? parsed : null;
    } catch (e: any) {
      setValidation({ errors: [`Parsing Error: ${e.message}`], warnings: [] });
      return null;
    }
  };

  const handleImport = () => {
    const parsed = handleValidate();
    if (parsed) {
      addContract(parsed);
      onClose();
      setContent('');
      setValidation(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-5xl h-[80vh] bg-white border-2 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col"
      >
        <div className="flex items-center justify-between p-6 border-b-2 border-black">
          <div className="flex items-center gap-3">
            <Upload className="w-6 h-6" />
            <h2 className="text-2xl font-bold uppercase tracking-tighter">Import Data Contract</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-sm transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Editor Section */}
          <div className="flex-1 flex flex-col border-r-2 border-black">
            <div className="flex border-b-2 border-black">
              <button 
                onClick={() => setFormat('json')}
                className={cn(
                  "px-6 py-3 text-xs font-bold uppercase tracking-widest border-r-2 border-black transition-all",
                  format === 'json' ? "bg-black text-white" : "bg-white hover:bg-gray-50"
                )}
              >
                JSON
              </button>
              <button 
                onClick={() => setFormat('yaml')}
                className={cn(
                  "px-6 py-3 text-xs font-bold uppercase tracking-widest border-r-2 border-black transition-all",
                  format === 'yaml' ? "bg-black text-white" : "bg-white hover:bg-gray-50"
                )}
              >
                YAML
              </button>
            </div>
            <div className="flex-1 bg-gray-50">
              <Editor
                height="100%"
                defaultLanguage={format}
                theme="vs-light"
                value={content}
                onChange={(v) => setContent(v || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 12,
                  fontFamily: 'JetBrains Mono, monospace',
                  scrollBeyondLastLine: false,
                  lineNumbers: 'on',
                  padding: { top: 20 }
                }}
              />
            </div>
          </div>

          {/* Validation Section */}
          <div className="w-80 flex flex-col bg-gray-50">
            <div className="p-4 border-b-2 border-black bg-white">
              <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Validation Results
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {!validation ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 space-y-2">
                  <Info className="w-8 h-8" />
                  <p className="text-[10px] font-bold uppercase">Enter contract data to validate</p>
                </div>
              ) : (
                <>
                  {validation.errors.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Errors ({validation.errors.length})</p>
                      {validation.errors.map((err, i) => (
                        <div key={i} className="p-3 bg-red-50 border border-red-200 text-[10px] font-mono text-red-900 flex gap-2">
                          <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          {err}
                        </div>
                      ))}
                    </div>
                  )}
                  {validation.warnings.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Warnings ({validation.warnings.length})</p>
                      {validation.warnings.map((warn, i) => (
                        <div key={i} className="p-3 bg-amber-50 border border-amber-200 text-[10px] font-mono text-amber-900 flex gap-2">
                          <Info className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          {warn}
                        </div>
                      ))}
                    </div>
                  )}
                  {validation.errors.length === 0 && (
                    <div className="p-4 bg-green-50 border border-green-200 text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto" />
                      <p className="text-[10px] font-bold text-green-900 uppercase">Contract is valid</p>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="p-4 border-t-2 border-black bg-white space-y-2">
              <button 
                onClick={handleValidate}
                className="w-full py-2 border-2 border-black font-bold text-xs uppercase tracking-widest hover:bg-gray-100 transition-all"
              >
                Validate
              </button>
              <button 
                disabled={!validation || validation.errors.length > 0}
                onClick={handleImport}
                className="w-full py-3 bg-black text-white font-bold text-sm uppercase tracking-widest hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Import
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ShieldCheck(props: any) {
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
