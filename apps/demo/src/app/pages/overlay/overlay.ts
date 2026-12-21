import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkDialog, NgxsmkDialogFooter } from '@ngxsmk/core/dialog';
import { NgxsmkAlertDialog } from '@ngxsmk/core/alert-dialog';
import { NgxsmkTooltip } from '@ngxsmk/core/tooltip';
import { NgxsmkHoverCard } from '@ngxsmk/core/hover-card';
import { NgxsmkSheet, NgxsmkSheetSide } from '@ngxsmk/core/sheet';
import { NgxsmkDropdownMenu, NgxsmkDropdownMenuItem } from '@ngxsmk/core/dropdown-menu';
import { NgxsmkContextMenu, NgxsmkContextMenuItem } from '@ngxsmk/core/context-menu';
import { NgxsmkLightbox, NgxsmkLightboxImage } from '@ngxsmk/core/lightbox';
import { NgxsmkThumbnail } from '@ngxsmk/core/thumbnail';
import {
  NgxsmkImperativeDialog,
  NgxsmkImperativeAlertDialog,
} from '@ngxsmk/core/imperative-dialog';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkCommandPalette, CommandItem } from '@ngxsmk/core/command-palette';
import { NgxsmkPopover, NgxsmkPopoverTrigger } from '@ngxsmk/core/popover';
import {
  NgxsmkMorphModal,
  NgxsmkMorphModalTrigger,
  NgxsmkMorphModalContent,
  NgxsmkMorphModalClose,
} from '@ngxsmk/core/morph-modal';
import { NgxsmkTour, type NgxsmkTourStep } from '@ngxsmk/core/tour';
import { NgxsmkThemeService } from '@ngxsmk/theme';
import { viewChildren, Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CategoryHeading } from '../../showcase/category-heading';
import { ShowcaseExample } from '../../showcase/showcase-example';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'overlay-page',
  standalone: true,
  imports: [
    NgxsmkText,
    NgxsmkHeading,
    CategoryHeading,
    ShowcaseExample,
    NgxsmkButton,
    NgxsmkDialog,
    NgxsmkDialogFooter,
    NgxsmkAlertDialog,
    NgxsmkTooltip,
    NgxsmkHoverCard,
    NgxsmkSheet,
    NgxsmkDropdownMenu,
    NgxsmkContextMenu,
    NgxsmkLightbox,
    NgxsmkThumbnail,
    NgxsmkCommandPalette,
    NgxsmkPopover,
    NgxsmkPopoverTrigger,
    NgxsmkMorphModal,
    NgxsmkMorphModalTrigger,
    NgxsmkMorphModalContent,
    NgxsmkMorphModalClose,
    NgxsmkTour,
    TranslatePipe,
  ],
  template: `
    <demo-category-heading [examples]="examples()">
      <h1 class="ngxsmk-page-title">{{ 'category.overlay' | translate }}</h1>
      <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-page-desc">
        {{ 'overlay.desc' | translate }}
      </ngxsmk-text>
    </demo-category-heading>

    <showcase-example
      anchor="dialog"
      [title]="'overlay.dialog' | translate"
      [description]="'overlay.dialogDesc' | translate"
      [code]="codeDialog"
      [component]="NgxsmkDialog"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button (click)="dialogOpen.set(true)">
          {{ 'overlay.openDialog' | translate }}
        </button>
      </div>

      <ngxsmk-dialog [(open)]="dialogOpen" [title]="'overlay.deleteFile' | translate">
        {{ 'overlay.deleteFileBody' | translate }}
        <div ngxsmkDialogFooter>
          <button ngxsmk-button variant="outline" (click)="dialogOpen.set(false)">
            {{ 'overlay.cancel' | translate }}
          </button>
          <button ngxsmk-button variant="destructive" (click)="onDeleted()">
            {{ 'overlay.delete' | translate }}
          </button>
        </div>
      </ngxsmk-dialog>
    </showcase-example>

    <showcase-example
      [title]="'overlay.alertDialog' | translate"
      [description]="'overlay.alertDialogDesc' | translate"
      [code]="codeAlertDialog"
      [component]="NgxsmkAlertDialog"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button variant="outline" (click)="infoAlertOpen.set(true)">
          {{ 'overlay.infoAlert' | translate }}
        </button>
        <button ngxsmk-button variant="destructive" (click)="destructiveAlertOpen.set(true)">
          {{ 'overlay.destructiveAlert' | translate }}
        </button>
      </div>

      <ngxsmk-alert-dialog
        [(open)]="infoAlertOpen"
        [title]="'overlay.saveChanges' | translate"
        [message]="'overlay.saveChangesMsg' | translate"
        [confirmLabel]="'overlay.save' | translate"
        variant="info"
        (confirmed)="setAction('Alert confirmed')"
        (cancelled)="setAction('Alert cancelled')"
      />

      <ngxsmk-alert-dialog
        [(open)]="destructiveAlertOpen"
        [title]="'overlay.deleteProject' | translate"
        [message]="'overlay.deleteProjectMsg' | translate"
        [confirmLabel]="'overlay.delete' | translate"
        variant="destructive"
        (confirmed)="setAction('Project deleted')"
        (cancelled)="setAction('Delete cancelled')"
      />

      @if (lastAction()) {
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'overlay.lastAction' | translate: { action: lastAction() } }}
        </ngxsmk-text>
      }
    </showcase-example>

    <showcase-example
      [title]="'overlay.tooltip' | translate"
      [description]="'overlay.tooltipDesc' | translate"
      [code]="codeTooltip"
      [component]="NgxsmkTooltip"
      apiSelector="[ngxsmkTooltip]"
    >
      <div class="ngxsmk-demo-row">
        <button
          ngxsmk-button
          variant="outline"
          [ngxsmkTooltip]="'overlay.appearsAbove' | translate"
          tooltipPosition="top"
        >
          {{ 'overlay.top' | translate }}
        </button>
        <button
          ngxsmk-button
          variant="outline"
          [ngxsmkTooltip]="'overlay.appearsBelow' | translate"
          tooltipPosition="bottom"
        >
          {{ 'overlay.bottom' | translate }}
        </button>
        <button
          ngxsmk-button
          variant="outline"
          [ngxsmkTooltip]="'overlay.appearsLeft' | translate"
          tooltipPosition="left"
        >
          {{ 'overlay.left' | translate }}
        </button>
        <button
          ngxsmk-button
          variant="outline"
          [ngxsmkTooltip]="'overlay.appearsRight' | translate"
          tooltipPosition="right"
        >
          {{ 'overlay.right' | translate }}
        </button>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'overlay.hoverCard' | translate"
      [description]="'overlay.hoverCardDesc' | translate"
      [code]="codeHoverCard"
      [component]="NgxsmkHoverCard"
      [customize]="customizeNgxsmkHoverCard"
    >
      <ngxsmk-hover-card>
        <button ngxsmkHoverCardTrigger ngxsmk-button variant="ghost">&#64;ada_lovelace</button>
        <div class="ngxsmk-demo-stack">
          <strong>Ada Lovelace</strong>
          <span class="ngxsmk-demo-hint">{{ 'overlay.adaDesc' | translate }}</span>
        </div>
      </ngxsmk-hover-card>
    </showcase-example>

    <showcase-example
      [title]="'overlay.sheet' | translate"
      [description]="'overlay.sheetDesc' | translate"
      [code]="codeSheet"
      [component]="NgxsmkSheet"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button variant="outline" (click)="openSheet('left')">
          {{ 'overlay.openLeft' | translate }}
        </button>
        <button ngxsmk-button variant="outline" (click)="openSheet('right')">
          {{ 'overlay.openRight' | translate }}
        </button>
        <button ngxsmk-button variant="outline" (click)="openSheet('bottom')">
          {{ 'overlay.openBottom' | translate }}
        </button>
      </div>

      <ngxsmk-sheet
        [(open)]="sheetOpen"
        [side]="sheetSide()"
        [title]="'overlay.settings' | translate"
      >
        <div class="ngxsmk-demo-stack">
          <ngxsmk-text variant="inherit" color="inherit">
            {{ 'overlay.sheetBody' | translate: { side: sheetSide() } }}
          </ngxsmk-text>
          <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
            'overlay.dismissHint' | translate
          }}</ngxsmk-text>
          <button ngxsmk-button (click)="sheetOpen.set(false)">
            {{ 'overlay.done' | translate }}
          </button>
        </div>
      </ngxsmk-sheet>
    </showcase-example>

    <showcase-example
      [title]="'overlay.dropdownMenu' | translate"
      [description]="'overlay.dropdownMenuDesc' | translate"
      [code]="codeDropdown"
      [component]="NgxsmkDropdownMenu"
      [customize]="customizeNgxsmkDropdownMenu"
    >
      <ngxsmk-dropdown-menu [items]="menuItems">
        <button ngxsmkDropdownTrigger ngxsmk-button variant="outline">
          {{ 'overlay.actions' | translate }} &#9662;
        </button>
      </ngxsmk-dropdown-menu>

      @if (lastAction()) {
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'overlay.lastAction' | translate: { action: lastAction() } }}
        </ngxsmk-text>
      }
    </showcase-example>

    <showcase-example
      [title]="'overlay.contextMenu' | translate"
      [description]="'overlay.contextMenuDesc' | translate"
      [code]="codeContextMenu"
      [component]="NgxsmkContextMenu"
      [customize]="customizeNgxsmkContextMenu"
    >
      <div
        class="ngxsmk-sc-surface"
        style="width:100%;padding:2rem;text-align:center;cursor:context-menu"
        (contextmenu)="onContextMenu($event, cm)"
      >
        {{ 'overlay.rightClick' | translate }}
        <ngxsmk-context-menu #cm [items]="menuItems" />
      </div>
    </showcase-example>

    <showcase-example
      [title]="'overlay.lightbox' | translate"
      [description]="'overlay.lightboxDesc' | translate"
      [code]="codeLightbox"
      [component]="NgxsmkLightbox"
      [customize]="customizeNgxsmkLightbox"
    >
      <ngxsmk-lightbox #lb [images]="galleryImages" [(open)]="lightboxOpen">
        <div class="ngxsmk-demo-row">
          @for (image of galleryImages; track image.src; let i = $index) {
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              type="button"
              class="ngxsmk-lightbox-thumb"
              [attr.aria-label]="image.alt ?? 'Open image ' + (i + 1)"
              (click)="lb.show(i)"
            >
              <ngxsmk-thumbnail
                [src]="image.src"
                [alt]="image.alt ?? ''"
                size="lg"
                shape="square"
              />
            </button>
          }
        </div>
      </ngxsmk-lightbox>

      <div class="ngxsmk-demo-row">
        <button ngxsmk-button variant="outline" (click)="lb.show(0)">
          {{ 'overlay.openGallery' | translate }}
        </button>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'overlay.imperativeDialog' | translate"
      description="An injectable service that opens a native <dialog> programmatically - no template binding required."
      [code]="codeImperativeDialog"
      [component]="NgxsmkButton"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button (click)="openImperative()">
          {{ 'overlay.openImperatively' | translate }}
        </button>
      </div>

      @if (imperativeStatus()) {
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
          imperativeStatus()
        }}</ngxsmk-text>
      }
    </showcase-example>

    <showcase-example
      [title]="'overlay.imperativeAlertDialog' | translate"
      [description]="'overlay.imperativeAlertDialogDesc' | translate"
      [code]="codeImperativeAlertDialog"
      [component]="NgxsmkButton"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button variant="destructive" (click)="openImperativeAlert()">
          {{ 'overlay.confirmImperatively' | translate }}
        </button>
      </div>

      @if (alertStatus()) {
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
          alertStatus()
        }}</ngxsmk-text>
      }
    </showcase-example>

    <showcase-example
      [title]="'overlay.commandPalette' | translate"
      [description]="'overlay.commandPaletteDesc' | translate"
      [code]="codeCommandPalette"
      [component]="NgxsmkCommandPalette"
    >
      <div class="ngxsmk-demo-row">
        <button ngxsmk-button (click)="palette.show()">
          {{ 'overlay.openPalette' | translate }}
        </button>
      </div>

      <ngxsmk-command-palette
        #palette
        [commands]="commandsList"
        (selected)="onCommandSelected($event)"
      />

      @if (lastCommand()) {
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'overlay.executed' | translate: { command: lastCommand() } }}
        </ngxsmk-text>
      }
    </showcase-example>

    <showcase-example
      title="Popover"
      description="Click-triggered anchored popover with pure CSS placement, focus trap, and Escape/outside-click dismissal."
      [code]="codePopover"
      [component]="NgxsmkPopover"
    >
      <div class="ngxsmk-demo-row" style="min-height: 48px;">
        <ngxsmk-popover placement="bottom" align="start" [(open)]="popoverOpen">
          <button ngxsmkPopoverTrigger ngxsmk-button variant="outline">Toggle Popover</button>
          <div style="min-width: 220px; display:flex; flex-direction:column; gap:0.5rem;">
            <strong>Quick Settings</strong>
            <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint"
              >Anchored via CSS without layout thrashing.</ngxsmk-text
            >
            <button ngxsmk-button size="sm" variant="primary" (click)="popoverOpen.set(false)">
              Apply
            </button>
          </div>
        </ngxsmk-popover>
      </div>
    </showcase-example>

    <showcase-example
      title="Morph Modal"
      description="Modal dialog that unfolds smoothly from its center using clip-path transitions."
      [code]="codeMorphModal"
      [component]="NgxsmkMorphModal"
    >
      <div class="ngxsmk-demo-row">
        <ngxsmk-morph-modal>
          <button ngxsmkMorphModalTrigger ngxsmk-button variant="primary">Open Morph Modal</button>
          <div
            ngxsmkMorphModalContent
            morphModalAriaLabel="Morph modal preview"
            style="padding: 1.5rem; max-width: 420px;"
          >
            <ngxsmk-heading level="h4" style="margin: 0 0 0.5rem;"
              >Clip-Path Morph Modal</ngxsmk-heading
            >
            <ngxsmk-text
              variant="inherit"
              color="inherit"
              class="ngxsmk-demo-hint"
              style="margin-bottom: 1rem;"
            >
              Smoothly unfolds outward from center and restores focus when dismissed.
            </ngxsmk-text>
            <button ngxsmkMorphModalClose ngxsmk-button variant="outline">Close</button>
          </div>
        </ngxsmk-morph-modal>
      </div>
    </showcase-example>

    <showcase-example
      title="Tour"
      description="Guided product tour spotlight overlay that highlights target elements step-by-step."
      [code]="codeTour"
      [component]="NgxsmkTour"
    >
      <div class="ngxsmk-demo-row" style="flex-wrap: wrap; gap: 0.75rem; align-items: center;">
        <button id="tour-demo-start" ngxsmk-button variant="primary" (click)="startTour()">
          Start Guided Tour
        </button>
        <span
          id="tour-demo-target-1"
          style="padding:0.4rem 0.75rem;border:1px solid var(--ngxsmk-color-outline);border-radius:6px;font-size:0.85rem;"
        >
          Step 1 Target: Workspace Controls
        </span>
        <span
          id="tour-demo-target-2"
          style="padding:0.4rem 0.75rem;border:1px solid var(--ngxsmk-color-outline);border-radius:6px;font-size:0.85rem;"
        >
          Step 2 Target: Publish Action
        </span>
      </div>

      <ngxsmk-tour
        [(active)]="tourActive"
        [(currentStep)]="tourStep"
        [steps]="tourSteps"
        (completed)="setAction('Guided tour completed')"
      />
    </showcase-example>
  `,
  styles: `
    .ngxsmk-demo-hint {
      margin: 0;
      font-size: var(--ngxsmk-text-body-sm-size);
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
    }

    .ngxsmk-lightbox-thumb {
      display: inline-flex;
      padding: 0;
      border: none;
      background: transparent;
      cursor: zoom-in;
      border-radius: var(--ngxsmk-radius-md);
    }

    .ngxsmk-lightbox-thumb:focus-visible {
      outline: none;
      box-shadow: var(--ngxsmk-focus-ring);
    }
  `,
})
export class OverlayPage {
  protected readonly examples = viewChildren(ShowcaseExample);
  protected readonly NgxsmkDialog = NgxsmkDialog;
  protected readonly NgxsmkAlertDialog = NgxsmkAlertDialog;
  protected readonly NgxsmkTooltip = NgxsmkTooltip;
  protected readonly NgxsmkSheet = NgxsmkSheet;
  protected readonly NgxsmkButton = NgxsmkButton;
  protected readonly NgxsmkCommandPalette = NgxsmkCommandPalette;
  protected readonly NgxsmkHoverCard = NgxsmkHoverCard;
  protected readonly customizeNgxsmkHoverCard = `/* Theme <ngxsmk-hover-card> via design tokens */
ngxsmk-hover-card {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-lg: ;
  --ngxsmk-shadow-lg: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
  --ngxsmk-z-popover: ;
}`;
  protected readonly NgxsmkDropdownMenu = NgxsmkDropdownMenu;
  protected readonly customizeNgxsmkDropdownMenu = `/* Theme <ngxsmk-dropdown-menu> via design tokens */
ngxsmk-dropdown-menu {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-color-surface-hover: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-md: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-shadow-lg: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-1-5: ;
  --ngxsmk-space-3: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
  --ngxsmk-z-dropdown: ;
}`;
  protected readonly NgxsmkContextMenu = NgxsmkContextMenu;
  protected readonly customizeNgxsmkContextMenu = `/* Theme <ngxsmk-context-menu> via design tokens */
ngxsmk-context-menu {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-color-surface-hover: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-md: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-shadow-lg: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-1-5: ;
  --ngxsmk-space-3: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
  --ngxsmk-z-popover: ;
}`;
  protected readonly NgxsmkLightbox = NgxsmkLightbox;
  protected readonly customizeNgxsmkLightbox = `/* Theme <ngxsmk-lightbox> via design tokens */
ngxsmk-lightbox {
  --ngxsmk-lightbox-backdrop: ;
  --ngxsmk-lightbox-fg: ;
  --ngxsmk-lightbox-control-bg: ;
  --ngxsmk-lightbox-control-bg-hover: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-md: ;
  --ngxsmk-space-2: ;
  --ngxsmk-text-body-sm-size: ;
  --ngxsmk-z-modal: ;
}`;

