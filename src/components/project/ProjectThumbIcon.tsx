import { Database, Code2, Terminal, Monitor, Settings } from 'lucide-react';
import type { ComponentType } from 'react';
import type { ProjectThumbType } from '../../types/project';

const THUMB_ICON_MAP: Record<ProjectThumbType, ComponentType<{ className?: string }>> = {
  database: Database,
  code: Code2,
  terminal: Terminal,
  monitor: Monitor,
  settings: Settings,
};

interface ProjectThumbIconProps {
  type: ProjectThumbType;
  className?: string;
}
export function ProjectThumbIcon({ type, className }: ProjectThumbIconProps) {
  const Icon = THUMB_ICON_MAP[type] ?? Settings;
  return <Icon className={className} />;
}
