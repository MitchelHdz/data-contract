import ReactFlow, { 
  Background, 
  Controls, 
  Node, 
  Edge,
  MarkerType,
  Handle,
  Position,
  BackgroundVariant
} from 'reactflow';
import 'reactflow/dist/style.css';
import { DataContract } from '../../types/contract';
import { useMemo } from 'react';

interface GraphViewProps {
  contract: DataContract;
}

const CustomNode = ({ data }: any) => (
  <div className="px-6 py-4 bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-w-[180px]">
    <Handle type="target" position={Position.Top} className="w-2 h-2 bg-black border-none" />
    <div className="flex items-center gap-2 mb-2">
      <div className="w-2 h-2 bg-black rounded-full" />
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Entity</span>
    </div>
    <h4 className="font-bold text-sm uppercase tracking-tight">{data.label}</h4>
    <p className="text-[10px] text-gray-500 mt-1 leading-tight">{data.description}</p>
    <Handle type="source" position={Position.Bottom} className="w-2 h-2 bg-black border-none" />
  </div>
);

const nodeTypes = {
  entity: CustomNode,
};

export function GraphView({ contract }: GraphViewProps) {
  const { nodes, edges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    const entityNames = contract.entities?.map(e => e.name) || [];

    contract.entities?.forEach((entity, index) => {
      nodes.push({
        id: entity.name,
        type: 'entity',
        data: { 
          label: entity.name, 
          description: entity.description 
        },
        position: { x: 350 * (index % 2), y: 250 * Math.floor(index / 2) },
      });

      entity.relationships?.forEach((rel, rIndex) => {
        let target = '';
        let label = '';

        if (typeof rel === 'string') {
          // Heuristic: find which entity name mentioned in the string
          target = entityNames.find(name => rel.includes(name)) || '';
          label = rel;
        } else {
          target = rel.target;
          label = rel.type?.replace(/_/g, ' ') || 'RELATES TO';
        }

        if (target && entityNames.includes(target)) {
          edges.push({
            id: `${entity.name}-${target}-${rIndex}`,
            source: entity.name,
            target: target,
            label: label,
            labelStyle: { fontSize: 7, fontWeight: '800', textTransform: 'uppercase', fill: '#666' },
            labelBgPadding: [4, 2],
            labelBgBorderRadius: 2,
            labelBgStyle: { fill: '#fff', fillOpacity: 0.9, stroke: '#eee' },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: '#000',
              width: 20,
              height: 20,
            },
            style: { stroke: '#000', strokeWidth: 2.5 },
            animated: true,
          });
        }
      });
    });

    return { nodes, edges };
  }, [contract]);

  return (
    <div className="w-full h-full bg-gray-50/30">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        className="bg-transparent"
        minZoom={0.2}
      >
        <Background color="#ccc" gap={25} size={1} variant={BackgroundVariant.Lines} />
        <Controls className="border-2 border-black shadow-none bg-white p-1" />
      </ReactFlow>
    </div>
  );
}