  private readonly imperativeDialog = inject(NgxsmkImperativeDialog);
  private readonly imperativeAlert = inject(NgxsmkImperativeAlertDialog);
  private readonly themeService = inject(NgxsmkThemeService);

  protected readonly lastCommand = signal('');
  protected readonly commandsList: CommandItem[] = [
    { id: 'home', label: 'Go to Home Page', category: 'Navigation', shortcut: 'G H', icon: '🏠' },
    {
      id: 'docs',
      label: 'Go to Documentation',
      category: 'Navigation',
      shortcut: 'G D',
      icon: '📖',
    },
    { id: 'theme-light', label: 'Set Theme: Light Mode', category: 'Appearance', icon: '☀️' },
    { id: 'theme-dark', label: 'Set Theme: Dark Mode', category: 'Appearance', icon: '🌙' },
    {
      id: 'copy-npm',
      label: 'Copy npm Install Command',
      category: 'Actions',
      shortcut: '⌥ C',
      icon: '📋',
    },
    { id: 'reset', label: 'Reset Demo Settings', category: 'Actions', icon: '🔄' },
  ];

  protected onCommandSelected(cmd: CommandItem): void {
    this.lastCommand.set(cmd.label);
    if (cmd.id === 'theme-light') {
      this.themeService.setMode('light');
    } else if (cmd.id === 'theme-dark') {
      this.themeService.setMode('dark');
    } else if (cmd.id === 'copy-npm') {
      navigator.clipboard.writeText('npm install @ngxsmk/core @ngxsmk/theme');
    }
  }

