export type ShowcaseRoute =
  | 'content-typography'
  | 'navigation'
  | 'layout'
  | 'forms'
  | 'feedback'
  | 'data-display'
  | 'overlay'
  | 'charts'
  | 'ai'
  | 'enterprise'
  | 'utilities';

export type RegistryCategory =
  | 'content-typography'
  | 'form'
  | 'layout'
  | 'navigation'
  | 'data-display'
  | 'feedback'
  | 'overlay'
  | 'chart'
  | 'ai'
  | 'enterprise'
  | 'utility'
  | 'other';

export interface ShowcaseCategory {
  path: ShowcaseRoute;
  label: string;
  items: string[];
}

export interface ShowcaseCategoryGroup {
  label: string;
  icon: string;
  categories: ShowcaseCategory[];
}

export interface ShowcaseLinkTarget {
  commands: string[];
  fragment?: string;
  category: RegistryCategory;
}

export const SHOWCASE_SLUG_OVERRIDES: Record<string, string> = {
  'Let & RxLet': 'let',
  'Animation Directives': 'animation',
  'Playground Container': 'playground',
  'Command Palette': 'spotlight-command-palette-new',
  'Prompt Carousel': 'prompt-carousel-new',
};

export function toShowcaseSlug(item: string): string {
  const override = SHOWCASE_SLUG_OVERRIDES[item];
  if (override) return override;
  return item
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const SHOWCASE_GROUPS: ShowcaseCategoryGroup[] = [
  {
    label: 'Content',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>',
    categories: [
      {
        path: 'content-typography',
        label: 'Content & Typography',
        items: [
          'Heading',
          'Text',
          'Blockquote',
          'Code',
          'Kbd',
          'Link',
          'Thumbnail',
          'Timestamp',
          'Token',
          'Citation',
          'Markdown',
        ],
      },
    ],
  },
  {
    label: 'Navigation',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    categories: [
      {
        path: 'navigation',
        label: 'Navigation',
        items: [
          'Breadcrumb Item',
          'Breadcrumb',
          'Menubar',
          'Stepper',
          'Outline',
          'Tab Menu',
          'Nav Icon',
          'Nav Heading Menu',
          'Side Nav',
          'Top Nav',
          'Mega Menu',
          'Mobile Nav',
          'Link Provider',
          'Pagination',
          'Dock',
          'Scroll Spy',
        ],
      },
    ],
  },
  {
    label: 'Layout',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    categories: [
      {
        path: 'layout',
        label: 'Layout',
        items: [
          'Center',
          'Section',
          'Container',
          'Grid',
          'Flex',
          'HStack',
          'VStack',
          'Stack',
          'Divider',
          'Aspect Ratio',
          'Spacer',
          'Collapsible',
          'Resizable',
          'App Shell',
          'Form Layout',
          'Resize Handle',
          'Layout regions',
          'Masonry Grid',
        ],
      },
    ],
  },
  {
    label: 'Forms',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    categories: [
      {
        path: 'forms',
        label: 'Forms',
        items: [
          'Button',
          'Button Group',
          'Toggle Button',
          'Toggle Button Group',
          'Split Button',
          'FAB',
          'Expanding Arrow Button',
          'Input',
          'Textarea',
          'Number Input',
          'Select',
          'Multi Select',
          'Autocomplete',
          'Combobox',
          'Typeahead',
          'Power Search',
          'Checkbox',
          'Checkbox List',
          'Radio',
          'Switch',
          'Slider',
          'Time Picker',
          'Input Mask',
          'Icon',
          'Date Picker',
          'Signal Date Picker',
          'Telephone input',
          'Segmented Control',
          'Chip Group',
          'Selector',
          'Multi Selector',
          'Tokenizer',
          'Input Group',
          'Field',
          'Form Field',
          'Checkbox List Item',
          'Color Picker',
          'File Upload',
          'Date Range Picker',
          'Signal Date Range Picker',
          'Transfer',
          'Signature Pad',
          'OTP Input',
          'Pin Input',
          'Rating',
          'Rich Text Editor',
          'Range Slider',
          'Credit Card Input',
          'Password Strength Meter',
          'Tree Select',
        ],
      },
    ],
  },
  {
    label: 'Feedback',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
    categories: [
      {
        path: 'feedback',
        label: 'Feedback',
        items: [
          'Alert',
          'Banner',
          'Badge',
          'Progress',
          'Progress Circle',
          'Meter',
          'Skeleton',
          'Spinner',
          'Empty State',
          'Status Dot',
          'Toast',
          'Notification Center',
          'Pull to Refresh',
        ],
      },
    ],
  },
  {
    label: 'Data Display',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/></svg>',
    categories: [
      {
        path: 'data-display',
        label: 'Data Display',
        items: [
          'Tabs',
          'Accordion',
          'Avatar',
          'Tag',
          'Chip',
          'Table',
          'Data Table',
          'List',
          'Metadata List',
          'Overflow List',
          'Stat',
          'Stat Trend Card',
          'Status Dot',
          'Card',
          'File Tree',
          'Tree View',
          'Timeline Stepper',
          'Code Editor',
          'Filter Builder',
          'Carousel',
          'Compare Image',
          'Image Cropper',
          'QR Code',
          'Virtual Scroll',
          'Calendar Heatmap',
        ],
      },
    ],
  },
  {
    label: 'Overlay',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><rect x="3" y="6" width="18" height="12" rx="2"/></svg>',
    categories: [
      {
        path: 'overlay',
        label: 'Overlay',
        items: [
          'Dialog',
          'Alert Dialog',
          'Imperative Dialog',
          'Imperative Alert Dialog',
          'Morph Modal',
          'Tooltip',
          'Popover',
          'Hover Card',
          'Sheet',
          'Dropdown Menu',
          'Context Menu',
          'Lightbox',
          'Command Palette',
          'Tour',
        ],
      },
    ],
  },
  {
    label: 'Charts',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    categories: [
      {
        path: 'charts',
        label: 'Charts',
        items: [
          'Line Chart',
          'Bar Chart',
          'Pie Chart',
          'Area Chart',
          'Scatter Chart',
          'Candlestick Chart',
          'Heatmap',
          'Dashboard',
          'Sparkline',
          'Gauge Meter',
        ],
      },
    ],
  },
  {
    label: 'AI',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h2v2a4 4 0 0 0 8 0v-2h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4z"/></svg>',
    categories: [
      {
        path: 'ai',
        label: 'AI',
        items: [
          'Agent Card',
          'Interactive AI Chat Assistant',
          'Chat Window',
          'Chat Input',
          'Chat Layout',
          'Chat Message',
          'Chat Message Bubble',
          'Chat Message Metadata',
          'Chat System Message',
          'Chat Send Button & Dictation Button',
          'Chat Tokenized Text',
          'Conversation List',
          'Composer Drawer',
          'Streaming Text',
          'Markdown Viewer',
          'Code Block',
          'Diff Viewer',
          'Citation Viewer',
          'Tool Call Viewer',
          'Reasoning Timeline',
          'Memory Viewer',
          'Voice Input',
          'Audio Player',
          'Image Viewer',
          'Audio Visualizer',
          'Token Counter',
          'AI Prompt Input',
          'AI Thinking Indicator',
          'Prompt Carousel',
          'Prompt Library',
        ],
      },
    ],
  },
  {
    label: 'Enterprise',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    categories: [
      {
        path: 'enterprise',
        label: 'Enterprise',
        items: [
          'Kanban Board',
          'Scheduler',
          'Timeline Gantt',
          'Workflow Builder',
          'Rule Builder',
          'Spreadsheet',
          'Pivot Table',
          'Diagram Builder',
          'Flow Editor',
          'JSON Viewer',
          'Terminal',
          'Org Chart',
          'Query Builder',
        ],
      },
    ],
  },
  {
    label: 'Utilities',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    categories: [
      {
        path: 'utilities',
        label: 'Utilities & Hooks',
        items: [
          'Visually Hidden',
          'Focus Trap',
          'Click Outside',
          'Keyboard Shortcut',
          'Copy to Clipboard',
          'Scroll Lock',
          'Resize Observer',
          'Intersection Observer',
          'Lazy Load',
          'Media Query',
          'Media Theme',
          'Let & RxLet',
          'Animation Directives',
          'Playground Container',
        ],
      },
    ],
  },
];

const ROUTE_TO_CATEGORY: Record<ShowcaseRoute, RegistryCategory> = {
  'content-typography': 'content-typography',
  navigation: 'navigation',
  layout: 'layout',
  forms: 'form',
  feedback: 'feedback',
  'data-display': 'data-display',
  overlay: 'overlay',
  charts: 'chart',
  ai: 'ai',
  enterprise: 'enterprise',
  utilities: 'utility',
};

const SLUG_TO_ROUTE = new Map<string, ShowcaseRoute>();
for (const group of SHOWCASE_GROUPS) {
  for (const cat of group.categories) {
    for (const item of cat.items) {
      const slug = toShowcaseSlug(item);
      if (!SLUG_TO_ROUTE.has(slug)) {
        SLUG_TO_ROUTE.set(slug, cat.path);
      }
    }
  }
}

const COMPONENT_TARGET_OVERRIDES: Record<
  string,
  { route: ShowcaseRoute | 'themes'; fragment?: string }
> = {
  NgxsmkAiChat: { route: 'ai', fragment: 'interactive-ai-chat-assistant' },
  NgxsmkAnimate: { route: 'utilities', fragment: 'animation' },
  NgxsmkPresence: { route: 'utilities', fragment: 'animation' },
  NgxsmkAvatarGroupOverflow: { route: 'data-display', fragment: 'avatar' },
  NgxsmkAvatarStatusDot: { route: 'data-display', fragment: 'avatar' },
  NgxsmkChartDashboard: { route: 'charts', fragment: 'dashboard' },
  NgxsmkHeatmapChart: { route: 'charts', fragment: 'heatmap' },
  NgxsmkChatComposerDrawer: { route: 'ai', fragment: 'composer-drawer' },
  NgxsmkChatComposerTokenElement: { route: 'ai', fragment: 'chat-tokenized-text' },
  NgxsmkChatDictationButton: { route: 'ai', fragment: 'chat-send-button-dictation-button' },
  NgxsmkChatSendButton: { route: 'ai', fragment: 'chat-send-button-dictation-button' },
  NgxsmkChatLayoutScrollButton: { route: 'ai', fragment: 'chat-layout' },
  NgxsmkCommandPalette: { route: 'overlay', fragment: 'spotlight-command-palette-new' },
  NgxsmkDatePicker: { route: 'forms', fragment: 'signal-date-picker' },
  NgxsmkDateRangePicker: { route: 'forms', fragment: 'signal-date-range-picker' },
  NgxsmkFieldLabel: { route: 'forms', fragment: 'field' },
  NgxsmkFieldStatus: { route: 'forms', fragment: 'field' },
  NgxsmkGauge: { route: 'charts', fragment: 'gauge-meter' },
  NgxsmkHStack: { route: 'layout', fragment: 'hstack' },
  NgxsmkVStack: { route: 'layout', fragment: 'vstack' },
  NgxsmkStack: { route: 'layout', fragment: 'stack' },
  NgxsmkStackItem: { route: 'layout', fragment: 'hstack-vstack-stack' },
  NgxsmkInputGroup: { route: 'forms', fragment: 'input-group' },
  NgxsmkInputGroupText: { route: 'forms', fragment: 'input-group' },
  NgxsmkLayout: { route: 'layout', fragment: 'layout-regions' },
  NgxsmkLayoutHeader: { route: 'layout', fragment: 'layout-regions' },
  NgxsmkLayoutContent: { route: 'layout', fragment: 'layout-regions' },
  NgxsmkLayoutFooter: { route: 'layout', fragment: 'layout-regions' },
  NgxsmkLayoutPanel: { route: 'layout', fragment: 'layout-regions' },
  NgxsmkListItem: { route: 'data-display', fragment: 'list' },
  NgxsmkPromptCarousel: { route: 'ai', fragment: 'prompt-carousel-new' },
  NgxsmkPromptInput: { route: 'ai', fragment: 'ai-prompt-input' },
  NgxsmkStatusDot: { route: 'feedback', fragment: 'status-dot' },
  NgxsmkTableCell: { route: 'data-display', fragment: 'table-composed' },
  NgxsmkTableHeaderCell: { route: 'data-display', fragment: 'table-composed' },
  NgxsmkTableRow: { route: 'data-display', fragment: 'table-composed' },
  NgxsmkThemeBuilder: { route: 'themes' },
  NgxsmkToaster: { route: 'feedback', fragment: 'toast' },
};

/**
 * Resolves any @ngxsmk component class name (plus optional entryPoint) to its
 * canonical showcase route, anchor fragment, and explorer category.
 */
export function resolveComponentShowcase(name: string, entryPoint?: string): ShowcaseLinkTarget {
  const override = COMPONENT_TARGET_OVERRIDES[name];
  if (override) {
    if (override.route === 'themes') {
      return { commands: ['/themes'], category: 'utility' };
    }
    return {
      commands: ['/showcase', override.route],
      fragment: override.fragment,
      category: ROUTE_TO_CATEGORY[override.route],
    };
  }

  const nameSlug = name
    .replace(/^Ngxsmk/, '')
    .replace(/Directive$|Component$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

  const nameRoute = SLUG_TO_ROUTE.get(nameSlug);
  if (nameRoute) {
    return {
      commands: ['/showcase', nameRoute],
      fragment: nameSlug,
      category: ROUTE_TO_CATEGORY[nameRoute],
    };
  }

  if (entryPoint) {
    const epSlug = entryPoint.replace(/^@ngxsmk\/[^/]+\//, '');
    const epRoute = SLUG_TO_ROUTE.get(epSlug);
    if (epRoute) {
      return {
        commands: ['/showcase', epRoute],
        fragment: epSlug,
        category: ROUTE_TO_CATEGORY[epRoute],
      };
    }
  }

  return {
    commands: ['/showcase', 'content-typography'],
    fragment: nameSlug,
    category: 'other',
  };
}
