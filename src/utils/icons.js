// Explicit icon registry keeps the bundle small (no wildcard import of lucide).
import {
  Stethoscope, Sparkles, AlignCenterHorizontal, ShieldPlus, Anchor, Baby, HeartPulse, Scissors, PlusCircle,
  ShieldCheck, ScanLine, Scan, Cog, Camera, Armchair, Smile, Users, Languages, ClipboardList, BadgeCheck,
  HandHeart, Leaf, Home, MapPin,
} from 'lucide-react';

export const iconMap = {
  Stethoscope, Sparkles, AlignCenterHorizontal, ShieldPlus, Anchor, Baby, HeartPulse, Scissors, PlusCircle,
  ShieldCheck, ScanLine, Scan, Cog, Camera, Armchair, Smile, Users, Languages, ClipboardList, BadgeCheck,
  HandHeart, Leaf, Home, MapPin,
};

export const getIcon = (name) => iconMap[name] || Sparkles;
