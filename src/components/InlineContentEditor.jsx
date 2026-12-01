import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify, 
  Minus, Plus, ChevronDown, Check, RotateCcw
} from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import { systemFonts, googleFonts } from './FontFamilyToggle';
import { loadFormFont } from '../utils/resolveFieldStyle';
import { HexInput } from './InlineLabelEditor';

// Selected text inside the edited content element (the reference builder: bold/italic/underline/colour apply to the selection).
const selectionInside = (el) => {
  if (!el || typeof window === 'undefined') return null;
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  return el.contains(range.commonAncestorContainer) ? range : null;
};

const rangeOffsets = (el, range) => {
  if (!el || !range) return null;
  const pre = document.createRange();
  pre.selectNodeContents(el);
  pre.setEnd(range.startContainer, range.startOffset);
  const start = pre.toString().length;
  const end = start + range.toString().length;
  return end > start ? { start, end } : null;
};

const restoreOffsets = (el, offsets) => {
  if (!el || !offsets || offsets.end <= offsets.start) return null;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let pos = 0, startNode = null, startOff = 0, endNode = null, endOff = 0, node;
  while ((node = walker.nextNode())) {
    const nextPos = pos + node.nodeValue.length;
    if (!startNode && offsets.start <= nextPos) {
      startNode = node;
      startOff = offsets.start - pos;
    }
    if (!endNode && offsets.end <= nextPos) {
      endNode = node;
      endOff = offsets.end - pos;
      break;
    }
    pos = nextPos;
  }
  if (!startNode || !endNode) return null;
  const r = document.createRange();
  r.setStart(startNode, startOff);
  r.setEnd(endNode, endOff);
  return r;
};

