const fs=require('fs');const edit=(rel,fn)=>{const file='apps/demo/src/app/'+rel,s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),o=fn(s);if(o===s)console.log('no change',rel);fs.writeFileSync(file,o)};
const page=(k,fn)=>edit('pages/'+k+'/'+k+'.ts',fn);
function select(s,markup){return s.replace(/<select\b[^]*?<\/select>/,markup)}
const hidden=s=>"import { NgxsmkVisuallyHidden } from '@ngxsmk/core/visually-hidden';\n"+s.replace('imports: [','imports: [NgxsmkVisuallyHidden, ');
const trans=s=>"import { translate } from '@ngx-translate/core';\n"+s;
for(const k of ['component-explorer','playground','interactive-playground'])page(k,s=>s.replace("import { translate } from '@ngx-translate/core';\n",'').replace('import { TranslatePipe }','import { translate, TranslatePipe }'));
edit('showcase/showcase-example.ts',s=>s.replace("import type { WritableSignal } from '@angular/core';\n",'').replace('  Type,','  Type,\n  type WritableSignal,'));
edit('pages/templates/templates.html',s=>s.replace(/\s*\(click\)="toggleOpsSelect\(svc.name\)"/,'').replace(/\s*\(click\)="\$event.stopPropagation\(\)"(?=\s+\(changed\)="toggleOpsSelect)/,'').replace('><span ngxsmkVisuallyHidden>Select {{ svc.name }}','><span class="ops-row-target" aria-hidden="true"></span><span ngxsmkVisuallyHidden>Select {{ svc.name }}').replace(/<span\s+class="color-dot"\s+\[class.active\]="selectedProductColor\(\) === '(#[a-f0-9]+)'"[^]*?<\/span>/g,(_,hex)=>`<button ngxsmk-button type="button" size="sm" variant="ghost" class="color-dot" aria-label="${({'#09090b':'Black','#7c3aed':'Violet','#10b981':'Emerald'})[hex]}" [attr.aria-pressed]="selectedProductColor() === '${hex}'" style="background-color: ${hex}" (click)="selectedProductColor.set('${hex}')"></button>`));
edit('pages/templates/templates.scss',s=>s.replace('\n.ops-grid-row {\n  display: grid;',`
/* Extend the checkbox label across its row without adding a second tab stop. */
.ops-row-target {position: absolute; inset: 0;}
.ops-grid-row {
  position: relative;
  display: grid;`).replace('.color-dot {\n  width: 1.1rem;\n  height: 1.1rem;', 'button.color-dot {\n  width: var(--ngxsmk-control-height-sm);\n  height: var(--ngxsmk-control-height-sm);\n  padding: 0;').replace("  &.active {\n    outline: 2px solid var(--brand-primary);","  &[aria-pressed='true'] {\n    outline: 2px solid var(--brand-primary);"));
page('playground',s=>s.replace(/<div class="segmented-control">[^]*?<\/div>/,'<ngxsmk-segmented-control [options]="densityOptions()" [(value)]="density" />').replace(/    \.segmented-control \{[^]*?    \.theme-select \{/,'    ngxsmk-segmented-control { max-width: 100%; overflow-x: auto; }\n    .theme-select {').replace('  protected readonly density =',`  private readonly densities = ['compact', 'default', 'comfortable', 'gigantic'];
  private readonly densityLabels = translate(this.densities.map(key => 'playground.density.' + key));
  protected readonly densityOptions = computed(() => this.densities.map(value => ({
    value, label: (this.densityLabels() as Record<string,string>)['playground.density.' + value]
  })));
  protected readonly density =`));

