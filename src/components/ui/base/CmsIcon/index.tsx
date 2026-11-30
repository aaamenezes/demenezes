import { CircleHelp } from 'lucide-react';
import { map } from './map';
import type { CmsIconName, CmsIconProps } from './types';

export default function CmsIcon({ name, size, className }: CmsIconProps) {
  function isCmsIconName(name: string): name is CmsIconName {
    return name in map;
  }

  const Icon = isCmsIconName(name) ? map[name] : CircleHelp;

  return <Icon aria-hidden="true" className={className} size={size} />;
}
