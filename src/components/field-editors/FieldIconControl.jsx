import React, { useState } from 'react'
import {
  Mail,
  User,
  Phone,
  Globe,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Lock,
  Search,
  Star,
  Heart,
  MessageSquare,
  Tag,
  Link as LinkIcon,
  Download,
  Upload,
  Check,
  Plus,
  AlertCircle,
  Info,
  Shield,
  Hash,
  HelpCircle,
  X,
  Building,
  DollarSign,
  Leaf,
  Palette,
  MousePointer,
  Wrench,
  ThumbsUp,
  ShoppingCart,
  Briefcase,
  Package,
  Barcode,
  Store,
  CalendarCheck,
  Users,
  CheckCircle,
  ArrowRight,
} from 'lucide-react'

export const ICON_REGISTRY = {
  none: { label: 'No Icon', icon: X },
  mail: { label: 'Email', icon: Mail },
  user: { label: 'User / Name', icon: User },
  phone: { label: 'Phone', icon: Phone },
  globe: { label: 'Website / Globe', icon: Globe },
  calendar: { label: 'Calendar', icon: Calendar },
  clock: { label: 'Clock', icon: Clock },
  mapPin: { label: 'Location', icon: MapPin },
  fileText: { label: 'Document', icon: FileText },
  lock: { label: 'Security Lock', icon: Lock },
  search: { label: 'Search', icon: Search },
  star: { label: 'Star', icon: Star },
  heart: { label: 'Heart', icon: Heart },
  messageSquare: { label: 'Comment', icon: MessageSquare },
  tag: { label: 'Tag / Category', icon: Tag },
  link: { label: 'Link', icon: LinkIcon },
  download: { label: 'Download', icon: Download },
  upload: { label: 'Upload', icon: Upload },
  shield: { label: 'Shield', icon: Shield },
  hash: { label: 'Hash / Number', icon: Hash },
}

export const getIconComponent = (key) => {
  if (!key || key === 'none') return null
  if (ICON_REGISTRY[key]?.icon && ICON_REGISTRY[key].icon !== X) {
    return ICON_REGISTRY[key].icon
  }
  const clean = String(key)
    .replace(/^(fas|far|fal|fad|fab)\s+fa-/, '')
    .toLowerCase()
    .trim()

  const map = {
    'user': User,
    'user-circle': User,
    'envelope': Mail,
    'mail': Mail,
    'comment': MessageSquare,
    'comments': MessageSquare,
    'comment-dots': MessageSquare,
    'phone': Phone,
    'globe': Globe,
    'calendar': Calendar,
    'calendar-alt': Calendar,
    'clock': Clock,
    'map-marker-alt': MapPin,
    'map-pin': MapPin,
    'lock': Lock,
    'search': Search,
    'star': Star,
    'heart': Heart,
    'tag': Tag,
    'tags': Tag,
    'link': LinkIcon,
    'download': Download,
    'upload': Upload,
    'shield': Shield,
    'shield-alt': Shield,
    'hashtag': Hash,
    'hash': Hash,
    'info': Info,
    'info-circle': Info,
    'question': HelpCircle,
    'question-circle': HelpCircle,
    'building': Building,
    'dollar-sign': DollarSign,
    'leaf': Leaf,
    'palette': Palette,
    'mouse-pointer': MousePointer,
    'tools': Wrench,
    'thumbs-up': ThumbsUp,
    'file-invoice': FileText,
    'shopping-cart': ShoppingCart,
    'briefcase': Briefcase,
    'phone-alt': Phone,
    'boxes': Package,
    'box': Package,
    'barcode': Barcode,
    'store': Store,
    'calendar-check': CalendarCheck,
    'users': Users,
    'comment-alt': MessageSquare,
    'check-circle': CheckCircle,
    'arrow-right': ArrowRight,
  }

  return map[clean] || (ICON_REGISTRY[clean]?.icon !== X ? ICON_REGISTRY[clean]?.icon : null) || null
}

export default function FieldIconControl({ field, onUpdate }) {
  const [isOpen, setIsOpen] = useState(false)
  const currentIconKey = field.fieldIcon || 'none'
  const iconPosition = field.iconPosition || 'left'
  const iconColor = field.iconColor || '#6B7280'

  const SelectedIcon = getIconComponent(currentIconKey) || X

  return (
    <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
          Input Field Icon
        </label>
        {currentIconKey !== 'none' && (
          <button
            type="button"
            onClick={() => onUpdate({ fieldIcon: 'none' })}
            className="text-[10px] text-rose-500 hover:underline"
          >
            Clear Icon
          </button>
        )}
      </div>

      {/* Icon Picker Trigger */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full py-1.5 px-3 bg-white border border-slate-200 rounded-md flex items-center justify-between hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <SelectedIcon className="w-4 h-4" style={{ color: currentIconKey !== 'none' ? iconColor : '#9CA3AF' }} />
            <span className="text-slate-700 font-medium">
              {ICON_REGISTRY[currentIconKey]?.label || 'Select Icon...'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400">Change</span>
        </button>

        {/* Dropdown Grid */}
        {isOpen && (
          <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-2.5 max-h-48 overflow-y-auto">
            <div className="grid grid-cols-4 gap-1.5">
              {Object.entries(ICON_REGISTRY).map(([key, item]) => {
                const IconComp = item.icon
                const isSelected = currentIconKey === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      onUpdate({
                        fieldIcon: key === 'none' ? null : key,
                        iconPosition: field.iconPosition || 'left',
                      })
                      setIsOpen(false)
                    }}
                    className={`p-2 rounded-lg border flex flex-col items-center gap-1 transition-all ${
                      isSelected
                        ? 'bg-gray-100 border-gray-900 text-gray-900 font-bold'
                        : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-600'
                    }`}
                    title={item.label}
                  >
                    <IconComp className="w-4 h-4" />
                    <span className="text-[9px] truncate w-full text-center">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {currentIconKey !== 'none' && (
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <label className="block text-[10px] text-slate-500 mb-0.5">Icon Position</label>
            <select
              value={iconPosition}
              onChange={(e) => onUpdate({ iconPosition: e.target.value })}
              className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded-md"
            >
              <option value="left">Left (Prefix)</option>
              <option value="right">Right (Suffix)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] text-slate-500 mb-0.5">Icon Color</label>
            <div className="flex items-center gap-1">
              <input
                type="color"
                value={iconColor}
                onChange={(e) => onUpdate({ iconColor: e.target.value })}
                className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
              />
              <input
                type="text"
                value={iconColor}
                onChange={(e) => onUpdate({ iconColor: e.target.value })}
                className="w-full text-[11px] px-1 py-1 border border-slate-200 rounded font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
