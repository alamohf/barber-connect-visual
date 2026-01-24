import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CustomStyle, HaircutStyle, BeardStyle } from '@/types/barber';
import { haircutStyles as defaultHaircutStyles, beardStyles as defaultBeardStyles } from '@/data/barberData';

type CustomStyleType = 'haircut' | 'beard' | 'fadeType';

interface CustomStylesContextType {
  customStyles: CustomStyle[];
  getHaircutStyles: () => HaircutStyle[];
  getBeardStyles: () => BeardStyle[];
  getFadeTypeCustom: (id: string) => { name: string; imageData?: string } | null;
  updateStyle: (id: string, type: CustomStyleType, name: string, imageData?: string) => void;
  resetStyle: (id: string, type: CustomStyleType) => void;
}

const CustomStylesContext = createContext<CustomStylesContextType | undefined>(undefined);

const STORAGE_KEY = 'barber-custom-styles';

export function CustomStylesProvider({ children }: { children: React.ReactNode }) {
  const [customStyles, setCustomStyles] = useState<CustomStyle[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customStyles));
  }, [customStyles]);

  const updateStyle = useCallback((id: string, type: CustomStyleType, name: string, imageData?: string) => {
    setCustomStyles(prev => {
      const existingIndex = prev.findIndex(s => s.originalId === id && s.type === type);
      const newStyle: CustomStyle = {
        id: `custom-${id}`,
        name,
        imageData,
        originalId: id,
        type,
      };

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = newStyle;
        return updated;
      }
      return [...prev, newStyle];
    });
  }, []);

  const resetStyle = useCallback((id: string, type: CustomStyleType) => {
    setCustomStyles(prev => prev.filter(s => !(s.originalId === id && s.type === type)));
  }, []);

  const getFadeTypeCustom = useCallback((id: string): { name: string; imageData?: string } | null => {
    const custom = customStyles.find(c => c.originalId === id && c.type === 'fadeType');
    if (custom) {
      return { name: custom.name, imageData: custom.imageData };
    }
    return null;
  }, [customStyles]);

  const getHaircutStyles = useCallback((): HaircutStyle[] => {
    return defaultHaircutStyles.map(style => {
      const custom = customStyles.find(c => c.originalId === style.id && c.type === 'haircut');
      if (custom) {
        return {
          ...style,
          name: custom.name,
          imageData: custom.imageData,
        };
      }
      return style;
    });
  }, [customStyles]);

  const getBeardStyles = useCallback((): BeardStyle[] => {
    return defaultBeardStyles.map(style => {
      const custom = customStyles.find(c => c.originalId === style.id && c.type === 'beard');
      if (custom) {
        return {
          ...style,
          name: custom.name,
          imageData: custom.imageData,
        };
      }
      return style;
    });
  }, [customStyles]);

  return (
    <CustomStylesContext.Provider value={{
      customStyles,
      getHaircutStyles,
      getBeardStyles,
      getFadeTypeCustom,
      updateStyle,
      resetStyle,
    }}>
      {children}
    </CustomStylesContext.Provider>
  );
}

export function useCustomStyles() {
  const context = useContext(CustomStylesContext);
  if (!context) {
    throw new Error('useCustomStyles must be used within a CustomStylesProvider');
  }
  return context;
}
