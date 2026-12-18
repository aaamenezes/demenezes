import type { DatoBlock } from '@/types/post';
import type { StructuredTextGraphQlResponse } from 'react-datocms';

export interface TextBoxProps {
  content: StructuredTextGraphQlResponse<DatoBlock>;
}
