import { NgxsmkText } from '@ngxsmk/core/text';
import {
  NgxsmkCardHeader,
  NgxsmkCardTitle,
  NgxsmkCardDescription,
  NgxsmkCardContent,
  NgxsmkCard,
  NgxsmkCardFooter,
} from '@ngxsmk/core/card';
import { NgxsmkTableCell, NgxsmkTableHeaderCell, NgxsmkTableRow } from '@ngxsmk/core/table-cell';
import { NgxsmkAvatar } from '@ngxsmk/core/avatar';
import { NgxsmkAvatarGroupOverflow } from '@ngxsmk/core/avatar-group-overflow';
import { NgxsmkAvatarStatusDot } from '@ngxsmk/core/avatar-status-dot';
import { NgxsmkTag, NgxsmkChip } from '@ngxsmk/core/tag';
import { NgxsmkTable } from '@ngxsmk/core/table';
import { NgxsmkDataTable } from '@ngxsmk/core/data-table';
import { NgxsmkList } from '@ngxsmk/core/list';
import { NgxsmkListItem } from '@ngxsmk/core/list-item';
import { NgxsmkMetadataList, NgxsmkMetadataListItem } from '@ngxsmk/core/metadata-list';
import { NgxsmkOverflowList } from '@ngxsmk/core/overflow-list';
import { NgxsmkStat } from '@ngxsmk/core/stat';
import { NgxsmkStatusDot } from '@ngxsmk/core/status-dot';
import { NgxsmkAccordion, NgxsmkAccordionItem } from '@ngxsmk/core/accordion';
import { NgxsmkTabs, NgxsmkTab } from '@ngxsmk/core/tabs';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkFileTree, type FileNode } from '@ngxsmk/core/file-tree';
import { NgxsmkTimelineStepper, type TimelineStep } from '@ngxsmk/core/timeline-stepper';
import { NgxsmkCodeEditor } from '@ngxsmk/core/code-editor';
import { NgxsmkStatTrendCard } from '@ngxsmk/core/stat-trend-card';
import { NgxsmkFilterBuilder, type FilterCondition } from '@ngxsmk/core/filter-builder';
import { NgxsmkCarousel, NgxsmkCarouselSlide } from '@ngxsmk/core/carousel';
import { NgxsmkCompareImage } from '@ngxsmk/core/compare-image';
import { NgxsmkImageCropper } from '@ngxsmk/core/image-cropper';
import { NgxsmkQrCode } from '@ngxsmk/core/qr-code';
import { NgxsmkTreeView, type NgxsmkTreeNode } from '@ngxsmk/core/tree-view';
import { NgxsmkVirtualScroll } from '@ngxsmk/core/virtual-scroll';
import { NgxsmkCalendarHeatmap, type HeatmapValue } from '@ngxsmk/core/calendar-heatmap';
import { viewChildren, Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CategoryHeading } from '../../showcase/category-heading';
import { ShowcaseExample } from '../../showcase/showcase-example';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'data-display-page',
  standalone: true,
  imports: [
    NgxsmkText,
    CategoryHeading,
    ShowcaseExample,
    NgxsmkAvatar,
    NgxsmkAvatarGroupOverflow,
    NgxsmkAvatarStatusDot,
    NgxsmkTag,
    NgxsmkChip,
    NgxsmkTable,
    NgxsmkDataTable,
    NgxsmkList,
    NgxsmkListItem,
    NgxsmkMetadataList,
    NgxsmkMetadataListItem,
    NgxsmkOverflowList,
    NgxsmkStat,
    NgxsmkStatusDot,
    NgxsmkAccordion,
    NgxsmkAccordionItem,
    NgxsmkTabs,
    NgxsmkTab,
    NgxsmkButton,
    NgxsmkCard,
    NgxsmkCardHeader,
    NgxsmkCardTitle,
    NgxsmkCardDescription,
    NgxsmkCardContent,
    NgxsmkCardFooter,
    NgxsmkTableHeaderCell,
    NgxsmkTableCell,
    NgxsmkTableRow,
    NgxsmkFileTree,
    NgxsmkTimelineStepper,
    NgxsmkCodeEditor,
    NgxsmkStatTrendCard,
    NgxsmkFilterBuilder,
    NgxsmkCarousel,
    NgxsmkCarouselSlide,
    NgxsmkCompareImage,
    NgxsmkImageCropper,
    NgxsmkQrCode,
    NgxsmkTreeView,
    NgxsmkVirtualScroll,
    NgxsmkCalendarHeatmap,
    TranslatePipe,
  ],
  template: `
    <demo-category-heading [examples]="examples()">
      <h1 class="ngxsmk-page-title">{{ 'category.data-display' | translate }}</h1>
      <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-page-desc">
        {{ 'dataDisplay.pageDesc' | translate }}
      </ngxsmk-text>
    </demo-category-heading>

    <showcase-example
      title="Tabs"
      [description]="'dataDisplay.tabsDesc' | translate"
      [code]="codeTabs"
      [component]="NgxsmkTabs"
      [customize]="customizeNgxsmkTabs"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-tabs [(value)]="activeTab">
          <ngxsmk-tab value="overview" [label]="'dataDisplay.overview' | translate"
            >The overview panel summarizes account health and recent activity.</ngxsmk-tab
          >
          <ngxsmk-tab value="activity" [label]="'dataDisplay.activity' | translate"
            >Releases, comments, and status changes land here in reverse-chronological
            order.</ngxsmk-tab
          >
          <ngxsmk-tab value="settings" [label]="'dataDisplay.settings' | translate"
            >Manage notifications, visibility, and integration tokens.</ngxsmk-tab
          >
        </ngxsmk-tabs>
      </div>
    </showcase-example>

    <showcase-example
      title="Accordion"
      [description]="'dataDisplay.accordionDesc' | translate"
      [code]="codeAccordion"
      [component]="NgxsmkAccordion"
      [customize]="customizeNgxsmkAccordion"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-accordion>
          <ngxsmk-accordion-item label="What is NGXSMK?" value="q1">
            An Angular-first, signals-native UI ecosystem built on shared design tokens.
          </ngxsmk-accordion-item>
          <ngxsmk-accordion-item label="Is it themeable?" value="q2">
            Yes - a universal token engine drives color, spacing, and type across every component.
          </ngxsmk-accordion-item>
          <ngxsmk-accordion-item label="Is it accessible?" value="q3">
            Components ship with WAI-ARIA semantics and full keyboard support.
          </ngxsmk-accordion-item>
        </ngxsmk-accordion>
      </div>
    </showcase-example>

    <showcase-example
      title="Avatar"
      [description]="'dataDisplay.avatarDesc' | translate"
      [code]="codeAvatar"
      [component]="NgxsmkAvatar"
      [customize]="customizeNgxsmkAvatar"
    >
      <div class="ngxsmk-sc-col">
        <div class="ngxsmk-sc-wrap">
          <ngxsmk-avatar src="https://i.pravatar.cc/120?img=12" alt="Ava Chen" size="lg" />
          <ngxsmk-avatar name="Ava Chen" size="lg" />
          <ngxsmk-avatar name="Ben Park" size="md" shape="square" />
          <ngxsmk-avatar name="Cara Diaz" size="sm" />
        </div>
        <div class="ngxsmk-sc-wrap">
          <span class="ngxsmk-sc-surface" style="position:relative;display:inline-flex">
            <ngxsmk-avatar name="Ava Chen" />
            <ngxsmk-avatar-status-dot variant="online" />
          </span>
          <span class="ngxsmk-sc-surface" style="position:relative;display:inline-flex">
            <ngxsmk-avatar name="Ben Park" />
            <ngxsmk-avatar-status-dot variant="away" />
          </span>
          <span class="ngxsmk-sc-surface" style="position:relative;display:inline-flex">
            <ngxsmk-avatar name="Cara Diaz" />
            <ngxsmk-avatar-status-dot variant="busy" />
          </span>
          <span class="ngxsmk-sc-surface" style="position:relative;display:inline-flex">
            <ngxsmk-avatar name="Dev Rao" />
            <ngxsmk-avatar-status-dot variant="offline" />
          </span>
        </div>
        <div class="ngxsmk-sc-wrap">
          <ngxsmk-avatar src="https://i.pravatar.cc/120?img=12" alt="Ava Chen" size="lg" />
          <ngxsmk-avatar src="https://i.pravatar.cc/120?img=32" alt="Ben Park" size="lg" />
          <ngxsmk-avatar src="https://i.pravatar.cc/120?img=5" alt="Cara Diaz" size="lg" />
          <ngxsmk-avatar-group-overflow [count]="3" />
        </div>
      </div>
    </showcase-example>

    <showcase-example
      title="Tag"
      [description]="'dataDisplay.tagDesc' | translate"
      [code]="codeTag"
      [component]="NgxsmkTag"
      [customize]="customizeNgxsmkTag"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-tag>angular</ngxsmk-tag>
        <ngxsmk-tag variant="primary">signals</ngxsmk-tag>
        <ngxsmk-tag variant="success">stable</ngxsmk-tag>
        <ngxsmk-tag variant="warning">beta</ngxsmk-tag>
        <ngxsmk-tag variant="error">deprecated</ngxsmk-tag>
        <ngxsmk-tag variant="info">docs</ngxsmk-tag>
      </div>
    </showcase-example>

    <showcase-example
      title="Chip"
      [description]="'dataDisplay.chipDesc' | translate"
      [code]="codeChip"
      [component]="NgxsmkChip"
      [customize]="customizeNgxsmkChip"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-chip>TypeScript</ngxsmk-chip>
        <ngxsmk-chip>Angular</ngxsmk-chip>
        <ngxsmk-chip>RxJS</ngxsmk-chip>
        <ngxsmk-chip>Standalone</ngxsmk-chip>
      </div>
    </showcase-example>

    <showcase-example
      title="Table"
      [description]="'dataDisplay.tableDesc' | translate"
      [code]="codeTable"
      [component]="NgxsmkTable"
      [customize]="customizeNgxsmkTable"
    >
      <div class="ngxsmk-scroll-x">
        <ngxsmk-table [columns]="memberColumns" [rows]="memberRows" [striped]="true" />
      </div>
    </showcase-example>

    <showcase-example
      title="Data Table"
      [description]="'dataDisplay.dataTableDesc' | translate"
      [code]="codeDataTable"
      [component]="NgxsmkDataTable"
      [customize]="customizeNgxsmkDataTable"
    >
      <div class="ngxsmk-scroll-x">
        <ngxsmk-data-table
          [columns]="orderColumns"
          [rows]="orderRows"
          [pageSize]="4"
          [sortable]="true"
          [striped]="true"
          [selectable]="true"
          [resizable]="true"
          [reorderable]="true"
          rowKey="id"
          [(selectedKeys)]="selectedOrderIds"
        />
      </div>
    </showcase-example>

    <showcase-example
      title="List"
      [description]="'dataDisplay.listDesc' | translate"
      [code]="codeList"
      [component]="NgxsmkList"
      [customize]="customizeNgxsmkList"
    >
      <div class="ngxsmk-sc-col" style="width:100%;max-width:28rem">
        <ngxsmk-list [divided]="true">
          <ngxsmk-list-item variant="active">Inbox</ngxsmk-list-item>
          <ngxsmk-list-item>Starred</ngxsmk-list-item>
          <ngxsmk-list-item href="#snoozed">Snoozed</ngxsmk-list-item>
          <ngxsmk-list-item variant="disabled">Archived</ngxsmk-list-item>
        </ngxsmk-list>
      </div>
    </showcase-example>

    <showcase-example
      title="Metadata List"
      [description]="'dataDisplay.metadataDesc' | translate"
      [code]="codeMetadata"
      [component]="NgxsmkMetadataList"
      [customize]="customizeNgxsmkMetadataList"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-metadata-list>
          <ngxsmk-metadata-list-item
            ><dt>Created</dt>
            <dd>Jul 13, 2026</dd></ngxsmk-metadata-list-item
          >
          <ngxsmk-metadata-list-item
            ><dt>Author</dt>
            <dd>Ada Lovelace</dd></ngxsmk-metadata-list-item
          >
          <ngxsmk-metadata-list-item
            ><dt>Status</dt>
            <dd>Published</dd></ngxsmk-metadata-list-item
          >
          <ngxsmk-metadata-list-item
            ><dt>Version</dt>
            <dd>22.0.1</dd></ngxsmk-metadata-list-item
          >
        </ngxsmk-metadata-list>
      </div>
    </showcase-example>

    <showcase-example
      title="Overflow List"
      [description]="'dataDisplay.overflowDesc' | translate"
      [code]="codeOverflow"
      [component]="NgxsmkOverflowList"
      [customize]="customizeNgxsmkOverflowList"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-overflow-list [max]="3" [total]="6">
          <span item>Design</span>
          <span item>Engineering</span>
          <span item>Product</span>
          <span item>Research</span>
          <span item>Marketing</span>
          <span item>Support</span>
        </ngxsmk-overflow-list>
      </div>
    </showcase-example>

    <showcase-example
      title="Stat"
      [description]="'dataDisplay.statDesc' | translate"
      [code]="codeStat"
      [component]="NgxsmkStat"
      [customize]="customizeNgxsmkStat"
    >
      <div class="ngxsmk-sc-grid ngxsmk-sc-grid--3">
        <ngxsmk-stat
          [label]="'dataDisplay.statActiveUsers' | translate"
          value="1,284"
          trend="up"
          delta="+8.2%"
        />
        <ngxsmk-stat
          [label]="'dataDisplay.statChurn' | translate"
          value="2.3%"
          trend="down"
          delta="-0.4%"
        />
        <ngxsmk-stat [label]="'dataDisplay.statOpenTickets' | translate" value="37" trend="flat" />
      </div>
    </showcase-example>

    <showcase-example
      title="Status Dot"
      [description]="'dataDisplay.statusDotDesc' | translate"
      [code]="codeStatusDot"
      [component]="NgxsmkStatusDot"
      [customize]="customizeNgxsmkStatusDot"
    >
      <div class="ngxsmk-sc-wrap">
        <span class="ngxsmk-demo-row"
          ><ngxsmk-status-dot variant="online" /> {{ 'dataDisplay.statusOnline' | translate }}</span
        >
        <span class="ngxsmk-demo-row"
          ><ngxsmk-status-dot variant="away" /> {{ 'dataDisplay.statusAway' | translate }}</span
        >
        <span class="ngxsmk-demo-row"
          ><ngxsmk-status-dot variant="busy" /> {{ 'dataDisplay.statusBusy' | translate }}</span
        >
        <span class="ngxsmk-demo-row"
          ><ngxsmk-status-dot variant="offline" />
          {{ 'dataDisplay.statusOffline' | translate }}</span
        >
      </div>
    </showcase-example>

    <showcase-example
      title="Card"
      [description]="'dataDisplay.cardDesc' | translate"
      [code]="codeCard"
      [component]="NgxsmkCard"
      [customize]="customizeNgxsmkCard"
    >
      <div class="ngxsmk-sc-wrap">
        <ngxsmk-card style="max-width:24rem">
          <div ngxsmkCardHeader>
            <h3 ngxsmkCardTitle>Quarterly report</h3>
            <p ngxsmkCardDescription>Performance summary for Q2 2026.</p>
          </div>
          <div ngxsmkCardContent>
            Revenue grew 18% quarter-over-quarter, driven by the new enterprise tier. Active
            accounts crossed the 10k mark with churn holding steady at 2.3%.
          </div>
          <div ngxsmkCardFooter>
            <button ngxsmk-button variant="primary" size="sm">
              {{ 'dataDisplay.viewReport' | translate }}
            </button>
            <button ngxsmk-button variant="ghost" size="sm">
              {{ 'dataDisplay.export' | translate }}
            </button>
          </div>
        </ngxsmk-card>
      </div>
    </showcase-example>

    <showcase-example
      title="Table (composed)"
      [description]="'dataDisplay.tableComposedDesc' | translate"
      [code]="codeTableComposed"
      [component]="NgxsmkTableRow"
      apiSelector="tr[ngxsmkTableRow], ngxsmk-table-row"
    >
      <div class="ngxsmk-sc-wrap">
        <table class="ngxsmk-table" style="width:100%;max-width:32rem">
          <thead>
            <tr ngxsmkTableRow>
              <th ngxsmkTableHeaderCell>Name</th>
              <th ngxsmkTableHeaderCell>Role</th>
              <th ngxsmkTableHeaderCell>Team</th>
            </tr>
          </thead>
          <tbody>
            <tr ngxsmkTableRow>
              <td ngxsmkTableCell>Alice Nguyen</td>
              <td ngxsmkTableCell>Admin</td>
              <td ngxsmkTableCell>Platform</td>
            </tr>
            <tr ngxsmkTableRow>
              <td ngxsmkTableCell>Bob Martin</td>
              <td ngxsmkTableCell>Editor</td>
              <td ngxsmkTableCell>Content</td>
            </tr>
            <tr ngxsmkTableRow>
              <td ngxsmkTableCell>Carla Diaz</td>
              <td ngxsmkTableCell>Viewer</td>
              <td ngxsmkTableCell>Design</td>
            </tr>
          </tbody>
        </table>
      </div>
    </showcase-example>

    <showcase-example
      title="File Tree"
      [description]="'dataDisplay.fileTreeDesc' | translate"
      [code]="codeFileTree"
      [component]="NgxsmkFileTree"
    >
      <div style="width: 100%; max-width: 380px;">
        <ngxsmk-file-tree [nodes]="fileTreeNodes" />
      </div>
    </showcase-example>

    <showcase-example
      title="Timeline Stepper"
      [description]="'dataDisplay.timelineDesc' | translate"
      [code]="codeTimeline"
      [component]="NgxsmkTimelineStepper"
    >
      <div style="width: 100%; max-width: 420px;">
        <ngxsmk-timeline-stepper [steps]="timelineSteps" />
      </div>
    </showcase-example>

    <showcase-example
      title="Code Editor"
      [description]="'dataDisplay.codeEditorDesc' | translate"
      [code]="codeCodeEditor"
      [component]="NgxsmkCodeEditor"
    >
      <div style="width: 100%; max-width: 480px;">
        <ngxsmk-code-editor [code]="sampleCode" language="typescript" />
      </div>
    </showcase-example>

    <showcase-example
      title="Stat Trend Card"
      [description]="'dataDisplay.statTrendDesc' | translate"
      [code]="codeStatTrend"
      [component]="NgxsmkStatTrendCard"
    >
      <div class="ngxsmk-sc-row" style="display:flex;gap:1rem;flex-wrap:wrap;">
        <ngxsmk-stat-trend-card
          title="Monthly Revenue"
          value="$84,230"
          trend="+12.4%"
          [isPositive]="true"
          [sparkData]="[12, 18, 15, 22, 28, 35, 42]"
        />
        <ngxsmk-stat-trend-card
          title="Churn Rate"
          value="1.8%"
          trend="-0.4%"
          [isPositive]="true"
          [sparkData]="[4.2, 3.8, 3.1, 2.6, 2.1, 1.8]"
        />
      </div>
    </showcase-example>

    <showcase-example
      title="Filter Builder"
      [description]="'dataDisplay.filterBuilderDesc' | translate"
      [code]="codeFilterBuilder"
      [component]="NgxsmkFilterBuilder"
    >
      <div style="width: 100%; max-width: 520px;">
        <ngxsmk-filter-builder [(conditions)]="filterConditions" />
      </div>
    </showcase-example>

    <showcase-example
      title="Carousel"
      description="Accessible slide carousel with keyboard navigation, indicators, and loop support."
      [code]="codeCarousel"
      [component]="NgxsmkCarousel"
    >
      <div style="width: 100%; max-width: 540px;">
        <ngxsmk-carousel label="Feature highlights" [loop]="true">
          <ngxsmk-carousel-slide>
            <div
              style="padding:2rem 1.5rem;border-radius:10px;background:var(--ngxsmk-color-surface-variant);text-align:center;"
            >
              <strong>01 · Signals-Native Core</strong>
              <ngxsmk-text
                variant="inherit"
                color="inherit"
                style="margin:0.4rem 0 0;opacity:0.75;"
              >
                Zero zone.js overhead with fine-grained Angular signal updates.
              </ngxsmk-text>
            </div>
          </ngxsmk-carousel-slide>
          <ngxsmk-carousel-slide>
            <div
              style="padding:2rem 1.5rem;border-radius:10px;background:var(--ngxsmk-color-surface-variant);text-align:center;"
            >
              <strong>02 · Universal Design Tokens</strong>
              <ngxsmk-text
                variant="inherit"
                color="inherit"
                style="margin:0.4rem 0 0;opacity:0.75;"
              >
                Every surface, border, radius, and z-index layer driven by CSS custom properties.
              </ngxsmk-text>
            </div>
          </ngxsmk-carousel-slide>
          <ngxsmk-carousel-slide>
            <div
              style="padding:2rem 1.5rem;border-radius:10px;background:var(--ngxsmk-color-surface-variant);text-align:center;"
            >
              <strong>03 · Accessible by Default</strong>
              <ngxsmk-text
                variant="inherit"
                color="inherit"
                style="margin:0.4rem 0 0;opacity:0.75;"
              >
                Keyboard navigation, ARIA roles, and reduced-motion built into every primitive.
              </ngxsmk-text>
            </div>
          </ngxsmk-carousel-slide>
        </ngxsmk-carousel>
      </div>
    </showcase-example>

    <showcase-example
      title="Compare Image"
      description="Interactive before/after image comparison slider with drag and keyboard support."
      [code]="codeCompareImage"
      [component]="NgxsmkCompareImage"
    >
      <div style="width: 100%; max-width: 480px;">
        <ngxsmk-compare-image
          [before]="compareBeforeSvg"
          [after]="compareAfterSvg"
          beforeLabel="Light"
          afterLabel="Dark"
          [(position)]="comparePos"
        />
      </div>
    </showcase-example>

    <showcase-example
      title="Image Cropper"
      description="Interactive image cropping canvas with zoom controls and cropped data URL output."
      [code]="codeImageCropper"
      [component]="NgxsmkImageCropper"
    >
      <div style="width: 100%; max-width: 440px;">
        <ngxsmk-image-cropper [src]="compareAfterSvg" [aspectRatio]="16 / 9" [(zoom)]="cropZoom" />
      </div>
    </showcase-example>

    <showcase-example
      title="QR Code"
      description="Pure SVG QR code generator with configurable size and error-correction level."
      [code]="codeQrCode"
      [component]="NgxsmkQrCode"
    >
      <div style="display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;">
        <ngxsmk-qr-code value="https://ngxsmk.github.io/ngxsmk-ui-kit" [size]="140" level="M" />
        <div style="display:flex;flex-direction:column;gap:0.25rem;">
          <strong>NGXSMK UI Kit</strong>
          <small style="opacity:0.7;">Scan to open docs & showcase</small>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      title="Tree View"
      description="Hierarchical expandable tree view with single or multi-node selection."
      [code]="codeTreeView"
      [component]="NgxsmkTreeView"
    >
      <div style="width: 100%; max-width: 420px;">
        <ngxsmk-tree-view
          [nodes]="treeViewNodes"
          selectable="single"
          (nodeSelected)="selectedTreeNode.set($event.label)"
        />
        @if (selectedTreeNode()) {
          <ngxsmk-text
            variant="inherit"
            color="inherit"
            style="margin:0.5rem 0 0;font-size:0.8rem;opacity:0.75;"
          >
            Selected node: <strong>{{ selectedTreeNode() }}</strong>
          </ngxsmk-text>
        }
      </div>
    </showcase-example>

    <showcase-example
      title="Virtual Scroll"
      description="High-performance virtualized list rendering thousands of rows smoothly."
      [code]="codeVirtualScroll"
      [component]="NgxsmkVirtualScroll"
    >
      <div style="width: 100%; max-width: 480px;">
        <ngxsmk-virtual-scroll
          [items]="virtualRows"
          [itemHeight]="40"
          style="display:block;height:220px;border:1px solid var(--ngxsmk-color-outline);border-radius:8px;"
        >
          <ng-template let-row let-i="index">
            <div
              style="height:40px;display:flex;align-items:center;justify-content:space-between;padding:0 0.85rem;border-bottom:1px solid var(--ngxsmk-color-outline);font-size:0.85rem;"
            >
              <span>#{{ i + 1 }} · {{ row.name }}</span>
              <span style="opacity:0.65;">{{ row.status }}</span>
            </div>
          </ng-template>
        </ngxsmk-virtual-scroll>
      </div>
    </showcase-example>

    <showcase-example
      title="Calendar Heatmap"
      description="GitHub-style daily contribution and activity intensity heatmap."
      [code]="codeCalendarHeatmap"
      [component]="NgxsmkCalendarHeatmap"
    >
      <div style="width: 100%; overflow-x: auto;">
        <ngxsmk-calendar-heatmap
          [values]="heatmapValues"
          (cellClick)="selectedHeatmapCell.set($event)"
        />
        @if (selectedHeatmapCell(); as cell) {
          <ngxsmk-text
            variant="inherit"
            color="inherit"
            style="margin:0.5rem 0 0;font-size:0.8rem;opacity:0.75;"
          >
            {{ cell.date }}: <strong>{{ cell.count }} contributions</strong>
          </ngxsmk-text>
        }
      </div>
    </showcase-example>
  `,
})
export class DataDisplayPage {
  protected readonly examples = viewChildren(ShowcaseExample);
  protected readonly NgxsmkTabs = NgxsmkTabs;
  protected readonly customizeNgxsmkTabs = `/* Theme <ngxsmk-tabs> via design tokens */
ngxsmk-tabs {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-primary: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-duration-fast: ;
  --ngxsmk-ease-out: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-2: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-md-line: ;
  --ngxsmk-text-body-md-size: ;
  --ngxsmk-text-label-lg-line: ;
  --ngxsmk-text-label-lg-size: ;
  --ngxsmk-text-label-lg-weight: ;
}`;
  protected readonly NgxsmkAccordion = NgxsmkAccordion;
  protected readonly customizeNgxsmkAccordion = `/* Theme <ngxsmk-accordion> via design tokens */
ngxsmk-accordion {
  --ngxsmk-accordion-bg: ;
  --ngxsmk-accordion-border-color: ;
  --ngxsmk-accordion-radius: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-radius-lg: ;
}`;
  protected readonly NgxsmkAvatar = NgxsmkAvatar;
  protected readonly customizeNgxsmkAvatar = `/* Theme <ngxsmk-avatar> via design tokens */
ngxsmk-avatar {
  --ngxsmk-color-on-primary-container: ;
  --ngxsmk-color-primary-container: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-full: ;
  --ngxsmk-radius-lg: ;
}`;
  protected readonly NgxsmkTag = NgxsmkTag;
  protected readonly customizeNgxsmkTag = `/* Theme <ngxsmk-tag> via design tokens */
ngxsmk-tag {
  --ngxsmk-color-error-container: ;
  --ngxsmk-color-info-container: ;
  --ngxsmk-color-on-error-container: ;
  --ngxsmk-color-on-info-container: ;
  --ngxsmk-color-on-primary-container: ;
  --ngxsmk-color-on-success-container: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-on-warning-container: ;
  --ngxsmk-color-primary-container: ;
  --ngxsmk-color-success-container: ;
  --ngxsmk-color-surface-variant: ;
  --ngxsmk-color-warning-container: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-space-0-5: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-2: ;
  --ngxsmk-text-label-md-line: ;
  --ngxsmk-text-label-md-size: ;
  --ngxsmk-text-label-md-weight: ;
}`;
  protected readonly NgxsmkChip = NgxsmkChip;
  protected readonly customizeNgxsmkChip = `/* Theme <ngxsmk-chip> via design tokens */
ngxsmk-chip {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-color-surface-variant: ;
  --ngxsmk-duration-fast: ;
  --ngxsmk-ease-out: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-full: ;
  --ngxsmk-space-0-5: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-2: ;
  --ngxsmk-text-label-md-line: ;
  --ngxsmk-text-label-md-size: ;
  --ngxsmk-text-label-md-weight: ;
}`;
  protected readonly NgxsmkTable = NgxsmkTable;
  protected readonly customizeNgxsmkTable = `/* Theme <ngxsmk-table> via design tokens */
ngxsmk-table {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-outline-strong: ;
  --ngxsmk-color-primary: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-color-surface-variant: ;
  --ngxsmk-duration-fast: ;
  --ngxsmk-ease-out: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-space-2: ;
  --ngxsmk-space-3: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
}`;
  protected readonly NgxsmkDataTable = NgxsmkDataTable;
  protected readonly customizeNgxsmkDataTable = `/* Theme <ngxsmk-data-table> via design tokens */
ngxsmk-data-table {
  --ngxsmk-color-on-primary: ;
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-primary: ;
  --ngxsmk-color-ring: ;
  --ngxsmk-color-surface-hover: ;
  --ngxsmk-duration-fast: ;
  --ngxsmk-ease-out: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-sm: ;
  --ngxsmk-space-1: ;
  --ngxsmk-space-3: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
}`;
  protected readonly NgxsmkList = NgxsmkList;
  protected readonly customizeNgxsmkList = `/* Theme <ngxsmk-list> via design tokens */
ngxsmk-list {
  --ngxsmk-color-outline: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-lg: ;
}`;
  protected readonly NgxsmkMetadataList = NgxsmkMetadataList;
  protected readonly customizeNgxsmkMetadataList = `/* Theme <ngxsmk-metadata-list> via design tokens */
ngxsmk-metadata-list {
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-space-2: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-md-size: ;
  --ngxsmk-text-body-sm-size: ;
}`;
  protected readonly NgxsmkOverflowList = NgxsmkOverflowList;
  protected readonly customizeNgxsmkOverflowList = `/* Theme <ngxsmk-overflow-list> via design tokens */
ngxsmk-overflow-list {
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-surface-variant: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-full: ;
  --ngxsmk-space-0-5: ;
  --ngxsmk-space-2: ;
  --ngxsmk-text-body-sm-size: ;
}`;
  protected readonly NgxsmkStat = NgxsmkStat;
  protected readonly customizeNgxsmkStat = `/* Theme <ngxsmk-stat> via design tokens */
ngxsmk-stat {
  --ngxsmk-color-error: ;
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-on-surface-variant: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-success: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-color-surface-variant: ;
  --ngxsmk-font-sans: ;
  --ngxsmk-radius-lg: ;
  --ngxsmk-radius-md: ;
  --ngxsmk-space-3: ;
  --ngxsmk-space-4: ;
  --ngxsmk-text-body-sm-line: ;
  --ngxsmk-text-body-sm-size: ;
  --ngxsmk-text-headline-lg-line: ;
  --ngxsmk-text-headline-lg-size: ;
  --ngxsmk-text-headline-lg-weight: ;
}`;
  protected readonly NgxsmkStatusDot = NgxsmkStatusDot;
  protected readonly customizeNgxsmkStatusDot = `/* Theme <ngxsmk-status-dot> via design tokens */
ngxsmk-status-dot {
  --ngxsmk-radius-full: ;
}`;
  protected readonly NgxsmkCard = NgxsmkCard;
  protected readonly customizeNgxsmkCard = `/* Theme <ngxsmk-card> via design tokens */
ngxsmk-card {
  --ngxsmk-card-bg: ;
  --ngxsmk-card-border-color: ;
  --ngxsmk-card-radius: ;
  --ngxsmk-card-shadow: ;
  --ngxsmk-color-on-surface: ;
  --ngxsmk-color-outline: ;
  --ngxsmk-color-outline-strong: ;
  --ngxsmk-color-surface: ;
  --ngxsmk-duration-normal: ;
  --ngxsmk-ease-out: ;
  --ngxsmk-radius-xl: ;
  --ngxsmk-shadow-md: ;
  --ngxsmk-shadow-sm: ;
}`;
  protected readonly NgxsmkTableRow = NgxsmkTableRow;

