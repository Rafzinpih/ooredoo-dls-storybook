import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,n as r}from"./iframe-Fr1Y7EY-.js";import{n as i,r as a,t as o}from"./toggle-DA75i54c.js";import{B as s,D as c,bt as l,et as u,f as d,n as f,t as p,vt as m}from"./index.es-BcYHJ7zc.js";import{a as h,i as g,r as _}from"./utils-DkOg_UXb.js";import{n as v,t as y}from"./search-FlYXR7j3.js";function b(){let[e,t]=x.useState(``),[n,r]=x.useState(`regular`),[a,s]=x.useState(null),c=e.trim().toLowerCase().replace(/[\s/-]/g,``),l=c?C.filter(e=>e.name.toLowerCase().includes(c)):C,u=w.find(e=>e.weight===n).figma,d=async e=>{let t=n===`regular`?`<${e} />`:`<${e} weight="${n}" />`;try{await navigator.clipboard.writeText(t),s(e),window.setTimeout(()=>s(t=>t===e?null:t),1500)}catch{}};return(0,S.jsxs)(`div`,{className:`flex flex-col gap-m`,children:[(0,S.jsxs)(`div`,{className:`flex flex-wrap items-center gap-m`,children:[(0,S.jsx)(y,{placeholder:`Search icons, e.g. arrow, wifi, file`,"aria-label":`Search icons`,value:e,onChange:e=>t(e.target.value),onClear:()=>t(``),wrapperClassName:`w-full max-w-md`}),(0,S.jsx)(o,{value:n,onValueChange:e=>r(e),"aria-label":`Icon style`,children:w.map(e=>(0,S.jsx)(i,{value:e.weight,children:e.figma},e.weight))})]}),(0,S.jsxs)(`p`,{className:`text-b3 text-muted-foreground`,children:[(0,S.jsx)(`span`,{dir:`ltr`,children:l.length}),` of `,(0,S.jsx)(`span`,{dir:`ltr`,children:C.length}),` icons · Figma`,` `,(0,S.jsx)(`strong`,{className:`text-foreground`,children:u}),` = `,(0,S.jsxs)(`code`,{children:[`weight="`,n,`"`]}),` · click an icon to copy its code`]}),l.length===0?(0,S.jsxs)(`p`,{className:`text-b2 text-muted-foreground`,children:[`No icons match “`,e,`”.`]}):(0,S.jsx)(`ul`,{className:`flex flex-wrap gap-xs`,children:l.map(({name:e,Icon:t})=>(0,S.jsx)(`li`,{children:(0,S.jsxs)(`button`,{type:`button`,onClick:()=>d(e),title:`Copy <${e} />`,className:`flex h-24 w-28 cursor-pointer flex-col items-center justify-center gap-xs rounded-sm border border-border bg-card p-xs text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring`,children:[(0,S.jsx)(t,{size:32,weight:n,"aria-hidden":!0}),(0,S.jsx)(`span`,{className:`w-full truncate text-center text-lg2 text-muted-foreground`,children:a===e?`Copied`:e})]})},e))})]})}var x,S,C,w;function T(){return(T=t((()=>{x=e(n(),1),f(),v(),a(),S=r(),C=Object.entries(p).filter(([e])=>e.endsWith(`Icon`)&&e!==`Icon`).map(([e,t])=>({name:e.slice(0,-4),Icon:t})).sort((e,t)=>e.name.localeCompare(t.name)),w=[{figma:`Line`,weight:`regular`},{figma:`Filled`,weight:`fill`},{figma:`Duotone`,weight:`duotone`}]})))()}var E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=t((()=>{f(),h(),T(),E=r(),D={title:`Foundations`,parameters:{layout:`padded`}},O=[[`background`,`foreground`],[`card`,`card-foreground`],[`popover`,`popover-foreground`],[`primary`,`primary-foreground`],[`secondary`,`secondary-foreground`],[`muted`,`muted-foreground`],[`accent`,`accent-foreground`],[`destructive`,`destructive-foreground`],[`success-subtle`,`success-foreground`],[`warning-subtle`,`warning-foreground`],[`info-subtle`,`info-foreground`],[`danger-subtle`,`danger-foreground`],[`selected-subtle`,`selected`],[`surface-subtle`,`foreground`]],k=[`border`,`input`,`ring`,`success`,`warning`,`info`,`selected`,`chart-1`,`chart-2`,`chart-3`,`chart-4`,`chart-5`],A={render:()=>(0,E.jsxs)(`div`,{className:`flex flex-col gap-lg`,children:[(0,E.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-s`,children:O.map(([e,t])=>(0,E.jsxs)(`div`,{className:`rounded-sm border p-s`,style:{background:`var(--${e})`,color:`var(--${t})`},children:[(0,E.jsxs)(`div`,{className:`text-lb3`,children:[`bg-`,e]}),(0,E.jsxs)(`div`,{className:`text-lg2`,children:[`text-`,t]})]},e))}),(0,E.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-s`,children:k.map(e=>(0,E.jsxs)(`div`,{className:`flex items-center gap-xxs`,children:[(0,E.jsx)(`span`,{className:`size-8 rounded-xs border`,style:{background:`var(--${e})`}}),(0,E.jsx)(`span`,{className:`text-lg2`,children:e})]},e))})]})},j={render:()=>(0,E.jsx)(`div`,{className:`flex flex-col gap-xs`,children:g.map((e,t)=>(0,E.jsxs)(`div`,{className:`flex items-baseline gap-m border-b pb-xxs`,children:[(0,E.jsxs)(`code`,{className:`w-36 shrink-0 text-lg2 text-muted-foreground`,children:[`text-`,e]}),(0,E.jsx)(`span`,{className:_[t],children:`Ooredoo 123 · أوريدو`})]},e))})},M=[`xxxs`,`xxs`,`xs`,`s`,`m`,`lg`,`xl`,`xxl`,`xxxl`],N=[`xs`,`sm`,`md`,`lg`],P={name:`Spacing & radius`,render:()=>(0,E.jsxs)(`div`,{className:`flex flex-col gap-xl`,children:[(0,E.jsx)(`div`,{className:`flex flex-col gap-xxs`,children:M.map(e=>(0,E.jsxs)(`div`,{className:`flex items-center gap-s`,children:[(0,E.jsx)(`code`,{className:`w-24 text-lg2 text-muted-foreground`,children:e}),(0,E.jsx)(`span`,{className:`h-4 bg-primary`,style:{width:`var(--spacing-${e})`}})]},e))}),(0,E.jsx)(`div`,{className:`flex gap-m`,children:N.map(e=>(0,E.jsxs)(`div`,{className:`flex flex-col items-center gap-xxs`,children:[(0,E.jsx)(`span`,{className:`size-20 border-2 border-primary bg-secondary`,style:{borderRadius:`var(--radius-${e})`}}),(0,E.jsxs)(`code`,{className:`text-lg2`,children:[`rounded-`,e]})]},e))})]})},F={render:()=>(0,E.jsx)(`div`,{className:`flex flex-col gap-s`,children:[`regular`,`fill`,`duotone`].map(e=>(0,E.jsxs)(`div`,{className:`flex items-center gap-m`,children:[(0,E.jsx)(`code`,{className:`w-24 text-lg2 text-muted-foreground`,children:e}),[s,c,m,u,d].map((t,n)=>(0,E.jsx)(t,{size:32,weight:e},n)),(0,E.jsx)(l,{size:32,weight:e,className:`rtl:-scale-x-100`})]},e))})},I={name:`All icons`,render:()=>(0,E.jsx)(b,{})},L=[`Colours`,`Typography`,`SpacingAndRadius`,`Icons`,`AllIcons`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-lg">
      <div className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-s">
        {ROLES.map(([bg, fg]) => (
          <div
            key={bg}
            className="rounded-sm border p-s"
            style={{ background: \`var(--\${bg})\`, color: \`var(--\${fg})\` }}
          >
            <div className="text-lb3">bg-{bg}</div>
            <div className="text-lg2">text-{fg}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-s">
        {SINGLE.map((r) => (
          <div key={r} className="flex items-center gap-xxs">
            <span className="size-8 rounded-xs border" style={{ background: \`var(--\${r})\` }} />
            <span className="text-lg2">{r}</span>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Colour roles. Use them as Tailwind classes: `bg-primary`, `text-muted-foreground`, `border-border`. Switch the theme in the toolbar to see dark.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-xs">
      {TYPE_SCALE.map((name, i) => (
        <div key={name} className="flex items-baseline gap-m border-b pb-xxs">
          <code className="w-36 shrink-0 text-lg2 text-muted-foreground">text-{name}</code>
          <span className={TYPE_CLASSES[i]}>Ooredoo 123 · أوريدو</span>
        </div>
      ))}
    </div>
  ),
}`,...j.parameters?.docs?.source},description:{story:`Type scale from the Figma text styles. Headings and numbers grow at ≥768px (Figma "Desktop & Tablet").`,...j.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Spacing & radius",
  render: () => (
    <div className="flex flex-col gap-xl">
      <div className="flex flex-col gap-xxs">
        {SPACING.map((s) => (
          <div key={s} className="flex items-center gap-s">
            <code className="w-24 text-lg2 text-muted-foreground">{s}</code>
            <span className="h-4 bg-primary" style={{ width: \`var(--spacing-\${s})\` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-m">
        {RADIUS.map((r) => (
          <div key={r} className="flex flex-col items-center gap-xxs">
            <span
              className="size-20 border-2 border-primary bg-secondary"
              style={{ borderRadius: \`var(--radius-\${r})\` }}
            />
            <code className="text-lg2">rounded-{r}</code>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...P.parameters?.docs?.source},description:{story:"Spacing (`p-m`, `gap-s` …) and corner radius (`rounded-sm` …; Figma s → sm, m → md) from Figma Primitives.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-s">
      {(["regular", "fill", "duotone"] as const).map((w) => (
        <div key={w} className="flex items-center gap-m">
          <code className="w-24 text-lg2 text-muted-foreground">{w}</code>
          {[FileArrowDown, MagnifyingGlass, Bell, CheckCircle, WarningCircle].map((I, i) => (
            <I key={i} size={32} weight={w} />
          ))}
          <ArrowRight size={32} weight={w} className="rtl:-scale-x-100" />
        </div>
      ))}
    </div>
  ),
}`,...F.parameters?.docs?.source},description:{story:`Icons come from @phosphor-icons/react. Figma Line = weight "regular", Filled = "fill", Duotone = "duotone".`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "All icons",
  render: () => <IconLibrary />,
}`,...I.parameters?.docs?.source},description:{story:`Every icon in the Figma library (about 1,500 icons × Line / Filled / Duotone).
Search by name, pick the Figma style, and click an icon to copy its code.`,...I.parameters?.docs?.description}}}})))()}R();export{I as AllIcons,A as Colours,F as Icons,P as SpacingAndRadius,j as Typography,L as __namedExportsOrder,D as default};