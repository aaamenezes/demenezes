import type { GapProps, TypeOrTypeByBreakpoint } from '@/types/ui';
import type { ReactElement } from 'react';
import type Item from '../Item';
import type { GridItemProps } from '../Item/types';

export interface GridProps {
  children:
    | ReactElement<GridItemProps, typeof Item>
    | ReactElement<GridItemProps, typeof Item>[];
  className?: string;
  columns?: TypeOrTypeByBreakpoint<number>;
  gap?: GapProps;
  minColumnWidth?: number;
  as?: keyof HTMLElementTagNameMap;
}