  protected readonly activeTab = signal('overview');

  protected readonly memberColumns = [
    { key: 'name', label: 'Name' },
    { key: 'role', label: 'Role' },
    { key: 'team', label: 'Team' },
  ];
  protected readonly memberRows = [
    { name: 'Alice Nguyen', role: 'Admin', team: 'Platform' },
    { name: 'Bob Martin', role: 'Editor', team: 'Content' },
    { name: 'Carla Diaz', role: 'Viewer', team: 'Design' },
    { name: 'Dev Rao', role: 'Editor', team: 'Platform' },
  ];

  protected readonly orderColumns = [
    { key: 'id', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'total', label: 'Total' },
    { key: 'status', label: 'Status' },
  ];
  protected readonly orderRows = [
    { id: '#1042', customer: 'Ava Chen', total: '$248.00', status: 'Paid' },
    { id: '#1043', customer: 'Ben Park', total: '$89.50', status: 'Pending' },
    { id: '#1044', customer: 'Cara Diaz', total: '$1,204.00', status: 'Paid' },
    { id: '#1045', customer: 'Dev Rao', total: '$42.00', status: 'Refunded' },
    { id: '#1046', customer: 'Eli Stone', total: '$310.75', status: 'Paid' },
    { id: '#1047', customer: 'Faye Wong', total: '$18.20', status: 'Pending' },
    { id: '#1048', customer: 'Gus Lee', total: '$560.00', status: 'Paid' },
  ];
  protected readonly selectedOrderIds = signal<(string | number)[]>([]);

