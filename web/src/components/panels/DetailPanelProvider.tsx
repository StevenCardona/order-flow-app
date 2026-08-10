import * as React from 'react';

import { DetailPanel } from '@/components/panels/DetailPanel';

type DetailPanelContextValue = {
  open: boolean;
  openDetail: (content: React.ReactNode) => void;
  closeDetail: () => void;
  setOpen: (open: boolean) => void;
};

const DetailPanelContext = React.createContext<DetailPanelContextValue | null>(null);

export function useDetailPanel() {
  const context = React.useContext(DetailPanelContext);
  if (!context) {
    throw new Error('useDetailPanel must be used within a DetailPanelProvider.');
  }
  return context;
}

export function DetailPanelProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [content, setContent] = React.useState<React.ReactNode>(null);

  const openDetail = React.useCallback((next: React.ReactNode) => {
    setContent(next);
    setOpen(true);
  }, []);

  const closeDetail = React.useCallback(() => {
    setOpen(false);
  }, []);

  const handleOpenChange = React.useCallback((next: boolean) => {
    setOpen(next);
    if (!next) {
      setContent(null);
    }
  }, []);

  const value = React.useMemo(
    () => ({
      open,
      openDetail,
      closeDetail,
      setOpen: handleOpenChange,
    }),
    [open, openDetail, closeDetail, handleOpenChange],
  );

  return (
    <DetailPanelContext.Provider value={value}>
      {children}
      <DetailPanel open={open} onOpenChange={handleOpenChange}>
        {content}
      </DetailPanel>
    </DetailPanelContext.Provider>
  );
}
