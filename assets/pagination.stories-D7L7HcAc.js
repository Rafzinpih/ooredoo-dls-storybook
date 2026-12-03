import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,n as r}from"./iframe-Fr1Y7EY-.js";import{ct as i,ft as a,mt as o,n as s,ot as c}from"./index.es-BcYHJ7zc.js";import{n as l,t as u}from"./utils-DkOg_UXb.js";import{n as d,t as f}from"./button-Bq-EucX1.js";function p({current:e,className:t,type:n=`button`,...r}){return(0,h.jsx)(`button`,{"data-slot":`pagination-item`,type:n,"aria-current":e?`page`:void 0,className:u(g,t),...r})}function m({page:e,total:t,onPageChange:n,maxNumbers:r=5,labels:s={},className:l,"aria-label":d=`Pagination`,...m}){let g={first:`First page`,previous:`Previous page`,next:`Next page`,last:`Last page`,page:e=>`Page ${e}`,...s},_=Math.max(1,t),v=Math.min(Math.max(1,e),_),y=_>r,b=e=>{let t=Math.min(Math.max(1,e),_);t!==v&&n(t)},x=`rtl:-scale-x-100`;return(0,h.jsx)(`nav`,{"data-slot":`pagination`,"aria-label":d,className:u(`flex`,l),...m,children:(0,h.jsxs)(`ul`,{className:`flex items-center gap-xs`,children:[y&&(0,h.jsx)(`li`,{children:(0,h.jsx)(f,{size:`small`,iconOnly:!0,icon:(0,h.jsx)(o,{className:x}),"aria-label":g.first,disabled:v===1,onClick:()=>b(1)})}),(0,h.jsx)(`li`,{children:(0,h.jsx)(f,{size:`small`,iconOnly:!0,icon:(0,h.jsx)(i,{className:x}),"aria-label":g.previous,disabled:v===1,onClick:()=>b(v-1)})}),y?(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`li`,{children:(0,h.jsx)(p,{current:!0,"aria-label":g.page(v),children:v})}),(0,h.jsx)(`li`,{"aria-hidden":!0,className:`px-0.5 text-nb1-mobile text-(--ods-mono-dark-gray-200)`,children:`/`}),(0,h.jsx)(`li`,{children:(0,h.jsx)(p,{"aria-label":g.page(_),onClick:()=>b(_),children:_})})]}):Array.from({length:_},(e,t)=>t+1).map(e=>(0,h.jsx)(`li`,{children:(0,h.jsx)(p,{current:e===v,"aria-label":g.page(e),onClick:()=>b(e),children:e})},e)),(0,h.jsx)(`li`,{children:(0,h.jsx)(f,{size:`small`,iconOnly:!0,icon:(0,h.jsx)(c,{className:x}),"aria-label":g.next,disabled:v===_,onClick:()=>b(v+1)})}),y&&(0,h.jsx)(`li`,{children:(0,h.jsx)(f,{size:`small`,iconOnly:!0,icon:(0,h.jsx)(a,{className:x}),"aria-label":g.last,disabled:v===_,onClick:()=>b(_)})})]})})}var h,g;function _(){return(_=t((()=>{n(),s(),d(),l(),h=r(),g=[`inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xs`,`bg-(--ods-background-grey) text-nb2-mobile leading-none text-(--ods-ooredoo-red-500)`,`outline-none transition-[color,background-color,box-shadow] duration-150`,`hover-state:bg-(--ods-ooredoo-red-50) hover-state:text-(--ods-ooredoo-red-700)`,`focus-state:bg-card focus-state:ring-3 focus-state:ring-ring`,`aria-[current=page]:cursor-default aria-[current=page]:bg-(--ods-mono-gray-blue-300) aria-[current=page]:text-(--ods-ooredoo-blue-700) aria-[current=page]:inset-ring-1 aria-[current=page]:inset-ring-card`,`disabled:cursor-not-allowed disabled:bg-(--ods-mono-gray-100) disabled:text-(--ods-mono-dark-gray-300)`]})))()}var v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{v=e(n(),1),_(),y=r(),b={title:`Navigation/Pagination`,component:m,args:{page:1,total:5,onPageChange:()=>{}},parameters:{docs:{description:{component:"Figma: **Link / Pagination** + **Link / Framed Number** (Molecules › Navigation). Up to 5 pages: every number is shown. More than 5 (Figma `>10=True`): « ‹ current / total › ». `Number 2…5` toggles = how many pages exist (`total`). `Mobile` is screen size."}}},render:function(e){let[t,n]=v.useState(e.page);return(0,y.jsx)(m,{...e,page:t,onPageChange:n})}},x={name:`5 pages or fewer`},S={name:`More than 5 pages (>10)`,args:{total:11}},C=[`resting`,`hover`,`focus`,`current`,`disabled`],w={name:`Framed Number (Figma grid)`,parameters:{a11y:{test:`off`}},render:()=>(0,y.jsx)(`div`,{className:`flex items-center gap-s`,children:C.map(e=>(0,y.jsx)(p,{current:e===`current`,disabled:e===`disabled`,"data-hover":e===`hover`||void 0,"data-focus":e===`focus`||void 0,children:`1`},e))})},T={globals:{locale:`ar`},args:{total:11,labels:{first:`الصفحة الأولى`,previous:`السابق`,next:`التالي`,last:`الصفحة الأخيرة`,page:e=>`صفحة ${e}`},"aria-label":`ترقيم الصفحات`}},E=[`FivePages`,`ManyPages`,`FramedNumbers`,`Arabic`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ name: "5 pages or fewer" }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ name: "More than 5 pages (>10)", args: { total: 11 } }`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Framed Number (Figma grid)",
  parameters: { a11y: { test: "off" } },
  render: () => (
    <div className="flex items-center gap-s">
      {STATES.map((s) => (
        <PaginationItem
          key={s}
          current={s === "current"}
          disabled={s === "disabled"}
          data-hover={s === "hover" || undefined}
          data-focus={s === "focus" || undefined}
        >
          1
        </PaginationItem>
      ))}
    </div>
  ),
}`,...w.parameters?.docs?.source},description:{story:`Framed Number grid like Figma: Resting · Hover · Focus · Active (current) · Disabled.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  globals: { locale: "ar" },
  args: {
    total: 11,
    labels: {
      first: "الصفحة الأولى",
      previous: "السابق",
      next: "التالي",
      last: "الصفحة الأخيرة",
      page: (n) => \`صفحة \${n}\`,
    },
    "aria-label": "ترقيم الصفحات",
  },
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as Arabic,x as FivePages,w as FramedNumbers,S as ManyPages,E as __namedExportsOrder,b as default};