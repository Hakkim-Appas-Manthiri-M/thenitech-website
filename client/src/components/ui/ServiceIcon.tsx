import React from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  LifeBuoy,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Code2,
  Smartphone,
  Layers,
  Bot,
  Cloud,
  Compass,
  LifeBuoy,
  Cpu,
  ShieldCheck,
};

export const ServiceIcon: React.FC<{ name?: string; className?: string }> = ({
  name = 'Code2',
  className = 'h-6 w-6',
}) => {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent className={className} />;
};