  protected readonly dialogOpen = signal(false);
  protected readonly infoAlertOpen = signal(false);
  protected readonly destructiveAlertOpen = signal(false);
  protected readonly sheetOpen = signal(false);
  protected readonly sheetSide = signal<NgxsmkSheetSide>('right');
  protected readonly lightboxOpen = signal(false);
  protected readonly lastAction = signal('');
  protected readonly imperativeStatus = signal('');
  protected readonly alertStatus = signal('');

  protected readonly menuItems: NgxsmkDropdownMenuItem[] = [
    { label: 'Edit', action: () => this.setAction('Edit') },
    { label: 'Duplicate', action: () => this.setAction('Duplicate') },
    { label: 'Archive', action: () => this.setAction('Archive'), divider: true },
    { label: 'Delete', action: () => this.setAction('Delete') },
  ] satisfies NgxsmkContextMenuItem[];

  protected readonly galleryImages: NgxsmkLightboxImage[] = [
    { src: 'https://picsum.photos/id/1015/1200/800', alt: 'River between mountains' },
    { src: 'https://picsum.photos/id/1025/1200/800', alt: 'Pug in a blanket' },
    { src: 'https://picsum.photos/id/1039/1200/800', alt: 'Waterfall valley' },
  ];

  protected openSheet(side: NgxsmkSheetSide): void {
    this.sheetSide.set(side);
    this.sheetOpen.set(true);
  }

