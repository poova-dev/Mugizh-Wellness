import React from 'react';
import {
  Sprout,
  HeartHandshake,
  Compass,
  School,
  Users,
  BookOpen,
  ClipboardList,
  Brain,
  MessageCircle,
  Puzzle,
  Sparkles,
  Target,
  GraduationCap,
  Presentation,
  UserCheck,
  Award,
  Sun,
  Layers,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  Sprout,
  HeartHandshake,
  Compass,
  School,
  Users,
  BookOpen,
  ClipboardList,
  Brain,
  MessageCircle,
  Puzzle,
  Sparkles,
  Target,
  GraduationCap,
  Presentation,
  UserCheck,
  Award,
  Sun,
  Layers,
  Lightbulb,
  ShieldCheck,
};

export default function Icon({ name, size = 20, ...props }) {
  const Component = ICON_MAP[name] || Sprout;
  return <Component size={size} strokeWidth={1.45} aria-hidden="true" {...props} />;
}
