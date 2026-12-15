import { useGridContext } from '../context';
import type { GridItemProps } from './types';

function Item({ children }: GridItemProps) {
  const { itemTag: Tag } = useGridContext();

  return <Tag>{children}</Tag>;
}

Item.displayName = 'Grid.Item';

export default Item;
