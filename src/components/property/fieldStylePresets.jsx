import React from 'react'

// Port of the reference builder constants/FieldStylePresets.jsx (same ids, keys and values). WP type alias: select→dropdown. Extensions add presets with the `fieldStylePresets` filter.
export const FIELD_STYLE_PRESETS = {
  email: [
    {
      id: 'standard',
      name: 'Standard Input',
      description: 'Classic standalone input box with external submit button',
      preview: (
        <div className="flex flex-col gap-1 w-full py-1">
          <div className="w-full h-5 border border-gray-300 rounded bg-white px-1.5 flex items-center">
            <div className="h-1.5 w-10 bg-gray-300 rounded" />
          </div>
          <div className="w-12 h-3 bg-blue-600 rounded flex items-center justify-center self-start mt-0.5">
            <div className="h-1 w-6 bg-white/80 rounded" />
          </div>
        </div>
      ),
      isActive: (field) => !field.buttonPlacement || field.buttonPlacement !== 'inside',
      appliedStyles: {
        buttonPlacement: 'none',
        inlineSubmitArrow: false,
      }
    },
    {
      id: 'inline-arrow',
      name: 'Inline Submit Arrow',
      description: 'Compact input with embedded submit arrow icon inside on the right edge',
      preview: (
        <div className="w-full py-1">
          <div className="w-full h-6 border-[1.5px] border-blue-600 bg-white rounded-md px-1.5 flex items-center justify-between shadow-sm">
            <div className="h-1.5 w-8 bg-gray-400 rounded" />
            <div className="w-3.5 h-3.5 rounded bg-blue-50 flex items-center justify-center text-blue-600 text-[10px] font-bold">
              →
            </div>
          </div>
        </div>
      ),
      isActive: (field) => field.buttonPlacement === 'inside' || field.inlineSubmitArrow === true,
      appliedStyles: {
        buttonPlacement: 'inside',
        inlineSubmitArrow: true,
        borderRadius: 8,
        inputBorderColor: '#D1D5DB'
      }
    }
  ],

  radio: [
    {
      id: 'standard',
      name: 'Standard List',
      description: 'Classic vertical or multi-column radio buttons with circles',
      preview: (
        <div className="flex flex-col gap-1 w-full py-1">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-600 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-blue-600" />
            </div>
            <div className="h-1.5 w-12 bg-gray-300 rounded" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full border border-gray-400" />
            <div className="h-1.5 w-10 bg-gray-200 rounded" />
          </div>
        </div>
      ),
      isActive: (field) => !field.radioStyle || field.radioStyle === 'standard',
      appliedStyles: {
        radioStyle: undefined
      }
    },
    {
      id: 'card',
      name: 'Card Grid (Tiers)',
      description: 'Modern selectable cards with active border and price highlights',
      preview: (
        <div className="grid grid-cols-2 gap-1 w-full py-1">
          <div className="border-[1.5px] border-blue-600 bg-blue-50/40 rounded p-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-6 bg-blue-600 rounded" />
              <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            </div>
            <div className="h-1.5 w-4 bg-blue-600 rounded mt-1 font-bold" />
          </div>
          <div className="border border-gray-200 rounded p-1 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-6 bg-gray-400 rounded" />
              <div className="w-1.5 h-1.5 rounded-full border border-gray-300" />
            </div>
            <div className="h-1.5 w-4 bg-gray-400 rounded mt-1" />
          </div>
        </div>
      ),
      isActive: (field) => field.radioStyle === 'card',
      appliedStyles: {
        radioStyle: 'card',
        radioRowColumns: '3',
        radioSelectedColor: '#2563EB'
      }
    }
  ],

  checkbox: [
    {
      id: 'standard',
      name: 'Standard List',
      description: 'Classic square checkboxes',
      preview: (
        <div className="flex flex-col gap-1 w-full py-1">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded bg-blue-600 flex items-center justify-center text-[7px] text-white font-bold leading-none">
              ✓
            </div>
            <div className="h-1.5 w-12 bg-gray-300 rounded" />
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded border border-gray-400" />
            <div className="h-1.5 w-10 bg-gray-200 rounded" />
          </div>
        </div>
      ),
      isActive: (field) => !field.checkboxStyle || field.checkboxStyle === 'standard',
      appliedStyles: {
        checkboxStyle: undefined
      }
    },
    {
      id: 'card',
      name: 'Card Add-ons',
      description: 'Clean boxed cards with checkbox and add-on price tag',
      preview: (
        <div className="flex flex-col gap-1 w-full py-1">
          <div className="border-[1.5px] border-blue-600 bg-blue-50/40 rounded p-1 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded bg-blue-600 flex items-center justify-center text-[6px] text-white">✓</div>
              <div className="h-1.5 w-8 bg-blue-600 rounded" />
            </div>
            <div className="h-1.5 w-4 bg-blue-600 rounded" />
          </div>
          <div className="border border-gray-200 rounded p-1 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded border border-gray-300" />
              <div className="h-1.5 w-8 bg-gray-400 rounded" />
            </div>
            <div className="h-1.5 w-4 bg-gray-400 rounded" />
          </div>
        </div>
      ),
      isActive: (field) => field.checkboxStyle === 'card',
      appliedStyles: {
        checkboxStyle: 'card',
        checkboxSelectedColor: '#2563EB'
      }
    }
  ],

  switch: [
    {
      id: 'standard',
      name: 'Standard Inline',
      description: 'Compact toggle switch next to field label',
      preview: (
        <div className="flex items-center justify-between w-full py-1 px-1">
          <div className="h-1.5 w-10 bg-gray-300 rounded" />
          <div className="w-6 h-3 bg-blue-600 rounded-full flex items-center p-0.5 justify-end">
            <div className="w-2 h-2 bg-white rounded-full shadow" />
          </div>
        </div>
      ),
      isActive: (field) => !field.switchStyle || field.switchStyle === 'standard',
      appliedStyles: {
        switchStyle: undefined
      }
    },
    {
      id: 'card',
      name: 'Card Toggle',
      description: 'Full-width card with title, description, and switch toggle',
      preview: (
        <div className="border-[1.5px] border-blue-600 bg-blue-50/40 rounded p-1.5 flex items-center justify-between w-full">
          <div className="flex flex-col gap-0.5">
            <div className="h-1.5 w-10 bg-gray-800 rounded" />
            <div className="h-1 w-14 bg-gray-400 rounded" />
          </div>
          <div className="w-6 h-3 bg-blue-600 rounded-full flex items-center p-0.5 justify-end">
            <div className="w-2 h-2 bg-white rounded-full shadow" />
          </div>
        </div>
      ),
      isActive: (field) => field.switchStyle === 'card',
      appliedStyles: {
        switchStyle: 'card'
      }
    }
  ],

  number: [
    {
      id: 'standard',
      name: 'Classic Input',
      description: 'Standard numeric input box for typing numbers directly',
      preview: (
        <div className="border border-gray-300 rounded px-2 py-1 bg-white w-full flex items-center justify-between">
          <div className="h-1.5 w-8 bg-gray-400 rounded" />
          <div className="flex flex-col gap-0.5">
            <div className="w-1.5 h-1 bg-gray-400 rounded-sm" />
            <div className="w-1.5 h-1 bg-gray-400 rounded-sm" />
          </div>
        </div>
      ),
      isActive: (field) => !field.numberStyle || field.numberStyle === 'standard',
      appliedStyles: {
        numberStyle: undefined,
        backgroundColor: undefined,
        borderColor: undefined,
        borderRadius: undefined
      }
    },
    {
      id: 'stepper-slider',
      name: 'Stepper + Slider',
      description: 'Interactive card with [- / +] counter box and smooth range slider',
      preview: (
        <div className="border border-gray-200 bg-gray-50/80 rounded-md p-1.5 flex flex-col gap-1.5 w-full">
          <div className="flex items-center justify-between">
            <div className="h-1.5 w-7 bg-gray-800 rounded" />
            <div className="border border-gray-200 bg-white rounded px-1 py-0.5 flex items-center gap-1">
              <span className="text-[7px] text-gray-500 font-bold">-</span>
              <span className="text-[7px] text-orange-600 font-bold">3</span>
              <span className="text-[7px] text-gray-500 font-bold">+</span>
            </div>
          </div>
          <div className="h-1 bg-gray-200 rounded-full w-full relative flex items-center">
            <div className="w-1.5 h-1.5 rounded-full bg-orange-600 absolute left-1/3" />
          </div>
        </div>
      ),
      isActive: (field) => field.numberStyle === 'stepper-slider',
      appliedStyles: {
        numberStyle: 'stepper-slider',
        backgroundColor: '#F9FAFB',
        borderColor: '#E5E7EB',
        borderRadius: 16,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 3
      }
    }
  ]
};

