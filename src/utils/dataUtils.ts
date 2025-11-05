import { useState, useEffect, ReactNode, createContext, useContext, createElement } from 'react';

export interface BaseEntity {
  id: number;
}

export interface DataContextType<T extends BaseEntity> {
  data: T[];
  loading: boolean;
  addItem: (item: Omit<T, 'id'>) => void;
  updateItem: (id: number, item: Partial<T>) => void;
  deleteItem: (id: number) => void;
  undoDelete: () => void;
  canUndo: boolean;
}

export const createDataContext = <T extends BaseEntity>(
  storageKey: string,
  fetchUrl: string,
  transformData?: (data: any) => T[],
  defaultItem?: Partial<T>
) => {
  const useDataContext = (): DataContextType<T> => {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [deletedItem, setDeletedItem] = useState<T | null>(null);

    useEffect(() => {
      const storedData = localStorage.getItem(storageKey);

      if (storedData) {
        setData(JSON.parse(storedData));
        setLoading(false);
      } else {
        fetchInitialData();
      }
    }, []);

    useEffect(() => {
      if (!loading && data.length > 0) {
        localStorage.setItem(storageKey, JSON.stringify(data));
      }
    }, [data, loading]);

    const fetchInitialData = async () => {
      try {
        const response = await fetch(fetchUrl);
        const result = await response.json();
        const items = transformData ? transformData(result) : result;
        setData(items);
        localStorage.setItem(storageKey, JSON.stringify(items));
      } catch (error) {
        console.error(`Failed to fetch initial data for ${storageKey}:`, error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    const addItem = (item: Omit<T, 'id'>) => {
      const maxId = data.length > 0 ? Math.max(...data.map(d => d.id)) : 0;
      const newItem: T = {
        ...item,
        id: maxId + 1,
        ...defaultItem,
      } as T;
      setData(prev => [newItem, ...prev]);
    };

    const updateItem = (id: number, updatedItem: Partial<T>) => {
      setData(prev =>
        prev.map(item =>
          item.id === id ? { ...item, ...updatedItem } : item
        )
      );
    };

    const deleteItem = (id: number) => {
      const item = data.find(d => d.id === id);
      if (item) {
        setDeletedItem(item);
        setData(prev => prev.filter(d => d.id !== id));
      }
    };

    const undoDelete = () => {
      if (deletedItem) {
        setData(prev => [deletedItem, ...prev]);
        setDeletedItem(null);
      }
    };

    return {
      data,
      loading,
      addItem,
      updateItem,
      deleteItem,
      undoDelete,
      canUndo: deletedItem !== null,
    };
  };

  return useDataContext;
};

export const createDataProvider = <T extends BaseEntity>(
  useDataContext: () => DataContextType<T>,
  hookName: string
) => {
  const Context = createContext<DataContextType<T> | undefined>(undefined);

  const useData = () => {
    const context = useContext(Context);
    if (!context) {
      throw new Error(`${hookName} must be used within its Provider`);
    }
    return context;
  };

  const Provider = ({ children }: { children: ReactNode }) => {
    const value = useDataContext();

    return createElement(Context.Provider, { value }, children);
  };

  return { Provider, useData };
};