  protected readonly codeTabs = `<ngxsmk-tabs [(value)]="activeTab">
  <ngxsmk-tab value="overview" label="Overview">…</ngxsmk-tab>
  <ngxsmk-tab value="activity" label="Activity">…</ngxsmk-tab>
  <ngxsmk-tab value="settings" label="Settings">…</ngxsmk-tab>
</ngxsmk-tabs>`;

  protected readonly codeAccordion = `<ngxsmk-accordion>
  <ngxsmk-accordion-item label="What is NGXSMK?" value="q1">…</ngxsmk-accordion-item>
  <ngxsmk-accordion-item label="Is it themeable?" value="q2">…</ngxsmk-accordion-item>
</ngxsmk-accordion>`;

  protected readonly codeAvatar = `<ngxsmk-avatar src="/u/12.png" alt="Ava Chen" size="lg" />
<ngxsmk-avatar name="Ava Chen" size="lg" />
<span style="position:relative;display:inline-flex">
  <ngxsmk-avatar name="Ava Chen" />
  <ngxsmk-avatar-status-dot variant="online" />
</span>
<ngxsmk-avatar-group-overflow [count]="3" />`;

  protected readonly codeTag = `<ngxsmk-tag>angular</ngxsmk-tag>
<ngxsmk-tag variant="primary">signals</ngxsmk-tag>
<ngxsmk-tag variant="success">stable</ngxsmk-tag>
<ngxsmk-tag variant="error">deprecated</ngxsmk-tag>`;

