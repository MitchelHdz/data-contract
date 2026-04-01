import ReactFlow, { 
  Background, 
  Controls, 
  Node, 
  Edge,
  MarkerType,
  Handle,
  Position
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

    contract.entities.forEach((entity, index) => {
      nodes.push({
        id: entity.name,
        type: 'entity',
        data: { 
          label: entity.name, 
          description: entity.description 
        },
        position: { x: 250 * (index % 3), y: 150 * Math.floor(index / 3) },
      });

      entity.relationships.forEach((rel) => {
        edges.push({
          id: `${entity.name}-${rel.target}`,
          source: entity.name,
          target: rel.target,
          label: rel.type.replace(/_/g, ' '),
          labelStyle: { fontSize: 8, fontWeight: 'bold', textTransform: 'uppercase' },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#000',
          },
          style: { stroke: '#000', strokeWidth: 2 },
        });
      });
    });

    return { nodes, edges };
  }, [contract]);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50"
      >
        <Background color="#000" gap={20} size={1} />
        <Controls className="border-2 border-black shadow-none bg-white" />
      </ReactFlow>
    </div>
  );
}