  protected onContextMenu(event: MouseEvent, menu: NgxsmkContextMenu): void {
    event.preventDefault();
    menu.show(event.clientX, event.clientY);
  }

  protected onDeleted(): void {
    this.dialogOpen.set(false);
    this.setAction('File deleted');
  }

  protected setAction(action: string): void {
    this.lastAction.set(action);
  }

  protected openImperative(): void {
    this.imperativeDialog.open(
      'Imperative dialog',
      'This dialog was opened through the NgxsmkImperativeDialog service.',
    );
    this.imperativeStatus.set('Dialog opened imperatively');
  }

  protected async openImperativeAlert(): Promise<void> {
    const confirmed = await this.imperativeAlert.confirm('Discard your unsaved changes?');
    this.alertStatus.set(confirmed ? 'Confirmed: changes discarded' : 'Cancelled: kept changes');
  }

  protected readonly codeDialog = `<button ngxsmk-button (click)="open.set(true)">Open dialog</button>

<ngxsmk-dialog [(open)]="open" title="Delete file?">
  This action cannot be undone.
  <div ngxsmkDialogFooter>
    <button ngxsmk-button variant="outline" (click)="open.set(false)">Cancel</button>
    <button ngxsmk-button variant="destructive" (click)="delete()">Delete</button>
  </div>
</ngxsmk-dialog>`;

