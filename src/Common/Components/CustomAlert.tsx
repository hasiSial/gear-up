import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { createContext, useContext, useState, type ReactNode } from 'react';

type AlertDialogOptions = {
  title: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  customLogo?: ReactNode;
  logoClasses?: string;
  classNames?: {
    content?: string;
    title?: string;
    description?: string;
    cancelButton?: string;
    confirmButton?: string;
  };
};

type AlertDialogContextType = {
  showDialog: (options: AlertDialogOptions) => void;
};

const AlertDialogContext = createContext<AlertDialogContextType | null>(null);

export const useCustomAlert = () => {
  const context = useContext(AlertDialogContext);
  if (!context) {
    throw new Error('useCustomAlert must be used within AlertDialogProvider');
  }
  return context.showDialog;
};

export const AlertDialogProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<AlertDialogOptions | null>(null);

  const showDialog = (opts: AlertDialogOptions) => {
    setOptions(opts);
    setOpen(true);
  };

  const handleConfirm = () => {
    options?.onConfirm?.();
    setOpen(false);
  };

  const handleCancel = () => {
    options?.onCancel?.();
    setOpen(false);
  };

  return (
    <AlertDialogContext.Provider value={{ showDialog }}>
      {children}

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogOverlay className="bg-black-40" />
        <AlertDialogContent className={cn('w-[90%] bg-text-800 border border-text-500 p-4 !rounded-3xl', options?.classNames?.content)}>
          <AlertDialogHeader>
            <AlertDialogTitle className={options?.classNames?.title}>
              <div className="flex items-center justify-between gap-2">
                <div className="gap-2 flex items-center">
                  {options?.customLogo && (
                    <div className={`bg-error-950 h-10 w-10 flex justify-center items-center rounded-full ${options?.logoClasses}`}>{options.customLogo}</div>
                  )}
                  <span className="text-textLight-25 font-bold text-xl xl:text-2xl">{options?.title}</span>
                </div>
                <span onClick={handleCancel} className="cursor-pointer w-5 h-5 py-2 bg-text-25 flex items-center justify-center rounded-full text-text-800">
                  <X className="text-text-800" size={16} />
                </span>
              </div>
            </AlertDialogTitle>
            {options?.description && (
              <AlertDialogDescription className={cn('text-text-25 text-sm font-medium', options?.classNames?.description)}>{options.description}</AlertDialogDescription>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className={options?.classNames?.cancelButton} onClick={handleCancel}>
              {options?.cancelText || 'Cancel'}
            </AlertDialogCancel>
            <AlertDialogAction className={options?.classNames?.confirmButton} onClick={handleConfirm}>
              {options?.confirmText || 'Confirm'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AlertDialogContext.Provider>
  );
};
