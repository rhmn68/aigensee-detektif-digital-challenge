import React from 'react';
import { X } from 'lucide-react';
import { requestCloseSimulation } from '../utils/embed';

interface CloseSimulationButtonProps {
  className?: string;
  id?: string;
}

export function CloseSimulationButton({
  className = '',
  id = 'btn-close-simulation',
}: CloseSimulationButtonProps) {
  return (
    <button
      id={id}
      type="button"
      onClick={() => void requestCloseSimulation()}
      aria-label="Tutup Simulasi"
      title="Tutup Simulasi"
      className={`relative group rounded-full card-ui flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FA6E00] focus-visible:ring-offset-2 w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 lg:w-14 lg:h-14 drop-shadow-[0_6px_12px_rgba(56,69,91,0.45)] text-[#38455B] hover:text-[#FA6E00] ${className}`}
    >
      <X className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 stroke-[2.5]" />
    </button>
  );
}
