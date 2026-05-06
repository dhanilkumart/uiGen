"use client";

import {
  Bell,
  Heart,
  Star,
  Zap,
  Activity,
  Award,
  Bookmark,
  Calendar,
  Camera,
  CheckCircle,
  Clock,
  Cloud,
  Code,
  Coffee,
  Cpu,
  CreditCard,
  Database,
  Download,
  Eye,
  Feather,
  File,
  Flag,
  Flame,
  Gift,
  Globe,
  Headphones,
  Home,
  Image,
  Inbox,
  Layers,
  LifeBuoy,
  Lock,
  Mail,
  Map,
  MessageCircle,
  Mic,
  Moon,
  Music,
  Package,
  Paperclip,
  Phone,
  Play,
  Search,
  Send,
  Settings,
  Shield,
  ShoppingCart,
  Smile,
  Sparkles,
  Sun,
  Target,
  Tag,
  Trash,
  TrendingUp,
  Truck,
  Upload,
  User,
  Video,
  Wifi,
  Wind,
  Zap as ZapAlt,
  type LucideIcon,
} from "lucide-react";

export const ICON_OPTIONS: Record<string, LucideIcon> = {
  Bell,
  Heart,
  Star,
  Zap,
  Activity,
  Award,
  Bookmark,
  Calendar,
  Camera,
  CheckCircle,
  Clock,
  Cloud,
  Code,
  Coffee,
  Cpu,
  CreditCard,
  Database,
  Download,
  Eye,
  Feather,
  File,
  Flag,
  Flame,
  Gift,
  Globe,
  Headphones,
  Home,
  Image,
  Inbox,
  Layers,
  LifeBuoy,
  Lock,
  Mail,
  Map,
  MessageCircle,
  Mic,
  Moon,
  Music,
  Package,
  Paperclip,
  Phone,
  Play,
  Search,
  Send,
  Settings,
  Shield,
  ShoppingCart,
  Smile,
  Sparkles,
  Sun,
  Target,
  Tag,
  Trash,
  TrendingUp,
  Truck,
  Upload,
  User,
  Video,
  Wifi,
  Wind,
  ZapAlt,
};

export const ICON_NAMES = Object.keys(ICON_OPTIONS);

export function getIcon(name: string): LucideIcon {
  return ICON_OPTIONS[name] ?? Bell;
}

export function IconControl({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[12px] text-app-muted">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-app-elevated border border-app-border rounded-lg px-2.5 py-1.5 text-[12px] text-app-text focus-accent"
      >
        {ICON_NAMES.map((n) => (
          <option key={n} value={n} className="bg-app-elevated">
            {n}
          </option>
        ))}
      </select>
    </div>
  );
}
