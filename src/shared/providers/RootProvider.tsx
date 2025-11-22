'use client';

import React from 'react';
import { DesignSystemProvider } from './DesignSystemProvider';

interface RootProviderProps {
  children: React.ReactNode;
}

/**
 * RootProvider
 * Композит провайдер для всіх глобальних контекстів
 * Порядок важливий - зовнішні провайдери обгортають внутрішні
 */
export function RootProvider({ children }: RootProviderProps) {
  return (
    <DesignSystemProvider>
      {children}
    </DesignSystemProvider>
  );
}