  protected readonly codeAlertDialog = `<button ngxsmk-button (click)="open.set(true)">Delete</button>

<ngxsmk-alert-dialog
  [(open)]="open"
  title="Delete project?"
  message="This cannot be undone."
  confirmLabel="Delete"
  variant="destructive"
  (confirmed)="onConfirm()"
  (cancelled)="onCancel()"
/>`;

  protected readonly codeTooltip = `<button ngxsmk-button [ngxsmkTooltip]="'Delete permanently'" tooltipPosition="top">
  Delete
</button>`;

  protected readonly codeHoverCard = `<ngxsmk-hover-card>
  <button ngxsmkHoverCardTrigger ngxsmk-button variant="ghost">@ada_lovelace</button>
  <div>
    <strong>Ada Lovelace</strong>
    <span>First computer programmer.</span>
  </div>
</ngxsmk-hover-card>`;

  protected readonly codeSheet = `<button ngxsmk-button (click)="open.set(true)">Open</button>

<ngxsmk-sheet [(open)]="open" side="right" title="Settings">
  Panel content goes here.
</ngxsmk-sheet>`;

  protected readonly codeDropdown = `<ngxsmk-dropdown-menu [items]="items">
  <button ngxsmkDropdownTrigger ngxsmk-button variant="outline">Actions &#9662;</button>
</ngxsmk-dropdown-menu>

items = [
  { label: 'Edit', action: () => edit() },
  { label: 'Delete', action: () => remove() },
];`;