  protected readonly codeChip = `<ngxsmk-chip>TypeScript</ngxsmk-chip>
<ngxsmk-chip>Angular</ngxsmk-chip>
<ngxsmk-chip (removed)="remove(item)">RxJS</ngxsmk-chip>`;

  protected readonly codeTable = `<ngxsmk-table
  [columns]="[{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }]"
  [rows]="[{ name: 'Alice', role: 'Admin' }, { name: 'Bob', role: 'Editor' }]"
  [striped]="true"
/>`;

  protected readonly codeDataTable = `<ngxsmk-data-table
  [columns]="orderColumns"
  [rows]="orderRows"
  [pageSize]="4"
  [sortable]="true"
  [selectable]="true"
  [resizable]="true"
  [reorderable]="true"
  rowKey="id"
  [(selectedKeys)]="selected"
/>`;

  protected readonly codeList = `<ngxsmk-list [divided]="true">
  <ngxsmk-list-item variant="active">Inbox</ngxsmk-list-item>
  <ngxsmk-list-item href="#snoozed">Snoozed</ngxsmk-list-item>
  <ngxsmk-list-item variant="disabled">Archived</ngxsmk-list-item>
</ngxsmk-list>`;

  protected readonly codeMetadata = `<ngxsmk-metadata-list>
  <ngxsmk-metadata-list-item><dt>Created</dt><dd>Jul 13, 2026</dd></ngxsmk-metadata-list-item>
  <ngxsmk-metadata-list-item><dt>Author</dt><dd>Ada Lovelace</dd></ngxsmk-metadata-list-item>
</ngxsmk-metadata-list>`;

