import {
  Code2,
  Server,
  Database,
  Palette,
  PenTool,
  Layout,
  Sparkles,
  GitBranch,
  Zap,
  Rocket,
  MessagesSquare,
  Users,
  Puzzle,
  Globe,
  Wrench,
} from 'lucide-react'

/**
 * Map the `iconName` string stored in Firestore (or defaults) to an actual
 * lucide-react component. Unknown names fall back to Wrench.
 */
const ICON_MAP = {
  Code2,
  Server,
  Database,
  Palette,
  PenTool,
  Layout,
  Sparkles,
  GitBranch,
  Zap,
  Rocket,
  MessagesSquare,
  Users,
  Puzzle,
  Globe,
  Wrench,
}

export function getSkillIcon(name) {
  return ICON_MAP[name] ?? Wrench
}

export const skillIconNames = Object.keys(ICON_MAP)