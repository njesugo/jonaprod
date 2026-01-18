'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { CalendarModal } from '@/components/ui/CalendarModal';

interface CalendarContextType {
  openCalendar: () => void;
  closeCalendar: () => void;
  isOpen: boolean;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

export function CalendarProvider({ children, calLink = "jonaprod" }: { children: ReactNode; calLink?: string }) {
  const [isOpen, setIsOpen] = useState(false);

  const openCalendar = () => setIsOpen(true);
  const closeCalendar = () => setIsOpen(false);

  return (
    <CalendarContext.Provider value={{ openCalendar, closeCalendar, isOpen }}>
      {children}
      <CalendarModal isOpen={isOpen} onClose={closeCalendar} calLink={calLink} />
    </CalendarContext.Provider>
  );
}

export function useCalendar() {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
}