  protected readonly codeOverflow = `<ngxsmk-overflow-list [max]="3" [total]="6">
  <span item>Design</span>
  <span item>Engineering</span>
  <span item>Product</span>
  <span item>Research</span>
</ngxsmk-overflow-list>`;

  protected readonly codeStat = `<ngxsmk-stat label="Active users" value="1,284" trend="up" delta="+8.2%" />
<ngxsmk-stat label="Churn" value="2.3%" trend="down" delta="-0.4%" />
<ngxsmk-stat label="Open tickets" value="37" trend="flat" />`;

  protected readonly codeStatusDot = `<ngxsmk-status-dot variant="online" /> Online
<ngxsmk-status-dot variant="away" /> Away
<ngxsmk-status-dot variant="busy" /> Busy
<ngxsmk-status-dot variant="offline" /> Offline`;

  protected readonly codeCard = `<ngxsmk-card>
  <div ngxsmkCardHeader>
    <h3 ngxsmkCardTitle>Quarterly report</h3>
    <p ngxsmkCardDescription>Performance summary for Q2 2026.</p>
  </div>
  <div ngxsmkCardContent>
    Revenue grew 18% quarter-over-quarter…
  </div>
  <div ngxsmkCardFooter>
    <ngxsmk-button variant="primary" size="sm">View report</ngxsmk-button>
    <ngxsmk-button variant="ghost" size="sm">Export</ngxsmk-button>
  </div>
</ngxsmk-card>`;

