import { create } from 'zustand'
import { applyFilters, getFieldType } from '../extensions/registry'

export const defaultConfirmations = () => [
  { id: 'default', name: 'Default Confirmation', type: 'message', message: 'Thank you! Your submission has been received.', redirectUrl: '', active: true, conditionalLogic: null }
]

export const defaultNotifications = () => [
  { id: 'default', name: 'Admin Notification', sendTo: 'email', sendToEmail: '', sendToField: '', fromName: '', fromEmail: '', replyTo: '', bcc: '', subject: 'New Form Submission', message: '{all_fields}', active: true, conditionalLogic: null }
]

/**
 * True when `columns` holds nested field lists (an object of column key → fields, e.g. a grid). A `columns` array
 * holds column definitions instead and is never walked as field lists.
 */
export const hasNestedColumns = (item) =>
  !!item && !!item.columns && typeof item.columns === 'object' && !Array.isArray(item.columns)

/** Deep copy for history snapshots and duplicates (no shared references with the live store). */
export const deepClone = (value) => {
  if (value === undefined) return value
  try {
    return structuredClone(value)
  } catch (e) {
    return JSON.parse(JSON.stringify(value))
  }
}

/** Target column of a grid: the requested one when it exists, else the first. */
const pickColumn = (columns, columnKey) =>
  columnKey && Object.prototype.hasOwnProperty.call(columns, columnKey) ? columnKey : (Object.keys(columns)[0] || 'column1')

/** A new field with the defaults its type needs (palette click and drag-and-drop both use this). */
export function createFieldWithDefaults(field) {
  const baseDefaults = {
    id: field.id || crypto.randomUUID(),
    type: field.type,
    name: field.name,
    label: field.label || field.name,
    placeholder: field.placeholder || '',
    required: field.required || false,
    options: field.options || [],
    enableConditionalLogic: field.enableConditionalLogic || field.conditionalLogic?.enabled || false,
    logicAction: field.logicAction || field.conditionalLogic?.action || 'show',
    logicMatch: field.logicMatch || field.conditionalLogic?.match || 'all',
    logicConditions: field.logicConditions || field.conditionalLogic?.rules?.map(r => ({ field: r.fieldId, operator: r.operator, value: r.value })) || [],
    conditionalLogic: {
      enabled: field.enableConditionalLogic || field.conditionalLogic?.enabled || false,
      match: field.logicMatch || field.conditionalLogic?.match || 'all',
      action: field.logicAction || field.conditionalLogic?.action || 'show',
      rules: field.conditionalLogic?.rules || []
    }
  };

  let typeSpecificDefaults = {};
  switch(field.type) {
    case 'consent':
      typeSpecificDefaults = { consentText: 'I agree to the [Terms of Service](/terms) and [Privacy Policy](/privacy)', openInNewTab: true };
      break;
    case 'promo-banner':
      typeSpecificDefaults = { bannerType: 'info', bannerMessage: 'Special offer!', showButton: true, buttonText: 'Shop Now' };
      break;
    case 'trust-badges':
      typeSpecificDefaults = { alignment: 'center', badgeColor: '#6B7280', badges: ['secure','shipping','support'] };
      break;
    case 'faq-accordion':
      typeSpecificDefaults = { themeColor: '#3B82F6', faqItems: [{question:'What is your return policy?',answer:'30 day returns.'}] };
      break;
    case 'countdown-banner':
      typeSpecificDefaults = { countdownText: '🔥 Limited Time!', countdownTime: 3600 };
      break;
    default: {
      // Field types added through registerFieldType() bring their own defaults.
      const registered = getFieldType(field.type)
      if (registered && registered.defaults) {
        typeSpecificDefaults = typeof registered.defaults === 'function' ? (registered.defaults(field) || {}) : { ...registered.defaults }
      }
    }
  }

  return applyFilters('field.create', {
    ...baseDefaults,
    ...typeSpecificDefaults,
    ...field,
  }, field)
}

/** Settings of a new form. Extensions add their own defaults with the `form.defaultSettings` filter. */
export const getDefaultSettings = () => applyFilters('form.defaultSettings', {
  submitButtonText: 'Submit',
  submitButtonAlign: 'left',
  submitButtonBgColor: '#4f46e5',
  submitButtonTextColor: '#ffffff',
  formBgColor: '#ffffff',
  formWidth: 600,
  formPadding: 24,
  borderRadius: 8,
  labelColor: '#374151',
  labelFontSize: 14,
  inputBgColor: '#F9FAFB',
  inputBorderColor: '#d1d5db',
  emailRecipient: '',
  emailSubject: '',
  emailBody: '',
  inputTextColor: '#000000',
  placeholderColor: '#9CA3AF',
  hoverBorderColor: '#6B7280',
  focusBorderColor: '#3B82F6',
  descriptionColor: '#9CA3AF',
  checkboxSelectedColor: '#2563EB',
  checkboxUnselectedColor: '#D1D5DB',
  radioSelectedColor: '#2563EB',
  backgroundImageUrl: '',
  backgroundImageSize: 'cover',
  backgroundImagePosition: 'center',
  backgroundImageRepeat: 'no-repeat',
  fontFamily: 'inherit',
  lineHeight: 20,
  letterSpacing: 0,
  fontSize: 14,
  descriptionFontSize: 13,
  headingH1Size: 32,
  headingH2Size: 28,
  headingH3Size: 24,
  headingH4Size: 20,
  labelFontWeight: 500,
  labelLineHeight: 20,
  wrapperMaxWidth: 600,
  wrapperMaxWidthUnit: 'px',
  labelPlacement: 'top',
  descriptionPlacement: 'below',
  inputBorderWidth: 1,
})

