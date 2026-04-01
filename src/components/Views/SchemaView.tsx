import { DataContract } from '../../types/contract';
import { cn } from '../../lib/utils';
import { Shield, AlertCircle, Key, Lock } from 'lucide-react';

interface SchemaViewProps {
  contract: DataContract;
}

export function SchemaView({ contract }: SchemaViewProps) {
  return (
    <div className="w-full h-full overflow-auto p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        <div className="p-6 border-b-2 border-black bg-white flex items-center justify-between">
          <h3 className="text-xl font-bold uppercase tracking-tighter">Schema Definition</h3>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-100 border border-red-300 rounded-sm" />
              <span className="text-[10px] font-bold uppercase text-gray-500">PII Field</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded-sm" />
              <span className="text-[10px] font-bold uppercase text-gray-500">Primary Key</span>
            </div>
          </div>
        </div>
        
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b-2 border-black">
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black">Field Name</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black">Type</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black">Required</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest border-r border-black">Description</th>
              <th className="p-4 text-[10px] font-bold uppercase tracking-widest">Constraints</th>
            </tr>
          </thead>
          <tbody>
            {contract.schema.fields.map((field, i) => {
              const isPII = contract.security.pii_fields.includes(field.name);
              const isPK = contract.interface.primary_key.includes(field.name);

              return (
                <tr key={field.name} className={cn(
                  "border-b border-black last:border-b-0 hover:bg-gray-50 transition-colors",
                  isPII && "bg-red-50/30",
                  isPK && "bg-blue-50/30"
                )}>
                  <td className="p-4 border-r border-black">
                    <div className="flex items-center gap-2">
                      {isPK && <Key className="w-3 h-3 text-blue-600" />}
                      {isPII && <Shield className="w-3 h-3 text-red-500" />}
                      <span className="font-mono text-xs font-bold">{field.name}</span>
                    </div>
                  </td>
                  <td className="p-4 border-r border-black">
                    <span className="px-2 py-0.5 bg-gray-100 border border-black text-[10px] font-bold uppercase rounded-sm">
                      {field.type}
                    </span>
                  </td>
                  <td className="p-4 border-r border-black">
                    {field.required ? (
                      <span className="text-[10px] font-bold text-green-600 uppercase">Yes</span>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-400 uppercase">No</span>
                    )}
                  </td>
                  <td className="p-4 border-r border-black">
                    <p className="text-xs text-gray-600 leading-tight">{field.description}</p>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {field.nullable && (
                        <span className="px-1.5 py-0.5 bg-white border border-black text-[8px] font-bold uppercase">Nullable</span>
                      )}
                      {field.allowed_values?.map(val => (
                        <span key={val} className="px-1.5 py-0.5 bg-white border border-black text-[8px] font-bold uppercase">Enum: {val}</span>
                      ))}
                      {field.constraints?.map(c => (
                        <span key={c} className="px-1.5 py-0.5 bg-white border border-black text-[8px] font-bold uppercase">{c}</span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