  protected readonly codeTableComposed = `<table class="ngxsmk-table">
  <thead>
    <tr ngxsmkTableRow>
      <th ngxsmkTableHeaderCell>Name</th>
      <th ngxsmkTableHeaderCell>Role</th>
      <th ngxsmkTableHeaderCell>Team</th>
    </tr>
  </thead>
  <tbody>
    <tr ngxsmkTableRow>
      <td ngxsmkTableCell>Alice Nguyen</td>
      <td ngxsmkTableCell>Admin</td>
      <td ngxsmkTableCell>Platform</td>
    </tr>
    <tr ngxsmkTableRow>
      <td ngxsmkTableCell>Bob Martin</td>
      <td ngxsmkTableCell>Editor</td>
      <td ngxsmkTableCell>Content</td>
    </tr>
  </tbody>
</table>`;

  protected readonly NgxsmkFileTree = NgxsmkFileTree;
  protected readonly NgxsmkTimelineStepper = NgxsmkTimelineStepper;
  protected readonly NgxsmkCodeEditor = NgxsmkCodeEditor;
  protected readonly NgxsmkStatTrendCard = NgxsmkStatTrendCard;
  protected readonly NgxsmkFilterBuilder = NgxsmkFilterBuilder;

  protected readonly fileTreeNodes: FileNode[] = [
    {
      name: 'src',
      type: 'folder',
      expanded: true,
      children: [
        { name: 'app.component.ts', type: 'file' },
        { name: 'app.config.ts', type: 'file' },
        { name: 'styles.css', type: 'file' },
      ],
    },
    { name: 'package.json', type: 'file' },
    { name: 'tsconfig.json', type: 'file' },
  ];

