import React from 'react'
import { Image, AlignLeft, AlignCenter, AlignRight, ExternalLink, Sliders } from 'lucide-react'

export default function ImageFieldEditor({ field, onUpdate }) {
  const imageUrl = field.imageUrl || field.url || ''
  const imageAltText = field.imageAltText || field.alt || ''
  const imageCaption = field.imageCaption || ''
  const imageSize = field.imageSize || 'medium'
  const customWidth = field.customWidth || ''
  const imageAlignment = field.imageAlignment || 'center'
  const imageLink = field.imageLink || ''
  const openInNewTab = field.openInNewTab ?? true
  const imageBorderRadius = field.imageBorderRadius ?? 8

  // Helper to open WordPress Media Uploader if available
  const handleOpenWpMedia = () => {
    if (typeof window !== 'undefined' && window.wp && window.wp.media) {
      const customUploader = window.wp.media({
        title: 'Select or Upload Form Image',
        button: { text: 'Use this Image' },
        multiple: false,
      })
      customUploader.on('select', () => {
        const attachment = customUploader.state().get('selection').first().toJSON()
        onUpdate({
          imageUrl: attachment.url,
          imageAltText: attachment.alt || attachment.title || '',
        })
      })
      customUploader.open()
    }
  }

  return (
    <div className="space-y-4 pt-2 border-t border-slate-100">
      {/* Image Preview & URL */}
      <div>
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <Image className="w-3.5 h-3.5 text-gray-700" /> Image Source
        </label>
        {imageUrl ? (
          <div className="mb-2 relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 max-h-48 flex items-center justify-center p-2">
            <img
              src={imageUrl}
              alt={imageAltText}
              className="max-h-44 object-contain rounded-lg"
            />
            <button
              type="button"
              onClick={() => onUpdate({ imageUrl: '' })}
              className="absolute top-2 right-2 bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Remove
            </button>
          </div>
        ) : null}

        <div className="space-y-2">
          {typeof window !== 'undefined' && window.wp && window.wp.media && (
            <button
              type="button"
              onClick={handleOpenWpMedia}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Image className="w-3.5 h-3.5" /> Choose from WordPress Media Library
            </button>
          )}
          <input
            type="text"
            placeholder="Or paste image URL (https://...)"
            value={imageUrl}
            onChange={(e) => onUpdate({ imageUrl: e.target.value })}
            className="w-full text-xs px-3 py-2 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-gray-900 focus:border-gray-900 text-gray-900"
          />
        </div>
      </div>

      {/* Alt Text & Caption */}
      <div className="space-y-2">
        <div>
          <label className="block text-[11px] font-medium text-slate-600 mb-1">Alt Text (Accessibility & SEO)</label>
          <input
            type="text"
            value={imageAltText}
            onChange={(e) => onUpdate({ imageAltText: e.target.value })}
            placeholder="Describe the image..."
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
          />
        </div>
        <div>
          <label className="block text-[11px] font-medium text-slate-600 mb-1">Caption (Optional)</label>
          <input
            type="text"
            value={imageCaption}
            onChange={(e) => onUpdate({ imageCaption: e.target.value })}
            placeholder="Caption beneath image..."
            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
          />
        </div>
      </div>

      {/* Sizing & Alignment */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
          Layout & Sizing
        </label>
        
        <div>
          <label className="block text-[11px] font-medium text-slate-600 mb-1">Size Preset</label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { val: 'small', label: 'Small (200px)' },
              { val: 'medium', label: 'Medium (400px)' },
              { val: 'full', label: 'Full Width (100%)' },
            ].map(({ val, label }) => (
              <button
                key={val}
                type="button"
                onClick={() => onUpdate({ imageSize: val })}
                className={`py-1.5 px-2 text-[11px] rounded-md border font-medium transition-all cursor-pointer ${
                  imageSize === val
                    ? 'bg-gray-100 border-gray-900 text-gray-900 font-bold shadow-xs'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-gray-600 mb-1">Alignment</label>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { val: 'left', label: 'Left', icon: AlignLeft },
              { val: 'center', label: 'Center', icon: AlignCenter },
              { val: 'right', label: 'Right', icon: AlignRight },
            ].map(({ val, label, icon: Icon }) => (
              <button
                key={val}
                type="button"
                onClick={() => onUpdate({ imageAlignment: val })}
                className={`py-1.5 text-xs rounded-md border flex items-center justify-center gap-1 transition-all cursor-pointer ${
                  imageAlignment === val
                    ? 'bg-gray-100 border-gray-900 text-gray-900 font-bold shadow-xs'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="text-[11px] font-medium text-gray-600">Border Radius</label>
            <span className="text-[11px] text-gray-400 font-mono">{imageBorderRadius}px</span>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            value={imageBorderRadius}
            onChange={(e) => onUpdate({ imageBorderRadius: parseInt(e.target.value) || 0 })}
            className="w-full accent-gray-900"
          />
        </div>
      </div>

      {/* Click Link Destination */}
      <div className="space-y-2 pt-2 border-t border-slate-100">
        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1">
          <ExternalLink className="w-3.5 h-3.5 text-gray-400" /> Click Action
        </label>
        <input
          type="text"
          placeholder="Redirect URL when clicked (https://...)"
          value={imageLink}
          onChange={(e) => onUpdate({ imageLink: e.target.value })}
          className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-md"
        />
        {imageLink && (
          <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={openInNewTab}
              onChange={(e) => onUpdate({ openInNewTab: e.target.checked })}
              className="rounded text-gray-900 focus:ring-gray-900"
            />
            <span>Open link in new browser tab</span>
          </label>
        )}
      </div>
    </div>
  )
}
