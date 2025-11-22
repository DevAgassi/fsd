'use client';

import React from 'react';
import { Toaster } from 'sonner';

interface DesignSystemProviderProps {
  children: React.ReactNode;
}

/**
 * DesignSystemProvider
 * Централізований провайдер для всіх UI провайдерів
 * Включає: Sonner для notifications
 */
export function DesignSystemProvider({ children }: DesignSystemProviderProps) {
  return (
    <>
      {children}
      <Toaster position="bottom-right" richColors />
    </>
  );
}
