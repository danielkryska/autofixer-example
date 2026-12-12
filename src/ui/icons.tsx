import {
  Car,
  CircleDot,
  Droplet,
  FileText,
  ShieldCheck,
  Wind,
  Wrench,
  type LucideIcon,
} from 'lucide-react-native';

import type { CareEventKind } from '../domain/models';
import { colors } from './tokens';

const BY_KIND: Record<CareEventKind, LucideIcon> = {
  service: Wrench,
  inspection: ShieldCheck,
  insurance: FileText,
  tyres: CircleDot,
  wipers: Wind,
  fluids: Droplet,
};

export const iconSize = 20;
export const iconStroke = 1.75;

export function CareIcon({ kind }: { kind: CareEventKind }) {
  const Icon = BY_KIND[kind];
  return (
    <Icon size={iconSize} strokeWidth={iconStroke} color={colors.textMuted} />
  );
}

export function CarIcon() {
  return <Car size={16} strokeWidth={iconStroke} color={colors.textMuted} />;
}