  protected readonly codeContextMenu = `<div (contextmenu)="onContextMenu($event, cm)">
  Right-click here
  <ngxsmk-context-menu #cm [items]="items" />
</div>

onContextMenu(e: MouseEvent, cm: NgxsmkContextMenu) {
  e.preventDefault();
  cm.show(e.clientX, e.clientY);
}`;

  protected readonly codeLightbox = `<ngxsmk-lightbox #lb [images]="images" [(open)]="open">
  @for (img of images; track img.src; let i = $index) {
    <button type="button" (click)="lb.show(i)">
      <ngxsmk-thumbnail [src]="img.src" [alt]="img.alt ?? ''" size="lg" />
    </button>
  }
</ngxsmk-lightbox>
<button (click)="lb.show(0)">Open gallery</button>`;

  protected readonly codeImperativeDialog = `import { inject } from '@angular/core';

dialog = inject(NgxsmkImperativeDialog);

open() {
  this.dialog.open('Title', 'Body content');
}`;

  protected readonly codeImperativeAlertDialog = `import { inject } from '@angular/core';

alert = inject(NgxsmkImperativeAlertDialog);

async confirm() {
  const ok = await this.alert.confirm('Discard changes?');
  // ok is a boolean
}`;

  protected readonly codeCommandPalette = `<button ngxsmk-button (click)="palette.show()">Open Palette</button>

<ngxsmk-command-palette
  #palette
  [commands]="commandsList"
  (selected)="onCommandSelected($event)"
/>`;