  protected readonly timelineSteps: TimelineStep[] = [
    {
      title: 'Project Kickoff',
      description: 'Requirements gathered & team assigned.',
      date: 'Jan 10',
      status: 'completed',
    },
    {
      title: 'Design Review',
      description: 'UI tokens & component specs approved.',
      date: 'Feb 04',
      status: 'completed',
    },
    {
      title: 'Beta Release',
      description: 'Core library deployed for testing.',
      date: 'Mar 15',
      status: 'active',
    },
    {
      title: 'Production Launch',
      description: 'Public release on npm.',
      date: 'Apr 01',
      status: 'pending',
    },
  ];

  protected readonly sampleCode = `import { Component, signal } from '@angular/core';\n\n@Component({\n  selector: 'app-counter',\n  template: \`<button (click)="inc()">Count: {{ count() }}</button>\`\n})\nexport class CounterComponent {\n  readonly count = signal(0);\n  inc() { this.count.update(c => c + 1); }\n}`;

  protected readonly filterConditions = signal<FilterCondition[]>([
    { field: 'status', operator: 'equals', value: 'active' },
    { field: 'role', operator: 'contains', value: 'admin' },
  ]);

  protected readonly codeFileTree = `<ngxsmk-file-tree [nodes]="fileTreeNodes" />`;
  protected readonly codeTimeline = `<ngxsmk-timeline-stepper [steps]="timelineSteps" />`;
  protected readonly codeCodeEditor = `<ngxsmk-code-editor [code]="sampleCode" language="typescript" />`;
  protected readonly codeStatTrend = `<ngxsmk-stat-trend-card title="Revenue" value="$84,230" trend="+12.4%" [isPositive]="true" [sparkData]="[12, 18, 25, 42]" />`;
  protected readonly codeFilterBuilder = `<ngxsmk-filter-builder [(conditions)]="filterConditions" />`;

