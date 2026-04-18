import { Fragment, useMemo } from 'react';
import { DataContract } from '../../types/contract';
import { cn } from '../../lib/utils';
import { Shield, AlertCircle, Key, Lock } from 'lucide-react';

interface SchemaViewProps {
  contract: DataContract;
}

export function SchemaView({ contract }: SchemaViewProps) {
  // Group fields by their prefix (namespace)
  const groupedFields = useMemo(() => {
    const groups: Record<string, typeof contract.schema.fields> = {};
    contract.schema.fields?.forEach(field => {
      const parts = field.name.split('.');
      const groupName = parts.length > 1 ? parts[0] : 'Root';
      if (!groups[groupName]) groups[groupName] = [];
      groups[groupName].push(field);
    });
    return groups;
  }, [contract.schema.fields]);

  return (
    <div className="w-full h-full overflow-auto p-8 bg-gray-50/50">
      <div className="max-w-6xl mx-auto space-y-8 pb-20">
        <header className="flex items-center justify-between bg-white p-6 border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tighter">Schema Definition</h3>
            <p className="text-gray-500 font-medium text-sm mt-1">Total {contract.schema.fields?.length || 0} fields across {Object.keys(groupedFields).length} namespaces.</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-100 border-2 border-red-400 rounded-sm" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">PII Field</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-100 border-2 border-blue-400 rounded-sm" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Primary Key</span>
            </div>
          </div>
        </header>

        <div className="bg-white border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black text-white">
                <th className="p-5 text-[11px] font-black uppercase tracking-[0.2em] border-r border-white/20">Field Identity</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-[0.2em] border-r border-white/20">Data Type</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-[0.2em] border-r border-white/20">Spec</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-[0.2em] border-r border-white/20">Definition</th>
                <th className="p-5 text-[11px] font-black uppercase tracking-[0.2em]">Metadata</th>
              </tr>
            </thead>
            <tbody>
              {(Object.entries(groupedFields) as [string, typeof contract.schema.fields][]).map(([groupName, fields], groupIndex) => (
                <Fragment key={groupName}>
                  {groupName !== 'Root' && (
                    <tr className="bg-gray-100/80 border-y-2 border-black">
                      <td colSpan={5} className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <span className="px-2 py-0.5 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-sm">Namespace</span>
                          <span className="text-sm font-black uppercase tracking-tight">{groupName}</span>
                        </div>
                      </td>
                    </tr>
                  )}
                  {fields.map((field) => {
                    const isPII = contract.security.pii_fields?.includes(field.name);
                    const isPK = contract.interface.primary_key?.includes(field.name);
                    const displayName = groupName !== 'Root' ? field.name.split('.').slice(1).join('.') : field.name;

                    return (
                      <tr key={field.name} className={cn(
                        "border-b border-gray-200 last:border-b-0 hover:bg-gray-50/80 transition-all",
                        isPII && "bg-red-50/40",
                        isPK && "bg-blue-50/40"
                      )}>
                        <td className="p-5 border-r border-gray-200">
                          <div className="flex items-center gap-3">
                            <div className="flex flex-col gap-1">
                              {isPK && <div className="flex items-center gap-1 text-[8px] font-black text-blue-600 uppercase border border-blue-200 bg-blue-50 px-1 inline-block w-fit">Primary Key</div>}
                              {isPII && <div className="flex items-center gap-1 text-[8px] font-black text-red-600 uppercase border border-red-200 bg-red-50 px-1 inline-block w-fit">PII</div>}
                              <div className="flex items-center gap-2">
                                <span className={cn(
                                  "font-mono text-sm font-bold tracking-tight",
                                  groupName !== 'Root' ? "text-gray-900 ml-4" : "text-black"
                                )}>
                                  {displayName}
                                </span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-5 border-r border-gray-200">
                          <span className="px-3 py-1 bg-white border-2 border-black text-[10px] font-black uppercase tracking-widest rounded-sm">
                            {field.type}
                          </span>
                        </td>
                        <td className="p-5 border-r border-gray-200">
                          <div className="flex flex-col gap-1">
                            <span className={cn(
                              "text-[10px] font-bold uppercase",
                              field.required ? "text-green-600" : "text-gray-400"
                            )}>
                              {field.required ? '◆ Required' : '◇ Optional'}
                            </span>
                            <span className={cn(
                              "text-[10px] font-bold uppercase",
                              field.nullable ? "text-amber-600" : "text-gray-400"
                            )}>
                              {field.nullable ? '≈ Nullable' : 'ø Not Null'}
                            </span>
                          </div>
                        </td>
                        <td className="p-5 border-r border-gray-200 min-w-[300px]">
                          <p className="text-sm text-gray-600 font-medium leading-relaxed">{field.description}</p>
                        </td>
                        <td className="p-5">
                          <div className="flex flex-wrap gap-2">
                            {field.allowed_values?.map(val => (
                              <span key={val} className="px-2 py-0.5 bg-gray-100 border border-gray-300 text-[9px] font-bold text-gray-700 uppercase rounded-sm">
                                VAL: {val}
                              </span>
                            ))}
                            {field.constraints?.map(c => (
                              <span key={c} className="px-2 py-0.5 bg-black text-white text-[9px] font-bold uppercase rounded-sm">
                                {c}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
