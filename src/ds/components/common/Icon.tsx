import React from 'react'
import { 
  Phone, Clock, Star, CheckCircle, Bell, User, Settings, 
  BarChart3, MessageSquare, Video, TrendingUp, TrendingDown,
  AlertCircle, Users, Calendar, Mail, PhoneCall, PhoneIncoming,
  PhoneOutgoing, PhoneMissed, Headphones, Mic, MicOff, Play,
  Pause, MoreHorizontal, Eye, Edit, Search, Filter, Download,
  Upload, RefreshCw, X, Minimize2, Send, Sparkles, Bot,
  CheckCircle2, AlertTriangle, Info, Zap, Target, Activity,
  PieChart, BarChart2, Globe, Wifi, Shield, Database,
  Cpu, Cloud, HardDrive, Router, Signal, PhoneForwarded,
  Voicemail, UserCheck, UserPlus, UserMinus, Building,
  MapPin, MessageCircle, Check, Smile, Volume2, Ban, Folder,
  Smartphone, Copy, Trash2, Plus, PhoneOff, Briefcase,
  HelpCircle, FileText, Book, Paperclip
} from 'lucide-react'

interface IconProps {
  name: string
  size?: number | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl'
  className?: string
  colorToken?: string
}

const iconMap = {
  phone: Phone,
  clock: Clock,
  Clock: Clock,
  star: Star,
  'check-circle': CheckCircle,
  bell: Bell,
  user: User,
  settings: Settings,
  'bar-chart': BarChart3,
  message: MessageSquare,
  MessageSquare: MessageSquare,
  video: Video,
  'trending-up': TrendingUp,
  'trending-down': TrendingDown,
  alert: AlertCircle,
  users: Users,
  Users: Users,
  calendar: Calendar,
  mail: Mail,
  'phone-call': PhoneCall,
  'phone-incoming': PhoneIncoming,
  'phone-outgoing': PhoneOutgoing,
  'phone-missed': PhoneMissed,
  headphones: Headphones,
  mic: Mic,
  'mic-off': MicOff,
  play: Play,
  pause: Pause,
  more: MoreHorizontal,
  eye: Eye,
  edit: Edit,
  search: Search,
  filter: Filter,
  download: Download,
  upload: Upload,
  refresh: RefreshCw,
  x: X,
  minimize: Minimize2,
  send: Send,
  sparkles: Sparkles,
  bot: Bot,
  'check-circle-2': CheckCircle2,
  'alert-triangle': AlertTriangle,
  AlertTriangle: AlertTriangle,
  info: Info,
  zap: Zap,
  target: Target,
  activity: Activity,
  'pie-chart': PieChart,
  'bar-chart-2': BarChart2,
  globe: Globe,
  wifi: Wifi,
  shield: Shield,
  database: Database,
  cpu: Cpu,
  cloud: Cloud,
  'hard-drive': HardDrive,
  router: Router,
  signal: Signal,
  'phone-forwarded': PhoneForwarded,
  voicemail: Voicemail,
  'user-check': UserCheck,
  'user-plus': UserPlus,
  'user-minus': UserMinus,
  building: Building,
  'map-pin': MapPin,
  'message-circle': MessageCircle,
  check: Check,
  smile: Smile,
  'volume-2': Volume2,
  ban: Ban,
  folder: Folder,
  smartphone: Smartphone,
  copy: Copy,
  trash: Trash2,
  plus: Plus,
  'phone-off': PhoneOff,
  briefcase: Briefcase,
  'help-circle': HelpCircle,
  'file-text': FileText,
  book: Book,
  paperclip: Paperclip
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  size = 20, 
  className = '', 
  colorToken 
}) => {
  const IconComponent = iconMap[name as keyof typeof iconMap]
  
  if (!IconComponent) {
    console.warn(`Icon "${name}" not found in iconMap`)
    return null
  }

  // Convert size names to pixel values based on design system
  const getPixelSize = (size: number | string): number => {
    if (typeof size === 'number') return size
    switch (size) {
      case 'xs': return 12
      case 'sm': return 16
      case 'md': return 20
      case 'lg': return 24
      case 'xl': return 32
      case 'xxl': return 48
      default: return 20
    }
  }

  const pixelSize = getPixelSize(size)
  const colorStyle = colorToken ? { color: `var(--${colorToken})` } : {}

  return (
    <IconComponent 
      size={pixelSize} 
      className={`${className}`}
      style={colorStyle}
    />
  )
}