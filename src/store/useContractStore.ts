import { create } from 'zustand';
import { DataContract, ContractType } from '../types/contract';
import { SAMPLES } from '../data/samples';

interface ContractState {
  contracts: DataContract[];
  selectedContractId: string | null;
  filterType: ContractType | 'all';
  viewMode: 'graph' | 'schema' | 'flow' | 'rules';
  
  // Actions
  setContracts: (contracts: DataContract[]) => void;
  addContract: (contract: DataContract) => void;
  selectContract: (id: string | null) => void;
  setFilterType: (type: ContractType | 'all') => void;
  setViewMode: (mode: 'graph' | 'schema' | 'flow' | 'rules') => void;
  
  // Selectors
  getSelectedContract: () => DataContract | undefined;
  getFilteredContracts: () => DataContract[];
}

export const useContractStore = create<ContractState>((set, get) => ({
  contracts: SAMPLES,
  selectedContractId: SAMPLES[0].metadata.contract_id,
  filterType: 'all',
  viewMode: 'graph',

  setContracts: (contracts) => set({ contracts }),
  addContract: (contract) => set((state) => ({ 
    contracts: [...state.contracts, contract],
    selectedContractId: contract.metadata.contract_id 
  })),
  selectContract: (id) => set({ selectedContractId: id }),
  setFilterType: (type) => set({ filterType: type }),
  setViewMode: (mode) => set({ viewMode: mode }),

  getSelectedContract: () => {
    const { contracts, selectedContractId } = get();
    return contracts.find(c => c.metadata.contract_id === selectedContractId);
  },

  getFilteredContracts: () => {
    const { contracts, filterType } = get();
    if (filterType === 'all') return contracts;
    return contracts.filter(c => c.contract_type === filterType);
  }
}));
