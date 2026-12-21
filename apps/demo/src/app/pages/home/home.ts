import { NgxsmkTableRow, NgxsmkTableHeaderCell, NgxsmkTableCell } from '@ngxsmk/core/table-cell';
import { NgxsmkFlex } from '@ngxsmk/core/flex';
import { NgxsmkButtonGroup } from '@ngxsmk/core/button-group';
import { NgxsmkStatusDot } from '@ngxsmk/core/status-dot';
import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { NgxsmkCard } from '@ngxsmk/core/card';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkLink } from '@ngxsmk/core/link';
import {
  Component,
  inject,
  signal,
  computed,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DemoPreset } from '../../core/demo-preset';
import { AppNav } from '../../nav/nav';
import { DemoFooter } from '../../core/demo-footer';
import { SHOWCASE_GROUPS } from '../../core/showcase-catalog';
import { NgxsmkThemeService } from '@ngxsmk/theme';
import { APP_VERSION } from '../../core/version';

import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkSparkline } from '@ngxsmk/core/sparkline';
import { NgxsmkStat } from '@ngxsmk/core/stat';
import { NgxsmkSwitch } from '@ngxsmk/core/switch';
import { NgxsmkCheckbox } from '@ngxsmk/core/checkbox';
import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkToast } from '@ngxsmk/core/toast';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'home-page',
  standalone: true,
  imports: [
    NgxsmkTableRow,
    NgxsmkTableHeaderCell,
    NgxsmkTableCell,
    NgxsmkFlex,
    NgxsmkButtonGroup,
    NgxsmkStatusDot,
    NgxsmkText,
    NgxsmkCode,
    NgxsmkCard,
    NgxsmkHeading,
    NgxsmkLink,
    FormsModule,
    RouterLink,
    AppNav,
    DemoFooter,
    NgxsmkButton,
    NgxsmkBadge,
    NgxsmkStat,
    NgxsmkSparkline,
    NgxsmkSwitch,
    NgxsmkCheckbox,
    NgxsmkInputDirective,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage implements OnInit {
  protected readonly appVersion = APP_VERSION;
  protected readonly theme = inject(NgxsmkThemeService);
  private readonly toast = inject(NgxsmkToast);

  protected readonly installCommand = 'npm install @ngxsmk/core @ngxsmk/theme';
  protected readonly hasCopiedInstall = signal(false);
  protected readonly hasCopiedSnippet = signal(false);

  protected readonly preset = inject(DemoPreset);
  protected readonly activePreset = this.preset.active;
  protected readonly presetList = [
    { name: 'ink', label: 'Ink', primary: '#0F766E' },
    { name: 'emerald', label: 'Emerald', primary: '#059669' },
    { name: 'violet', label: 'Violet', primary: '#7C3AED' },
    { name: 'rose', label: 'Rose', primary: '#E11D48' },
    { name: 'neutral', label: 'Graphite', primary: '#52525B' },
  ];

  protected readonly categoryCards = SHOWCASE_GROUPS.flatMap((g) =>
    g.categories.map((c) => ({
      path: c.path,
      label: c.label,
      count: c.items.length,
      preview: c.items.slice(0, 4).join(' · '),
    })),
  );

  protected readonly previewTabs = [
    'chart',
    'button',
    'badge',
    'switch',
    'checkbox',
    'input',
    'stat',
  ] as const;
  protected readonly chartStyles = ['area', 'bar'] as const;
  protected readonly sandboxTab = signal<(typeof this.previewTabs)[number]>('chart');
  protected readonly sandboxInput = signal('');
  protected readonly chartVariant = signal<'area' | 'bar'>('area');
  protected readonly visits = [
    164, 196, 180, 236, 220, 284, 312, 288, 246, 275, 254, 330, 358, 346, 411, 388, 343, 380, 407,
    383, 420, 496, 464, 510, 458, 472, 530, 504, 586, 622,
  ];
  protected readonly visitTotal = this.visits.reduce((a, b) => a + b, 0).toLocaleString('en-US');
  protected readonly sandboxVariant = signal<'primary' | 'secondary' | 'outline' | 'ghost'>(
    'primary',
  );
  protected readonly badgeVariant = signal<'primary' | 'outline'>('primary');
  protected readonly sandboxSize = signal<'sm' | 'md' | 'lg'>('md');
  protected readonly sandboxSwitchVal = signal(true);
  protected readonly sandboxCheckboxVal = signal(true);

  protected readonly sandboxSnippet = computed(() => {
    const tab = this.sandboxTab();
    if (tab === 'chart') {
      return `<ngxsmk-sparkline variant="${this.chartVariant()}" [data]="[${this.visits.join(', ')}]" />`;
    }
    const variant = this.sandboxVariant();
    const size = this.sandboxSize();
    if (tab === 'button') {
      return `<button ngxsmk-button variant="${variant}" size="${size}">Deploy Signals</button>`;
    } else if (tab === 'badge') {
      return `<ngxsmk-badge variant="${this.badgeVariant()}">Signals Native</ngxsmk-badge>`;
    } else if (tab === 'switch') {
      return `<ngxsmk-switch [(checked)]="enabled">Zoneless Change Detection</ngxsmk-switch>`;
    } else if (tab === 'checkbox') {
      return `<ngxsmk-checkbox [(checked)]="standalone">Standalone Imports</ngxsmk-checkbox>`;
    } else if (tab === 'input') {
      return `<input ngxsmkInput aria-label="Sample input" placeholder="Type to update the signal" />`;
    } else {
      return `<ngxsmk-stat label="Signal Throughput" value="7.4M/s" trend="up" />`;
    }
  });

  protected readonly liveState = computed(() => {
    const tab = this.sandboxTab();
    if (tab === 'chart') return `variant="${this.chartVariant()}", points=${this.visits.length}`;
    if (tab === 'button') {
      return `variant="${this.sandboxVariant()}", size="${this.sandboxSize()}"`;
    } else if (tab === 'badge') {
      return `variant="${this.badgeVariant()}"`;
    } else if (tab === 'switch') {
      return `checked=${this.sandboxSwitchVal()}`;
    } else if (tab === 'stat') {
      return `trend="up", value="7.4M/s"`;
    } else if (tab === 'checkbox') {
      return `checked=${this.sandboxCheckboxVal()}`;
    } else {
      return `value=${JSON.stringify(this.sandboxInput())}`;
    }
  });

  protected readonly trustBadges = [
    { id: 'components', label: 'Components', value: '260+', detail: 'Secondary entry points' },
    { id: 'zoneless', label: 'Zoneless', value: 'CI gated', detail: 'Zero Zone.js chunks' },
    { id: 'a11y', label: 'Accessibility', value: 'WCAG AA', detail: 'Keyboard + ARIA 1.2' },
    { id: 'bundles', label: 'Bundle size', value: '1.2 kB', detail: 'Per-primitive Brotli' },
    { id: 'tokens', label: 'Theming', value: '150+ vars', detail: 'Pure CSS custom props' },
    { id: 'agents', label: 'AI & MCP', value: '@ngxsmk/mcp', detail: 'Agent-ready registry' },
  ];

  protected readonly features = [
    {
      key: 'signals',
      tag: 'Reactivity',
      title: 'Signals-Native Reactivity',
      desc: 'Built exclusively with Angular signals (input, model, output, computed). Predictable reactive state without Zone.js patching.',
    },
    {
      key: 'zoneless',
      tag: 'Performance',
      title: '100% Zoneless Architecture',
      desc: 'CI-verified zero Zone.js references across every FESM bundle. Sub-millisecond updates with fine-grained DOM bindings.',
    },
    {
      key: 'tokens',
      tag: 'Design Tokens',
      title: 'Universal Token Engine',
      desc: 'Every color, radius, elevation, and z-index layer is driven by --ngxsmk-* CSS custom properties. Switch presets live without rebuilding.',
    },
    {
      key: 'a11y',
      tag: 'WCAG 2.2',
      title: 'Accessible By Default',
      desc: 'Focus traps, roving tabindex, live-region announcements, reduced-motion respect, and full keyboard semantics built into every primitive.',
    },
    {
      key: 'enterprise',
      tag: 'Enterprise',
      title: 'Data Grids & Workbenches',
      desc: 'Virtualized tables, Kanban boards, Gantt timelines, spreadsheets, pivot tables, flow editors, and query builders ready out of the box.',
    },
    {
      key: 'ai',
      tag: 'AI & MCP',
      title: 'Built-In MCP & AI UI Kit',
      desc: '30 AI interface primitives (streaming text, reasoning timeline, tool calls, citations) plus a stdio MCP server for coding agents.',
    },
  ];

  protected readonly comparisonRows = [
    {
      capability: 'Signals & Zoneless Native',
      ngxsmk: '100% Signals · 0 Zone.js',
      material: 'Hybrid · Zone.js dependent',
      primeng: 'Legacy CD · Partial signals',
    },
    {
      capability: 'Design Token Engine',
      ngxsmk: '150+ Pure CSS Tokens',
      material: 'Sass / M3 mixins',
      primeng: 'Sass theme files',
    },
    {
      capability: 'AI Coding Tools & MCP',
      ngxsmk: 'Built-in MCP (@ngxsmk/mcp)',
      material: 'None',
      primeng: 'None',
    },
    {
      capability: 'Secondary Entry Points',
      ngxsmk: 'Per-component (@ngxsmk/core/*)',
      material: 'Module-level entries',
      primeng: 'Coarse bundles',
    },
    {
      capability: 'Cross-Platform Ionic Sync',
      ngxsmk: 'provideNgxsmkIonicTheme()',
      material: 'Not supported',
      primeng: 'Web only',
    },
    {
      capability: 'Core Primitive Footprint',
      ngxsmk: '1.2 kB Brotli (Button)',
      material: '~14+ kB per module',
      primeng: '~20+ kB per module',
    },
  ];

  ngOnInit(): void {
    try {
      const stored = document.defaultView?.localStorage?.getItem('ngxsmk-theme-mode') ?? null;
      if (!stored) this.theme.setMode('light');
    } catch {
      /* noop */
    }
  }

  protected async copyInstallCommand(): Promise<void> {
    await this.copy(this.installCommand, this.hasCopiedInstall);
  }

  protected async copySnippet(): Promise<void> {
    await this.copy(this.sandboxSnippet(), this.hasCopiedSnippet);
  }

  private async copy(text: string, copied: typeof this.hasCopiedInstall): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
      copied.set(true);
      this.toast.success('Copied to clipboard');
      setTimeout(() => copied.set(false), 1800);
    } catch {
      this.toast.error('Clipboard unavailable', 'Allow clipboard access and try again.');
    }
  }

  protected applyPreset(name: string): void {
    this.preset.apply(name);
    this.toast.success('Theme updated', `Applied ${name} token preset`);
  }
}
