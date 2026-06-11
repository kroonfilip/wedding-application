import { useEffect } from 'react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);
  return (
    <div className="fixed top-4 right-4 z-[200]">
      <div className={`
        px-6 py-4 rounded-lg shadow-lg
        ${type === 'success' ? 'bg-green-800' : 'bg-red-700'}
        text-white font-cormorant text-lg
      `}>
        {message}
      </div>
    </div>
  );
}

export default Toast;
