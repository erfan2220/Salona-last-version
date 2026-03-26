import { cn } from '@/utils/cn';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';

interface ModalProps {
  children: React.ReactNode;
  footer?: React.ReactNode;
  isOpen?: boolean;
  title?: string;
  description?: string;
  onClose?: () => void;
  closeOnOutsideClick?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  position?: 'center' | 'top';
}
const sizes_classNames = Object.freeze({
  sm: 'max-w-sm',
  md: 'max-w-2xl',
  lg: 'max-w-4xl',
  xl: 'max-w-6xl',
});
export const Modal: React.FC<ModalProps> = ({
  children,
  footer,
  isOpen,
  title,
  description,
  onClose,
  closeOnOutsideClick = true,
  size = 'md',
  className,
  position = 'center',
}: ModalProps) => {
  return (
    <Dialog modal open={isOpen} onOpenChange={onClose}>
      <DialogContent
        onInteractOutside={(e) => {
          if (!closeOnOutsideClick) e.preventDefault();
        }}
        className={cn(
          sizes_classNames[size],
          position === 'top' &&
            'top-0 translate-y-5 md:top-[50%] md:translate-y-[-50%]',
          className,
        )}
        aria-describedby={undefined}
      >
        {(title || description) && (
          <DialogHeader dir="rtl">
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
        )}
        {children}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
};
