import React from 'react'
import {
  FileText,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Share2,
  CheckCircle,
  Star,
  ArrowRight,
  Disc,
} from 'lucide-react'

export default function StaticContentEditor({ field, onUpdate }) {
  const content = field.content || ''
  const contentType = field.contentType || 'paragraph'
  const textStyle = field.textStyle || { bold: false, italic: false, underline: false }
  const textColor = field.textColor || '#111827'
  const backgroundColor = field.backgroundColor || 'transparent'
  const textAlign = field.textAlign || 'left'
  const fontSize = field.fontSize || 14
  const lineHeight = field.lineHeight || 1.5
  const listIcon = field.listIcon || 'check'
  const socialNetworks = field.socialNetworks || [
    { network: 'facebook', url: '', enabled: true },
    { network: 'instagram', url: '', enabled: true },
    { network: 'twitter', url: '', enabled: false },
    { network: 'linkedin', url: '', enabled: false },
    { network: 'youtube', url: '', enabled: false },
  ]
  const socialIconSize = field.socialIconSize || 24

  const handleToggleStyle = (key) => {
    onUpdate({
      textStyle: {
        ...textStyle,
        [key]: !textStyle[key],
      },
    })
  }

  const handleUpdateSocial = (index, updates) => {
    const updated = socialNetworks.map((s, idx) => (idx === index ? { ...s, ...updates } : s))
    onUpdate({ socialNetworks: updated })
  }

  return (
    <div className="space-y-4 pt-2 border-t border-slate-100 text-xs">
      {/* Content Type Selector */}
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-gray-700" /> Content Type
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { id: 'paragraph', label: 'Paragraph / Body' },
            { id: 'heading', label: 'Heading (H2/H3)' },
            { id: 'list', label: 'Feature Bullet List' },
            { id: 'social-icons', label: 'Social Media Links' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onUpdate({ contentType: t.id })}
              className={`py-1.5 px-2 rounded-md border font-medium text-left transition-all cursor-pointer ${
                contentType === t.id
                  ? 'bg-gray-100 border-gray-900 text-gray-900 font-bold shadow-xs'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {contentType !== 'social-icons' ? (
        <>
          {/* Main Content Input */}
          <div>
            <label className="block text-gray-600 font-medium mb-1">
              {contentType === 'heading' ? 'Heading Text' : contentType === 'list' ? 'List Items (one per line)' : 'Paragraph Text'}
            </label>
            <textarea
              rows={contentType === 'heading' ? 2 : 4}
              value={content}
              onChange={(e) => onUpdate({ content: e.target.value })}
              placeholder={contentType === 'list' ? 'Instant Setup\nNo Coding Required\n24/7 Priority Support' : 'Enter static text...'}
              className="w-full text-xs p-2.5 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-gray-900"
            />
          </div>

          {/* Typography & Formatting Bar */}
          <div className="space-y-2 p-2.5 bg-slate-50 border border-gray-200 rounded-xl">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
              Typography & Styling
            </span>

            {/* Inline Buttons */}
            <div className="flex items-center gap-1 flex-wrap">
              <button
                type="button"
                onClick={() => handleToggleStyle('bold')}
                className={`p-1.5 rounded border cursor-pointer ${
                  textStyle.bold
                    ? 'bg-gray-900 border-gray-900 text-white font-bold'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
                title="Bold"
              >
                <Bold className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleStyle('italic')}
                className={`p-1.5 rounded border cursor-pointer ${
                  textStyle.italic
                    ? 'bg-gray-900 border-gray-900 text-white font-bold'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
                title="Italic"
              >
                <Italic className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleStyle('underline')}
                className={`p-1.5 rounded border cursor-pointer ${
                  textStyle.underline
                    ? 'bg-gray-900 border-gray-900 text-white font-bold'
                    : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                }`}
                title="Underline"
              >
                <Underline className="w-3.5 h-3.5" />
              </button>

              <div className="w-[1px] h-5 bg-slate-300 mx-1" />

              {[
                { align: 'left', icon: AlignLeft },
                { align: 'center', icon: AlignCenter },
                { align: 'right', icon: AlignRight },
                { align: 'justify', icon: AlignJustify },
              ].map(({ align, icon: Icon }) => (
                <button
                  key={align}
                  type="button"
                  onClick={() => onUpdate({ textAlign: align })}
                  className={`p-1.5 rounded border cursor-pointer ${
                    textAlign === align
                      ? 'bg-gray-900 border-gray-900 text-white font-bold'
                      : 'bg-white border-gray-200 text-gray-600 hover:text-gray-900'
                  }`}
                  title={align}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>

            {/* Font Size & Line Height */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Font Size (px)</label>
                <input
                  type="number"
                  min="10"
                  max="64"
                  value={fontSize}
                  onChange={(e) => onUpdate({ fontSize: parseInt(e.target.value) || 14 })}
                  className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Line Height</label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="3"
                  value={lineHeight}
                  onChange={(e) => onUpdate({ lineHeight: parseFloat(e.target.value) || 1.5 })}
                  className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                />
              </div>
            </div>

            {/* Colors */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Text Color</label>
                <div className="flex items-center gap-1">
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => onUpdate({ textColor: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
                  />
                  <input
                    type="text"
                    value={textColor}
                    onChange={(e) => onUpdate({ textColor: e.target.value })}
                    className="w-full text-[11px] px-1.5 py-1 bg-white border border-slate-200 rounded font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-0.5">Background</label>
                <div className="flex items-center gap-1">
                  <input
                    type="color"
                    value={backgroundColor === 'transparent' ? '#FFFFFF' : backgroundColor}
                    onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer p-0 border border-slate-200"
                  />
                  <input
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => onUpdate({ backgroundColor: e.target.value })}
                    className="w-full text-[11px] px-1.5 py-1 bg-white border border-slate-200 rounded font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {contentType === 'list' && (
            <div className="pt-2 border-t border-slate-100">
              <label className="block text-slate-600 font-medium mb-1.5">Bullet Icon</label>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'check', label: 'Check', icon: CheckCircle },
                  { id: 'disc', label: 'Bullet', icon: Disc },
                  { id: 'arrow', label: 'Arrow', icon: ArrowRight },
                  { id: 'star', label: 'Star', icon: Star },
                ].map((ic) => {
                  const Icon = ic.icon
                  return (
                    <button
                      key={ic.id}
                      type="button"
                      onClick={() => onUpdate({ listIcon: ic.id })}
                      className={`py-1.5 text-xs rounded border flex items-center justify-center gap-1 cursor-pointer ${
                        listIcon === ic.id
                          ? 'bg-gray-100 border-gray-900 text-gray-900 font-bold shadow-xs'
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{ic.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </>
      ) : (
        /* Social Media Icons Editor */
        <div className="space-y-3">
          <label className="block text-gray-600 font-medium mb-1">Social Networks</label>
          <div className="space-y-2">
            {socialNetworks.map((soc, idx) => (
              <div key={soc.network} className="p-2 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={soc.enabled}
                      onChange={(e) => handleUpdateSocial(idx, { enabled: e.target.checked })}
                      className="rounded text-gray-900 focus:ring-gray-900"
                    />
                    <span className="font-semibold capitalize text-slate-700">{soc.network}</span>
                  </label>
                </div>
                {soc.enabled && (
                  <input
                    type="text"
                    value={soc.url}
                    onChange={(e) => handleUpdateSocial(idx, { url: e.target.value })}
                    placeholder={`https://${soc.network}.com/yourpage`}
                    className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
                  />
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="block text-[10px] text-slate-500 mb-0.5">Icon Size (px)</label>
            <input
              type="number"
              min="16"
              max="48"
              value={socialIconSize}
              onChange={(e) => onUpdate({ socialIconSize: parseInt(e.target.value) || 24 })}
              className="w-full text-xs px-2 py-1 bg-white border border-slate-200 rounded"
            />
          </div>
        </div>
      )}
    </div>
  )
}
