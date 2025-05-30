// src/components/ui/Dialog.tsx
import React, { ReactNode } from 'react';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

// Overlay transparente con blur opcional
export const DialogOverlay: React.FC = () => (
  <div className=" inset-0 z-40 bg-black bg-opacity-50" />
);

export const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  return (
    <>
      <DialogOverlay />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        onClick={() => onOpenChange(false)}
      >
        <div
          className="bg-white rounded-lg p-6 mx-4 max-w-md w-full"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </>
  );
};

export const DialogHeader: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="mb-4">
    {children}
  </div>
);

export const DialogTitle: React.FC<{ children: ReactNode }> = ({ children }) => (
  <h2 className="text-2xl font-bold text-green-600">
    {children}
  </h2>
);

export const DialogContent: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="mt-2">
    {children}
  </div>
);

export const DialogFooter: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="mt-6 text-right flex justify-end gap-2">
    {children}
  </div>
);

export const DialogTrigger: React.FC<{ children: ReactNode }> = ({ children }) => (
  <>{children}</>
);

export const DialogPortal: React.FC<{ children: ReactNode }> = ({ children }) => (
  <>{children}</>
);
