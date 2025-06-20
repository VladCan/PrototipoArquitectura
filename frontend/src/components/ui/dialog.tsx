import React, { ReactNode } from "react";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

export const DialogOverlay: React.FC = () => <div className="dialog-overlay pointer-events-none"  />;

export const Dialog: React.FC<DialogProps> = ({ open, onOpenChange, children }) => {
  if (!open) return null;

  return (
    <>
      <DialogOverlay />
      <div className="dialog-container " onClick={() => onOpenChange(false)}>
        <div className="dialog-panel" onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      </div>
    </>
  );
};

export const DialogHeader:  React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="dialog-header">{children}</div>
);
export const DialogTitle:   React.FC<{ children: ReactNode }> = ({ children }) => (
  <h2 className="dialog-title">{children}</h2>
);
export const DialogContent: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="dialog-content">{children}</div>
);
export const DialogFooter:  React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="dialog-footer">{children}</div>
);

/* Placeholders sin cambios */
export const DialogTrigger: React.FC<{ children: ReactNode }> = ({ children }) => <>{children}</>;
export const DialogPortal:  React.FC<{ children: ReactNode }> = ({ children }) => <>{children}</>;
