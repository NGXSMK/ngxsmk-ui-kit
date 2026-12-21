const fs=require('fs');const edit=(rel,fn)=>{const file='apps/demo/src/app/'+rel,s=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n'),o=fn(s);if(o===s)console.log('no change',rel);fs.writeFileSync(file,o)};
const page=(k,fn)=>edit('pages/'+k+'/'+k+'.ts',fn);
function select(s,markup){return s.replace(/<select\b[^]*?<\/select>/,markup)}
const hidden=s=>"import { NgxsmkVisuallyHidden } from '@ngxsmk/core/visually-hidden';\n"+s.replace('imports: [','imports: [NgxsmkVisuallyHidden, ');
const trans=s=>"import { translate } from '@ngx-translate/core';\n"+s;
edit('showcase/category-heading.ts',s=>select(s,'<ngxsmk-select #picker placeholder="Jump to example" [options]="choices()" (changed)="jump($event); picker.value.set(\'\')" />')
.replace('Component, inject','Component, computed, inject').replace(/    select \{[^]*?    @media/,'    @media')
.replace('  private readonly router','  protected readonly choices = computed(() => this.examples().map(example => ({value: example.elementId(), label: example.title()})));\n  private readonly router')
.replace('picker: HTMLSelectElement','fragment: string').replace('    const fragment = picker.value;\n','').replace("    picker.value = '';\n",""));
page('component-explorer',s=>trans(hidden(select(s,`<span ngxsmkVisuallyHidden id="category-filter">Filter by category</span>
<ngxsmk-select class="category-select" ariaLabelledby="category-filter" [options]="categoryOptions()" [value]="selectedCategory() ?? ''" (changed)="selectedCategory.set($event || null)" />`)))
.replace(/\.explorer-search-input:focus,\s*\.category-select:focus-visible/,'.explorer-search-input:focus')
.replace(/(\.category-select \{\s*display: block;\s*width: 100%;)[^]*?\}/,'$1\n      }')
.replace('  protected categoryCount',`  private readonly categoryLabels = translate(() => ['explorer.all', ...this.registry.categories().map(cat => this.catLabelKey(cat))]);
  protected readonly categoryOptions = computed(() => {
    const labels = this.categoryLabels() as Record<string, string>;
    return [{value: '', label: labels['explorer.all'] + ' (' + this.registry.totalCount() + ')'}, ...this.registry.categories().map(cat => ({
      value: cat, label: labels[this.catLabelKey(cat)] + ' (' + this.categoryCount(cat) + ')'
    }))];
  });

  protected categoryCount`));
page('interactive-playground',s=>trans(hidden(select(s,`<span ngxsmkVisuallyHidden id="component-picker">Choose component</span>
<ngxsmk-select class="pg-component-picker" ariaLabelledby="component-picker" [options]="componentOptions()" [value]="selectedKey()" (changed)="selectComponent($event)" />`)))
.replace(/\.pg-component-picker \{\s*display: block;[^]*?\}/,'.pg-component-picker { display: block; min-width: 0; }')
.replace('  protected readonly filteredGroups',`  private readonly groupLabels = translate(() => this.availableGroups().map(group => group.label));
  protected readonly componentOptions = computed(() => {
    const labels = this.groupLabels() as Record<string, string>;
    return this.availableGroups().flatMap(group => group.comps.map(comp => ({
      value: comp.name, label: this.displayName(comp.name) + ' · ' + labels[group.label]
    })));
  });

  protected readonly filteredGroups`));
edit('playground/prop-panel.ts',s=>select(s,'<ngxsmk-select [ariaLabelledby]="d.name + \'-label\'" [options]="options()[d.name]" [value]="values()[d.name]" (changed)="set(d.name, $event)" />')
.replace('Component,','Component, computed,').replace('<label ngxsmkFieldLabel','<label ngxsmkFieldLabel [id]="d.name + \'-label\'"')
.replace(/<input\s+\[id\]="d.name"\s+type="color"[^]*?\/>/,'<ngxsmk-color-picker [ariaLabel]="d.label ?? d.name" [value]="values()[d.name]" (changed)="set(d.name,$event)" />')
.replace(/    \.ngxsmk-prop-panel__input,[^]*?    \.ngxsmk-prop-panel__color \{[^]*?\}/,'    .ngxsmk-prop-panel__input { width: 100%; }')
.replace('  readonly values =',`  protected readonly options = computed(() => Object.fromEntries(this.descriptors().map(d => [d.name,(d.options ?? []).map(o => ({...o,label: o.label ?? o.value}))])));
  readonly values =`));
page('playground',s=>{
s=trans(s);for(const field of ['headingFont','bodyFont','scale']){
const key=field==='scale'?'typeScale':field;
s=select(s,'<ngxsmk-select class="theme-select" ariaLabelledby="'+key+'-label" '+(field==='scale'?'[options]="scaleOptions()" [value]="scale().toString()" (changed)="scale.set(+$event)"':'[options]="fonts" [(value)]="'+field+'"')+' />')
.replace(new RegExp('<span class="control-label">(?=\\{\\{\\s*\'playground.control.'+key+"')"),'<span class="control-label" id="'+key+'-label">');
}
return s.replace(/<div class="color-picker-container">\s*<input[^]*?\[value\]="(\w+)\(\)"[^]*?<\/div>/g,(all,k,i)=>'<ngxsmk-color-picker [showPresets]="false" [ariaLabel]="\''+s.slice(0,i).match(/playground.control.\w+/g).at(-1)+'\' | translate" [(value)]="'+k+'" />')
.replace(/    \.color-picker-container \{[^]*?    \.control-divider \{/,'    .theme-control-row:has(ngxsmk-color-picker) {display: grid; grid-template-columns: minmax(0, 1fr);}\n    .control-divider {')
.replace(/    \.theme-select \{[^]*?\.theme-select:hover \{[^]*?\}/,'    .theme-select {width: 10rem; max-width: 60%;}')
.replace(/(protected readonly scales = \[[^]*?\];)/,`$1
  private readonly scaleLabels = translate(this.scales.map(s => s.label));
  protected readonly scaleOptions = computed(() => this.scales.map(s => ({
    value: String(s.value), label: (this.scaleLabels() as Record<string,string>)[s.label]
  })));`)});
page('docs',s=>s.replace(/<input\s*id="d-progress"[^]*?\/>/,'<ngxsmk-slider id="d-progress" ariaLabel="Progress" [(value)]="progress" />').replace(/  protected onProgress\(e: Event\): void \{[^]*?\}\n/,''));
page('utilities',s=>s.replace(/<label knobs>[^]*?<\/label>/,'<ngxsmk-checkbox knobs [(checked)]="previewDisabled">Disable button</ngxsmk-checkbox>'));
edit('pages/templates/templates.html',s=>s.replace(/<input\s*type="checkbox"[^]*?\/>/,`<ngxsmk-checkbox [checked]="opsSelected().has(svc.name)" (click)="$event.stopPropagation()" (changed)="toggleOpsSelect(svc.name)"><span ngxsmkVisuallyHidden>Select {{ svc.name }}</span></ngxsmk-checkbox>`));
page('templates',hidden);
for(const rel of ['core/page-heading.ts','pages/templates/templates.scss','pages/home/home.scss','pages/interactive-playground/interactive-playground.ts'])edit(rel,s=>s.replace(/^(\s*(?:\.pg-empty )?)p \{/gm,'$1ngxsmk-text {').replace(/^(\s*)h2 \{/gm,"$1ngxsmk-heading[level='h2'] {"));

