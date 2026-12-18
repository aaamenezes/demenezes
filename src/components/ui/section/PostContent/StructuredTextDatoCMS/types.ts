import type { DatoBlock } from '@/types/post';
import type { StructuredTextGraphQlResponse } from 'react-datocms';

export interface StructuredTextDatoCMSProps {
  data: StructuredTextGraphQlResponse<DatoBlock>;
}