  protected readonly NgxsmkCarousel = NgxsmkCarousel;
  protected readonly NgxsmkCompareImage = NgxsmkCompareImage;
  protected readonly NgxsmkImageCropper = NgxsmkImageCropper;
  protected readonly NgxsmkQrCode = NgxsmkQrCode;
  protected readonly NgxsmkTreeView = NgxsmkTreeView;
  protected readonly NgxsmkVirtualScroll = NgxsmkVirtualScroll;
  protected readonly NgxsmkCalendarHeatmap = NgxsmkCalendarHeatmap;

  protected readonly comparePos = signal(50);
  protected readonly cropZoom = signal(1);
  protected readonly selectedTreeNode = signal<string | null>(null);
  protected readonly selectedHeatmapCell = signal<HeatmapValue | null>(null);

  protected readonly compareBeforeSvg =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#f4f4f5"/><rect x="40" y="40" width="560" height="280" rx="16" fill="#ffffff" stroke="#e4e4e7" stroke-width="2"/><text x="320" y="175" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#18181b">LIGHT THEME</text><text x="320" y="210" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#71717a">Surface #ffffff · Ink #18181b</text></svg>`,
    );

  protected readonly compareAfterSvg =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><rect width="640" height="360" fill="#09090b"/><rect x="40" y="40" width="560" height="280" rx="16" fill="#18181b" stroke="#27272a" stroke-width="2"/><text x="320" y="175" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#fafafa">DARK THEME</text><text x="320" y="210" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="#a1a1aa">Surface #18181b · Ink #fafafa</text></svg>`,
    );

  protected readonly treeViewNodes: NgxsmkTreeNode[] = [
    {
      id: 'packages',
      label: 'packages',
      children: [
        {
          id: 'core',
          label: '@ngxsmk/core',
          children: [
            { id: 'button', label: 'button' },
            { id: 'dialog', label: 'dialog' },
            { id: 'data-table', label: 'data-table' },
          ],
        },
        { id: 'theme', label: '@ngxsmk/theme' },
        { id: 'cdk', label: '@ngxsmk/cdk' },
      ],
    },
    { id: 'demo', label: 'apps/demo' },
  ];

  protected readonly virtualRows = Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    name: `Record ${String(i + 1).padStart(4, '0')}`,
    status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Queued' : 'Complete',
  }));

  protected readonly heatmapValues: HeatmapValue[] = Array.from({ length: 90 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (89 - i));
    return {
      date: d.toISOString().slice(0, 10),
      count: (i * 7 + 3) % 12,
    };
  });

  protected readonly codeCarousel = `<ngxsmk-carousel label="Highlights" [loop]="true">\n  <ngxsmk-carousel-slide>Slide 1</ngxsmk-carousel-slide>\n  <ngxsmk-carousel-slide>Slide 2</ngxsmk-carousel-slide>\n</ngxsmk-carousel>`;
  protected readonly codeCompareImage = `<ngxsmk-compare-image [before]="beforeUrl" [after]="afterUrl" beforeLabel="Light" afterLabel="Dark" [(position)]="pos" />`;
  protected readonly codeImageCropper = `<ngxsmk-image-cropper [src]="imageUrl" [aspectRatio]="16 / 9" [(zoom)]="zoom" />`;
  protected readonly codeQrCode = `<ngxsmk-qr-code value="https://ngxsmk.github.io/ngxsmk-ui-kit" [size]="140" level="M" />`;
  protected readonly codeTreeView = `<ngxsmk-tree-view [nodes]="treeNodes" selectable="single" (nodeSelected)="onSelect($event)" />`;
  protected readonly codeVirtualScroll = `<ngxsmk-virtual-scroll [items]="rows" [itemHeight]="40" style="height:220px">\n  <ng-template let-row let-i="index">\n    <div>#{{ i + 1 }} · {{ row.name }}</div>\n  </ng-template>\n</ngxsmk-virtual-scroll>`;
  protected readonly codeCalendarHeatmap = `<ngxsmk-calendar-heatmap [values]="activity" (cellClick)="onSelect($event)" />`;
}