export const useFormStore = create((set) => ({
  fields: [],
  settings: getDefaultSettings(),
  confirmations: defaultConfirmations(),
  notifications: defaultNotifications(),
  activeFieldId: null,
  // Grid column the user clicked on the canvas ({ gridId, colKey, columnKey: 'columnN' }); the grid is selected.
  selectedColumn: null,
  // One-shot request from the canvas to open a builder sidebar tab.
  sidebarRequest: null,
  viewMode: 'edit',
  dragOverContainer: null,
  dragOverIndex: null,
  previewData: {},
  isSubmittedInPreview: false,
  hiddenElements: new Set(),
  hoveredFieldId: null,
  isLogicSidebarOpen: false,

  setIsLogicSidebarOpen: (isLogicSidebarOpen) => set({ isLogicSidebarOpen }),

  setConfirmations: (confirmations) => set({ confirmations: Array.isArray(confirmations) && confirmations.length > 0 ? confirmations : defaultConfirmations() }),
  setNotifications: (notifications) => set({ notifications: Array.isArray(notifications) && notifications.length > 0 ? notifications : defaultNotifications() }),
  addConfirmation: (confirmation) => set(state => ({ confirmations: [...state.confirmations, { ...confirmation, id: `conf-${Date.now()}` }] })),
  updateConfirmation: (id, updates) => set(state => ({ confirmations: state.confirmations.map(c => c.id === id ? { ...c, ...updates } : c) })),
  deleteConfirmation: (id) => set(state => ({ confirmations: state.confirmations.filter(c => c.id !== id) })),
  addNotification: (notification) => set(state => ({ notifications: [...state.notifications, { ...notification, id: `notif-${Date.now()}` }] })),
  updateNotification: (id, updates) => set(state => ({ notifications: state.notifications.map(n => n.id === id ? { ...n, ...updates } : n) })),
  deleteNotification: (id) => set(state => ({ notifications: state.notifications.filter(n => n.id !== id) })),

  toggleHiddenElement: (id) => set((state) => {
    const newSet = new Set(state.hiddenElements)
    if (newSet.has(id)) {
      newSet.delete(id)
    } else {
      newSet.add(id)
    }
    return { hiddenElements: newSet }
  }),
  setHoveredFieldId: (hoveredFieldId) => set({ hoveredFieldId }),

  setFields: (fields) => set({ fields }),
  setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
  setActiveFieldId: (activeFieldId) => set((state) => ({
    activeFieldId,
    selectedColumn: state.selectedColumn && state.selectedColumn.gridId === activeFieldId ? state.selectedColumn : null,
  })),
  setSelectedColumn: (selectedColumn) => set({ selectedColumn }),
  requestSidebarTab: (tab, extra = {}) => set({ sidebarRequest: { tab, ...extra, at: Date.now() } }),
  clearSidebarRequest: () => set({ sidebarRequest: null }),
  setViewMode: (viewMode) => set({ viewMode }),
  setDragOverContainer: (dragOverContainer) => set({ dragOverContainer }),
  setDragOverIndex: (dragOverIndex) => set({ dragOverIndex }),
  resetDragOver: () => set({ dragOverContainer: null, dragOverIndex: null }),
  setPreviewData: (val) =>
    set((state) => ({
      previewData: typeof val === 'function' ? val(state.previewData) : { ...state.previewData, ...val },
    })),
  setIsSubmittedInPreview: (isSubmittedInPreview) => set({ isSubmittedInPreview }),
  resetPreview: () =>
    set((state) => applyFilters('store.resetPreview', {
      previewData: {},
      isSubmittedInPreview: false,
    }, state)),

  addField: (field, parentId = null, index = null, columnKey = null) =>
    set((state) => {
      const newField = createFieldWithDefaults(field);

      if (!parentId) {
        const newFields = [...state.fields];
        if (index !== null) {
          newFields.splice(index, 0, newField);
        } else {
          newFields.push(newField);
        }
        return { fields: newFields, activeFieldId: newField.id };
      }

      const updateNested = (list) => {
        return list.map((item) => {
          if (item.id === parentId && hasNestedColumns(item)) {
            const updatedColumns = { ...item.columns };
            const colKey = pickColumn(updatedColumns, columnKey);
            const colFields = [...(updatedColumns[colKey] || [])];
            if (index !== null) {
              colFields.splice(index, 0, newField);
            } else {
              colFields.push(newField);
            }
            updatedColumns[colKey] = colFields;
            return { ...item, columns: updatedColumns };
          }
          if (hasNestedColumns(item)) {
            const updatedColumns = {};
            Object.keys(item.columns).forEach((key) => {
              updatedColumns[key] = updateNested(item.columns[key]);
            });
            return { ...item, columns: updatedColumns };
          }
          return item;
        });
      };

      return { fields: updateNested(state.fields), activeFieldId: newField.id };
    }),

  removeField: (fieldId) =>
    set((state) => {
      const removeRecursive = (list) => {
        return list
          .filter((item) => item.id !== fieldId)
          .map((item) => {
            if (hasNestedColumns(item)) {
              const updatedColumns = {};
              Object.keys(item.columns).forEach((key) => {
                updatedColumns[key] = removeRecursive(item.columns[key]);
              });
              return { ...item, columns: updatedColumns };
            }
            return item;
          });
      };

      const newFields = removeRecursive(state.fields);
      const nextActiveId = state.activeFieldId === fieldId ? null : state.activeFieldId;
      return { fields: newFields, activeFieldId: nextActiveId };
    }),

  duplicateField: (fieldId) =>
    set((state) => {
      const cloneDeepWithNewIds = (f) => {
        const cloned = { ...deepClone(f), id: crypto.randomUUID() };
        if (hasNestedColumns(cloned)) {
          const newCols = {};
          Object.keys(cloned.columns).forEach((k) => {
            newCols[k] = (cloned.columns[k] || []).map(cloneDeepWithNewIds);
          });
          cloned.columns = newCols;
        }
        return cloned;
      };

      let duplicatedId = null;
      const duplicateRecursive = (list) => {
        const result = [];
        for (const item of list) {
          result.push(item);
          if (item.id === fieldId) {
            const copy = cloneDeepWithNewIds(item);
            copy.label = `${item.label || item.name || 'Field'} (Copy)`;
            duplicatedId = copy.id;
            result.push(copy);
          } else if (hasNestedColumns(item)) {
            const updatedCols = {};
            Object.keys(item.columns).forEach((k) => {
              updatedCols[k] = duplicateRecursive(item.columns[k] || []);
            });
            // Replace the container instead of mutating it: history snapshots may still reference it.
            result[result.length - 1] = { ...item, columns: updatedCols };
          }
        }
        return result;
      };

      const newFields = duplicateRecursive(state.fields);
      return { fields: newFields, activeFieldId: duplicatedId || state.activeFieldId };
    }),

  updateField: (fieldId, updatedProps) =>
    set((state) => {
      const updateRecursive = (list) => {
        return list.map((item) => {
          if (item.id === fieldId) {
            return { ...item, ...updatedProps };
          }
          if (hasNestedColumns(item)) {
            const updatedColumns = {};
            Object.keys(item.columns).forEach((key) => {
              updatedColumns[key] = updateRecursive(item.columns[key]);
            });
            return { ...item, columns: updatedColumns };
          }
          return item;
        });
      };

      return { fields: updateRecursive(state.fields) };
    }),

  moveField: (draggedId, targetId, index = null, columnKey = null) =>
    set((state) => {
      let draggedItem = null;
      const removeDragged = (list) => {
        return list
          .filter((item) => {
            if (item.id === draggedId) {
              draggedItem = item;
              return false;
            }
            return true;
          })
          .map((item) => {
            if (hasNestedColumns(item)) {
              const updatedColumns = {};
              Object.keys(item.columns).forEach((key) => {
                updatedColumns[key] = removeDragged(item.columns[key]);
              });
              return { ...item, columns: updatedColumns };
            }
            return item;
          });
      };

      const fieldsClean = removeDragged(state.fields);

      if (!draggedItem) return {};

      if (!targetId) {
        const newFields = [...fieldsClean];
        if (index !== null) {
          newFields.splice(index, 0, draggedItem);
        } else {
          newFields.push(draggedItem);
        }
        return { fields: newFields };
      }

      const addNested = (list) => {
        return list.map((item) => {
          if (item.id === targetId && hasNestedColumns(item)) {
            const updatedColumns = { ...item.columns };
            const colKey = pickColumn(updatedColumns, columnKey);
            const colFields = [...(updatedColumns[colKey] || [])];
            if (index !== null) {
              colFields.splice(index, 0, draggedItem);
            } else {
              colFields.push(draggedItem);
            }
            updatedColumns[colKey] = colFields;
            return { ...item, columns: updatedColumns };
          }
          if (hasNestedColumns(item)) {
            const updatedColumns = {};
            Object.keys(item.columns).forEach((key) => {
              updatedColumns[key] = addNested(item.columns[key]);
            });
            return { ...item, columns: updatedColumns };
          }
          return item;
        });
      };

      return { fields: addNested(fieldsClean) };
    }),
}))
