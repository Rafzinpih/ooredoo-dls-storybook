import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-Fr1Y7EY-.js";import{n as r,t as i}from"./utils-DkOg_UXb.js";import{n as a,t as o}from"./dist-BnY6BkLk.js";function s({className:e,variant:t=`promo`,alignment:n=`middle`,...r}){return(0,c.jsx)(`span`,{"data-slot":`flag`,"data-variant":t,"data-alignment":n,className:i(l({variant:t,alignment:n}),e),...r})}var c,l;function u(){return(u=e((()=>{t(),a(),r(),c=n(),l=o(`inline-flex items-center justify-center px-xs text-lb4 whitespace-nowrap`,{variants:{variant:{promo:`bg-(--ods-yellow) text-(--ods-mono-black)`,informative:`bg-(--ods-info-700) text-(--ods-mono-white)`,warning:`bg-(--ods-warning-600) text-(--ods-mono-white)`,danger:`bg-(--ods-danger-600) text-(--ods-mono-white)`,success:`bg-(--ods-success-800) text-(--ods-mono-white)`,neutral:`bg-(--ods-mono-dark-gray-300) text-(--ods-mono-white)`},alignment:{top:`rounded-t-xxs pt-xxxs pb-5`,middle:`py-xxxs`,bottom:`pt-xs pb-xxxs`}},defaultVariants:{variant:`promo`,alignment:`middle`}})})))()}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{u(),d=n(),f=[`promo`,`informative`,`warning`,`danger`,`success`,`neutral`],p={title:`Feedback/Flag`,component:s,args:{variant:`promo`,alignment:`middle`,children:`Title`},argTypes:{variant:{control:`inline-radio`,options:f},alignment:{control:`inline-radio`,options:[`top`,`middle`,`bottom`]}},parameters:{docs:{description:{component:"Figma: **Prompter / Flag**. `Type` → `variant`, `Alignment` → `alignment`, Hint text → children. Colours stay the same in dark mode."}}}},m={},h={name:`On a card (top)`,render:()=>(0,d.jsxs)(`div`,{className:`relative w-60 pt-6.75`,children:[(0,d.jsx)(s,{variant:`promo`,alignment:`top`,className:`absolute start-m top-0`,children:`-20%`}),(0,d.jsx)(`div`,{className:`relative rounded-md border bg-card p-m text-b2`,children:`Card content`})]})},g={name:`All variants (Figma grid)`,parameters:{layout:`padded`,a11y:{test:`off`}},render:()=>(0,d.jsx)(`div`,{className:`flex flex-col gap-xl`,children:[`top`,`middle`,`bottom`].map(e=>(0,d.jsx)(`div`,{className:`flex items-start gap-xxl`,children:f.map(t=>(0,d.jsx)(s,{variant:t,alignment:e,children:`Title`},t))},e))})},_={globals:{locale:`ar`},args:{children:`جديد`}},v=[`Promo`,`OnACard`,`AllVariants`,`Arabic`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "On a card (top)",
  render: () => (
    <div className="relative w-60 pt-6.75">
      <Flag variant="promo" alignment="top" className="absolute start-m top-0">
        -20%
      </Flag>
      <div className="relative rounded-md border bg-card p-m text-b2">Card content</div>
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded", a11y: { test: "off" } },
  render: () => (
    <div className="flex flex-col gap-xl">
      {(["top", "middle", "bottom"] as const).map((a) => (
        <div key={a} className="flex items-start gap-xxl">
          {TYPES.map((t) => (
            <Flag key={t} variant={t} alignment={a}>
              Title
            </Flag>
          ))}
        </div>
      ))}
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`Same grid as Figma: Top / Middle / Bottom × six types.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ globals: { locale: "ar" }, args: { children: "جديد" } }`,..._.parameters?.docs?.source}}}})))()}y();export{g as AllVariants,_ as Arabic,h as OnACard,m as Promo,v as __namedExportsOrder,p as default};