import { render, type RenderOptions } from '@testing-library/react';
import { MemoryRouter, type MemoryRouterProps } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeProvider';
import type { ReactElement, ReactNode } from 'react';

type ProviderOptions = {
  routerProps?: MemoryRouterProps;
  withTheme?: boolean;
};

export function renderWithProviders(
  ui: ReactElement,
  { routerProps, withTheme = false }: ProviderOptions = {},
  options?: RenderOptions,
) {
  let tree: ReactNode = ui;

  if (withTheme) {
    tree = <ThemeProvider>{tree}</ThemeProvider>;
  }

  tree = <MemoryRouter {...routerProps}>{tree}</MemoryRouter>;

  return render(tree, options);
}

export function getFieldByName(name: string): HTMLElement {
  const field = document.querySelector(`[name="${name}"]`);
  if (!field) {
    throw new Error(`Field with name "${name}" was not found`);
  }
  return field as HTMLElement;
}
