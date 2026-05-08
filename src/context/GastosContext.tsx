import React, { createContext, useContext, useState } from 'react';

export type Gasto = {
  id: string;
  descricao: string;
  valor: number;
};

type GastosContextType = {
  gastos: Gasto[];
  adicionarGasto: (gasto: Omit<Gasto, 'id'>) => void;
  excluirGasto: (id: string) => void;
};

const GastosContext = createContext<GastosContextType | null>(null);

export function GastosProvider({ children }: { children: React.ReactNode }) {
  const [gastos, setGastos] = useState<Gasto[]>([]);

  const adicionarGasto = (gasto: Omit<Gasto, 'id'>): void => {
    setGastos((prev) => [{ id: Date.now().toString(), ...gasto }, ...prev]);
  };

  const excluirGasto = (id: string): void => {
    setGastos((prev) => prev.filter((g) => g.id !== id));
  };

  return (
    <GastosContext.Provider value={{ gastos, adicionarGasto, excluirGasto }}>
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos(): GastosContextType {
  const context = useContext(GastosContext);
  if (!context) throw new Error('useGastos deve ser usado dentro de GastosProvider');
  return context;
}