export default function InlineContentEditor({ isOpen, onClose, field, onUpdate, anchorRef, setIsDirty }) {
  // the reference builder keys (fontSize, textColor, textAlign, textStyle{}, fontFamily, lineHeight) are what the storefront reads;
  // the older content* keys are read as a fallback for forms saved before.
  const ts = field.textStyle && typeof field.textStyle === 'object' ? field.textStyle : {};
  // Canvas convention: numbers above 3 are px, smaller ones a multiplier of the font size.
  const rawLh = parseFloat(field.lineHeight) || field.contentLineHeight || 20;
  const initialLineHeight = rawLh <= 3 ? Math.round(rawLh * (Number(field.fontSize ?? field.contentFontSize) || 14)) : rawLh;
  const [fontSize, setFontSize] = useState(Number(field.fontSize ?? field.contentFontSize) || 14);
  const [fontFamily, setFontFamily] = useState(field.fontFamily || field.contentFontFamily || 'inherit');
  const [lineHeight, setLineHeight] = useState(initialLineHeight);
  const [textColor, setTextColor] = useState(field.textColor || field.contentColor || '#374151');
  const [textAlign, setTextAlign] = useState(field.textAlign || field.contentAlign || 'left');
  
  const [isBold, setIsBold] = useState(typeof ts.bold === 'boolean' ? ts.bold : (field.contentFontWeight === 'bold' || field.contentFontWeight >= 600));
  const [isItalic, setIsItalic] = useState(typeof ts.italic === 'boolean' ? ts.italic : field.contentFontStyle === 'italic');
  const [isUnderline, setIsUnderline] = useState(typeof ts.underline === 'boolean' ? ts.underline : field.contentDecoration === 'underline');

  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showFontDropdown, setShowFontDropdown] = useState(false);
  const [fontSearch, setFontSearch] = useState('');
  
  const toolbarRef = useRef(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  // Last selection inside the content, restored before a toolbar command (inputs in the toolbar take the focus).
  const savedRange = useRef(null);
  const savedOffsets = useRef(null);
  const restoringSelection = useRef(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const track = () => {
      if (restoringSelection.current) return;
      const el = anchorRef?.current;
      const r = selectionInside(el);
      if (r) {
        savedRange.current = r.cloneRange();
        savedOffsets.current = rangeOffsets(el, r);
      } else if (el && document.activeElement === el) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0 && sel.isCollapsed && el.contains(sel.getRangeAt(0).commonAncestorContainer)) {
          savedRange.current = null;
          savedOffsets.current = null;
        }
      }
    };
    document.addEventListener('selectionchange', track);
    track();
    return () => document.removeEventListener('selectionchange', track);
  }, [isOpen, anchorRef]);

  // Closing commits the edited HTML: the content element saves on blur.
  const close = () => {
    setShowColorPicker(false);
    setShowFontDropdown(false);
    const el = anchorRef?.current;
    if (el && (document.activeElement === el || el.contains(document.activeElement))) el.blur();
    savedRange.current = null;
    savedOffsets.current = null;
    onClose();
  };

  // Escape closes the toolbar (and any open picker) from anywhere.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      close();
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  });

  /**
   * Formatting command on the selected text (execCommand, saved into the content HTML), or null when nothing is
   * selected (the caller then formats the whole block with the field keys).
   */
  const execOnSelection = (command, value = null) => {
    const el = anchorRef?.current;
    if (!el) return false;
    let range = selectionInside(el);
    if (!range && savedRange.current && el.contains(savedRange.current.commonAncestorContainer) && !savedRange.current.collapsed) {
      range = savedRange.current;
    }
    if (!range && savedOffsets.current) {
      range = restoreOffsets(el, savedOffsets.current);
    }
    if (!range) return false;
    const prevToolbarInput =
      toolbarRef.current &&
      document.activeElement &&
      toolbarRef.current.contains(document.activeElement) &&
      (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')
        ? document.activeElement
        : null;
    restoringSelection.current = true;
    try {
      if (document.activeElement !== el) el.focus({ preventScroll: true });
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } finally {
      restoringSelection.current = false;
    }
    try { document.execCommand('styleWithCSS', false, true); } catch (e) { /* not supported */ }
    document.execCommand(command, false, value);
    const after = selectionInside(el);
    if (after) {
      savedRange.current = after.cloneRange();
      savedOffsets.current = rangeOffsets(el, after);
    }
    if (setIsDirty) setIsDirty(true);
    if (prevToolbarInput) {
      onUpdate({ content: el.innerHTML });
      prevToolbarInput.focus({ preventScroll: true });
    }
    return true;
  };
  // Toolbar buttons must not take the focus (the selection in the content would be lost).
  const keepSelection = (e) => e.preventDefault();

  useEffect(() => {
    if (isOpen && anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      const toolbarWidth = 440;
      let left = rect.left;
      let top = rect.top - 48;

      if (top < 10) top = rect.bottom + 8;
      if (left < 10) left = 10;
      if (left + toolbarWidth > window.innerWidth - 10) left = window.innerWidth - toolbarWidth - 10;

      setPosition({ top, left });
    }
  }, [isOpen, anchorRef]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target) && !anchorRef?.current?.contains(e.target)) {
        savedRange.current = null;
        savedOffsets.current = null;
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose, anchorRef]);

  // Only the changed keys (the content itself is committed separately by the canvas on blur).
  const applyChanges = (updates) => {
    if (setIsDirty) setIsDirty(true);
    onUpdate(updates);
  };
  const applyColor = (c) => {
    if (execOnSelection('foreColor', c)) return;
    setTextColor(c);
    applyChanges({ textColor: c });
  };
  const styleUpdate = (patch) => ({ textStyle: { bold: isBold, italic: isItalic, underline: isUnderline, ...patch } });

  const filteredFonts = [
    ...systemFonts.map(f => ({ name: f, type: 'System' })),
    ...googleFonts.map(f => ({ name: f, type: 'Google' }))
  ].filter(f => f.name.toLowerCase().includes(fontSearch.toLowerCase()));

  if (!isOpen) return null;

  return createPortal(
    <div className="wpvfb-builder">
      <div 
        ref={toolbarRef} 
        className="fixed z-[9999] bg-white rounded-xl shadow-2xl border border-gray-200 px-2 py-1.5 flex items-center gap-1 text-xs select-none animate-in fade-in zoom-in-95 duration-150" 
        style={{ top: `${position.top}px`, left: `${position.left}px` }}
        onClick={(e) => e.stopPropagation()}
      >
      {/* Bold, Italic, Underline */}
      <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
        <button 
          onMouseDown={keepSelection}
          onClick={() => { if (execOnSelection('bold')) return; const v = !isBold; setIsBold(v); applyChanges(styleUpdate({ bold: v })); }}
          className={`p-1 rounded-md transition-colors ${isBold ? 'bg-gray-900 text-white shadow-xs font-bold' : 'text-gray-600 hover:text-gray-900'}`}
          title="Bold"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button 
          onMouseDown={keepSelection}
          onClick={() => { if (execOnSelection('italic')) return; const v = !isItalic; setIsItalic(v); applyChanges(styleUpdate({ italic: v })); }}
          className={`p-1 rounded-md transition-colors ${isItalic ? 'bg-gray-900 text-white shadow-xs font-bold' : 'text-gray-600 hover:text-gray-900'}`}
          title="Italic"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button 
          onMouseDown={keepSelection}
          onClick={() => { if (execOnSelection('underline')) return; const v = !isUnderline; setIsUnderline(v); applyChanges(styleUpdate({ underline: v })); }}
          className={`p-1 rounded-md transition-colors ${isUnderline ? 'bg-gray-900 text-white shadow-xs font-bold' : 'text-gray-600 hover:text-gray-900'}`}
          title="Underline"
        >
          <Underline className="w-3.5 h-3.5" />
        </button>
        <button
          onMouseDown={keepSelection}
          onClick={() => {
            if (execOnSelection('removeFormat')) return;
            setIsBold(false); setIsItalic(false); setIsUnderline(false);
            applyChanges({ textStyle: { bold: false, italic: false, underline: false } });
          }}
          className="p-1 rounded-md transition-colors text-gray-600 hover:text-gray-900"
          title="Normal (clear formatting)"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="w-px h-4 bg-gray-200 mx-0.5" />
      
      {/* Alignment */}
      <div className="flex items-center gap-0.5 bg-gray-100 rounded-lg p-0.5">
        <button onMouseDown={keepSelection} onClick={() => { setTextAlign('left'); applyChanges({ textAlign: 'left' }); }} className={`p-1 rounded-md ${textAlign === 'left' ? 'bg-white shadow-xs text-gray-900 font-bold' : 'text-gray-500 hover:text-gray-900'}`} title="Align Left"><AlignLeft className="w-3.5 h-3.5" /></button>
        <button onMouseDown={keepSelection} onClick={() => { setTextAlign('center'); applyChanges({ textAlign: 'center' }); }} className={`p-1 rounded-md ${textAlign === 'center' ? 'bg-white shadow-xs text-gray-900 font-bold' : 'text-gray-500 hover:text-gray-900'}`} title="Align Center"><AlignCenter className="w-3.5 h-3.5" /></button>
        <button onMouseDown={keepSelection} onClick={() => { setTextAlign('right'); applyChanges({ textAlign: 'right' }); }} className={`p-1 rounded-md ${textAlign === 'right' ? 'bg-white shadow-xs text-gray-900 font-bold' : 'text-gray-500 hover:text-gray-900'}`} title="Align Right"><AlignRight className="w-3.5 h-3.5" /></button>
        <button onMouseDown={keepSelection} onClick={() => { setTextAlign('justify'); applyChanges({ textAlign: 'justify' }); }} className={`p-1 rounded-md ${textAlign === 'justify' ? 'bg-white shadow-xs text-gray-900 font-bold' : 'text-gray-500 hover:text-gray-900'}`} title="Justify"><AlignJustify className="w-3.5 h-3.5" /></button>
      </div>

      <div className="w-px h-4 bg-gray-200 mx-0.5" />

      {/* Font Size Steppers */}
      <div className="flex items-center bg-gray-100 rounded-lg px-1 py-0.5">
        <button 
          onClick={() => { const s = Math.max(8, fontSize - 1); setFontSize(s); applyChanges({ fontSize: s }); }} 
          className="p-0.5 text-gray-600 hover:text-gray-900"
          title="Decrease Size"
        >
          <Minus className="w-3 h-3" />
        </button>
        <input
          type="number"
          min="8"
          max="96"
          aria-label="Font size"
          data-control="font-size"
          value={fontSize}
          onChange={(e) => { const n = parseInt(e.target.value, 10); if (!Number.isNaN(n)) { const v = Math.min(96, Math.max(8, n)); setFontSize(v); applyChanges({ fontSize: v }); } }}
          onKeyDown={(e) => e.stopPropagation()}
          className="w-9 text-xs font-mono font-medium text-center bg-transparent outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button 
          onClick={() => { const s = Math.min(72, fontSize + 1); setFontSize(s); applyChanges({ fontSize: s }); }} 
          className="p-0.5 text-gray-600 hover:text-gray-900"
          title="Increase Size"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      {/* Line Height Steppers (px) */}
      <div className="flex items-center bg-gray-100 rounded-lg px-1 py-0.5" title="Line Height">
        <button
          onClick={() => { const v = Math.max(8, Math.round(lineHeight) - 1); setLineHeight(v); applyChanges({ lineHeight: v }); }}
          className="p-0.5 text-gray-600 hover:text-gray-900"
          title="Decrease Line Height"
        >
          <Minus className="w-3 h-3" />
        </button>
        <span className="text-[10px] font-mono font-medium px-1 w-9 text-center">LH {Math.round(lineHeight)}</span>
        <button
          onClick={() => { const v = Math.min(96, Math.round(lineHeight) + 1); setLineHeight(v); applyChanges({ lineHeight: v }); }}
          className="p-0.5 text-gray-600 hover:text-gray-900"
          title="Increase Line Height"
        >
          <Plus className="w-3 h-3" />
        </button>
      </div>

      <div className="w-px h-4 bg-gray-200 mx-0.5" />

      {/* Font Family Dropdown */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowFontDropdown(!showFontDropdown)}
          className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-800 max-w-[100px] truncate flex items-center gap-1 font-medium"
        >
          <span className="truncate">{fontFamily === 'inherit' ? 'Default' : fontFamily}</span>
          <ChevronDown className="w-3 h-3 text-gray-500 flex-shrink-0" />
        </button>
        {showFontDropdown && (
          <div className="absolute top-full mt-1 left-0 bg-white border border-gray-200 rounded-xl shadow-2xl p-1 z-50 w-52 max-h-56 flex flex-col">
            <input
              type="text"
              placeholder="Search font..."
              value={fontSearch}
              onChange={(e) => setFontSearch(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
              style={{ minHeight: 30 }}
              className="px-2 py-1 text-xs border border-gray-200 rounded-md mb-1 outline-none focus:border-gray-900"
              autoFocus
            />
            <div className="overflow-y-auto flex-1">
              {filteredFonts.map(f => (
                <button
                  key={f.name}
                  type="button"
                  onClick={() => {
                    loadFormFont(f.name);
                    setFontFamily(f.name);
                    applyChanges({ fontFamily: f.name });
                    setShowFontDropdown(false);
                  }}
                  className="w-full px-2 py-1 text-left text-xs hover:bg-gray-100 rounded flex justify-between items-center"
                >
                  <span className="truncate" style={{ fontFamily: f.name }}>{f.name}</span>
                  <span className="text-[9px] text-gray-400">{f.type}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="w-px h-4 bg-gray-200 mx-0.5" />

      {/* Color Picker with HexColorPicker */}
      <div className="relative">
        <button
          type="button"
          onMouseDown={keepSelection}
          onClick={() => setShowColorPicker(!showColorPicker)}
          className="p-1 rounded-lg hover:bg-gray-100 flex items-center gap-1 cursor-pointer"
          title="Text Color"
        >
          <div
            className="w-4 h-4 rounded-full border border-gray-300 shadow-2xs"
            style={{ backgroundColor: textColor }}
          />
        </button>
        {showColorPicker && (
          <div className="absolute top-full mt-2 left-0 bg-white border border-gray-200 rounded-xl shadow-2xl p-3 z-50">
            <div className="text-[11px] font-semibold text-gray-700 mb-2">Text Color</div>
            <div className="text-[10px] text-gray-400 mb-2">Applies to the selected text, or to the whole block.</div>
            <div onMouseDown={keepSelection}>
              <HexColorPicker 
                color={/^#/.test(textColor) ? textColor : '#000000'} 
                onChange={(c) => applyColor(c)} 
              />
            </div>
            <HexInput value={/^#/.test(textColor) ? textColor : ''} onChange={(c) => applyColor(c)} />
          </div>
        )}
      </div>

      <div className="w-px h-4 bg-gray-200 mx-0.5" />

      {/* Done Button */}
      <button
        type="button"
        onMouseDown={keepSelection}
        onClick={close}
        className="p-1 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
        title="Done"
      >
        <Check className="w-4 h-4 stroke-[2.5]" />
      </button>
      </div>
    </div>,
    document.body
  );
}