  protected readonly NgxsmkPopover = NgxsmkPopover;
  protected readonly NgxsmkMorphModal = NgxsmkMorphModal;
  protected readonly NgxsmkTour = NgxsmkTour;

  protected readonly popoverOpen = signal(false);
  protected readonly tourActive = signal(false);
  protected readonly tourStep = signal(0);

  protected readonly tourSteps: NgxsmkTourStep[] = [
    {
      targetId: 'tour-demo-target-1',
      title: 'Workspace Controls',
      description: 'Configure your design tokens and preview settings here.',
      position: 'bottom',
    },
    {
      targetId: 'tour-demo-target-2',
      title: 'Publish Changes',
      description: 'Ship your updated theme and components with one click.',
      position: 'bottom',
    },
  ];

  protected startTour(): void {
    this.tourStep.set(0);
    this.tourActive.set(true);
  }

  protected readonly codePopover = `<ngxsmk-popover placement="bottom" align="start" [(open)]="open">\n  <button ngxsmkPopoverTrigger ngxsmk-button>Toggle Popover</button>\n  <div>Popover content</div>\n</ngxsmk-popover>`;
  protected readonly codeMorphModal = `<ngxsmk-morph-modal>\n  <button ngxsmkMorphModalTrigger ngxsmk-button>Open Morph Modal</button>\n  <div ngxsmkMorphModalContent morphModalAriaLabel="Preview">\n    <p>Unfolds from center.</p>\n    <button ngxsmkMorphModalClose ngxsmk-button>Close</button>\n  </div>\n</ngxsmk-morph-modal>`;
  protected readonly codeTour = `<button ngxsmk-button (click)="tourActive.set(true)">Start Tour</button>\n<ngxsmk-tour [(active)]="tourActive" [(currentStep)]="step" [steps]="steps" />`;
}
