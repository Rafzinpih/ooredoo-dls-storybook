import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-Fr1Y7EY-.js";import{r,t as i}from"./dist-TeUfpOQR.js";import{R as a,n as o,ot as s}from"./index.es-BcYHJ7zc.js";import{n as c,t as l}from"./utils-DkOg_UXb.js";function u({"aria-label":e=`Breadcrumb`,...t}){return(0,v.jsx)(`nav`,{"data-slot":`breadcrumb`,"aria-label":e,...t})}function d({className:e,...t}){return(0,v.jsx)(`ol`,{"data-slot":`breadcrumb-list`,className:l(`flex flex-wrap items-center gap-0.5 text-link4 text-foreground`,e),...t})}function f({className:e,...t}){return(0,v.jsx)(`li`,{"data-slot":`breadcrumb-item`,className:l(`inline-flex items-center`,e),...t})}function p({asChild:e,className:t,disabled:n,...r}){let a=e?i:`a`;return(0,v.jsx)(a,{"data-slot":`breadcrumb-link`,"aria-disabled":n||void 0,tabIndex:n?-1:void 0,className:l(y,t),...r})}function m({label:e=`Home`,className:t,children:n,...r}){return(0,v.jsx)(p,{"aria-label":e,className:l(`text-(--ods-ooredoo-red-500) hover-state:text-(--ods-ooredoo-red-700) [&_svg]:size-4`,t),...r,children:n??(0,v.jsx)(a,{weight:`fill`,"aria-hidden":!0})})}function h({className:e,...t}){return(0,v.jsx)(`span`,{"data-slot":`breadcrumb-page`,role:`link`,"aria-disabled":`true`,"aria-current":`page`,className:l(`inline-flex items-center rounded bg-(--ods-ooredoo-blue-50) px-0.5 py-0.5 text-b4 text-(--ods-ooredoo-blue-500)`,e),...t})}function g({children:e,className:t,...n}){return(0,v.jsx)(`li`,{"data-slot":`breadcrumb-separator`,role:`presentation`,"aria-hidden":`true`,className:l(`inline-flex items-center text-foreground [&_svg]:size-3 rtl:[&_svg]:-scale-x-100`,t),...n,children:e??(0,v.jsx)(s,{weight:`bold`})})}function _({className:e,...t}){return(0,v.jsx)(`span`,{"data-slot":`breadcrumb-ellipsis`,role:`presentation`,"aria-hidden":`true`,className:l(`inline-flex items-center px-0.5 text-link3`,e),...t,children:`...`})}var v,y;function b(){return(b=e((()=>{t(),r(),o(),c(),v=n(),y=[`inline-flex items-center rounded px-0.5 py-0.5 text-foreground outline-none transition-colors`,`hover-state:text-(--ods-ooredoo-red-700)`,`focus-state:text-(--ods-ooredoo-red-500) focus-state:inset-ring-1 focus-state:inset-ring-ring focus-state:ring-3 focus-state:ring-ring`,`aria-disabled:pointer-events-none aria-disabled:text-(--ods-mono-dark-gray-300)`]})))()}var x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{b(),x=n(),S={title:`Navigation/Breadcrumb`,component:u,parameters:{docs:{description:{component:"Figma: **Anchors / Breadcrumb** + **Anchors / Crumb** (Molecules › Navigation). `Show Links` = how many items you render. Crumb `Home=True` → `BreadcrumbHome`, `Truncated=True` → `BreadcrumbEllipsis`, `State=Active` → `BreadcrumbPage` (current page), `State=Disabled` → `disabled`. `Dark Mode` comes from the theme."}}}},C={render:()=>(0,x.jsx)(u,{children:(0,x.jsxs)(d,{children:[(0,x.jsx)(f,{children:(0,x.jsx)(m,{href:`#`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(p,{href:`#`,children:`Personal`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(p,{href:`#`,children:`Mobile plans`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(h,{children:`Shahry`})})]})})},w={render:()=>(0,x.jsx)(u,{children:(0,x.jsxs)(d,{children:[(0,x.jsx)(f,{children:(0,x.jsx)(m,{href:`#`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(_,{})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(p,{href:`#`,children:`Previous`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(h,{children:`Current`})})]})})},T=[`resting`,`hover`,`focus`,`disabled`],E={name:`All variants (Figma grid)`,parameters:{layout:`padded`,a11y:{test:`off`}},render:()=>(0,x.jsx)(`div`,{className:`flex flex-col gap-m`,children:[`text`,`truncated`,`home`].map(e=>(0,x.jsxs)(`ol`,{className:`grid grid-cols-[6rem_repeat(5,6rem)] items-center gap-s text-link4`,children:[(0,x.jsx)(`li`,{className:`text-lg2 text-muted-foreground`,children:e}),T.map(t=>{let n={href:`#`,disabled:t===`disabled`,"data-hover":t===`hover`||void 0,"data-focus":t===`focus`||void 0};return(0,x.jsxs)(f,{className:`gap-0.5`,children:[e===`home`?(0,x.jsx)(m,{...n}):(0,x.jsx)(p,{...n,children:e===`truncated`?`...`:`Previous`}),(0,x.jsx)(g,{})]},t)}),(0,x.jsx)(f,{children:(0,x.jsx)(h,{children:e===`home`?`Home`:e===`truncated`?`...`:`Current`})})]},e))})},D={globals:{locale:`ar`},render:()=>(0,x.jsx)(u,{children:(0,x.jsxs)(d,{children:[(0,x.jsx)(f,{children:(0,x.jsx)(m,{href:`#`,label:`الرئيسية`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(p,{href:`#`,children:`السابق`})}),(0,x.jsx)(g,{}),(0,x.jsx)(f,{children:(0,x.jsx)(h,{children:`الحالي`})})]})})},O=[`Default`,`Truncated`,`AllVariants`,`Arabic`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbHome href="#" />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Personal</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Mobile plans</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Shahry</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbHome href="#" />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Previous</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Current</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded", a11y: { test: "off" } },
  render: () => (
    <div className="flex flex-col gap-m">
      {(["text", "truncated", "home"] as const).map((kind) => (
        <ol key={kind} className="grid grid-cols-[6rem_repeat(5,6rem)] items-center gap-s text-link4">
          <li className="text-lg2 text-muted-foreground">{kind}</li>
          {STATES.map((state) => {
            const p = {
              href: "#",
              disabled: state === "disabled",
              "data-hover": state === "hover" || undefined,
              "data-focus": state === "focus" || undefined,
            };
            return (
              <BreadcrumbItem key={state} className="gap-0.5">
                {kind === "home" ? (
                  <BreadcrumbHome {...p} />
                ) : (
                  <BreadcrumbLink {...p}>{kind === "truncated" ? "..." : "Previous"}</BreadcrumbLink>
                )}
                <BreadcrumbSeparator />
              </BreadcrumbItem>
            );
          })}
          <BreadcrumbItem>
            <BreadcrumbPage>
              {kind === "home" ? "Home" : kind === "truncated" ? "..." : "Current"}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </ol>
      ))}
    </div>
  ),
}`,...E.parameters?.docs?.source},description:{story:`Crumb grid like Figma: Resting · Hover · Focus · Disabled · Active (current).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  globals: { locale: "ar" },
  render: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbHome href="#" label="الرئيسية" />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">السابق</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>الحالي</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as AllVariants,D as Arabic,C as Default,w as Truncated,O as __namedExportsOrder,S as default};