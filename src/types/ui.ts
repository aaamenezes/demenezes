export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl';

export type Spacing =
  | 'none'
  | 'xxxs'
  | 'xxs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | 'xxl'
  | 'xxxl';

export type TypeByBreakpoint<T> = Record<Breakpoint, T>;
export type TypeOrTypeByBreakpoint<T> = T | Partial<TypeByBreakpoint<T>>;

export type GapProps = TypeOrTypeByBreakpoint<Spacing>;
export type GapByBreakpoint = TypeByBreakpoint<Spacing>;
