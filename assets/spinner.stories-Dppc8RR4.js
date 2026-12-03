import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{n,t as r}from"./spinner-t_2Qpyyn.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a={title:`Feedback/Spinner`,component:r,parameters:{docs:{description:{component:"Figma: **Loaders & timers / Spinner** (`%=Infinite`). Colour follows the text colour: Figma `Colour=Red` → `text-primary`, `White` → `text-primary-foreground` on a red surface, `Blue` → `text-selected`. Size with `size-*` classes."}}}},o={args:{className:`text-primary`}},s={render:()=>(0,i.jsxs)(`div`,{className:`flex items-center gap-m`,children:[(0,i.jsx)(r,{className:`size-16 text-primary`}),(0,i.jsx)(`span`,{className:`rounded-md bg-primary p-s`,children:(0,i.jsx)(r,{className:`size-16 text-primary-foreground`})}),(0,i.jsx)(r,{className:`size-16 text-selected`})]})},c=[`Red`,`Colours`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { className: "text-primary" } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex items-center gap-m">
      <Spinner className="size-16 text-primary" />
      <span className="rounded-md bg-primary p-s">
        <Spinner className="size-16 text-primary-foreground" />
      </span>
      <Spinner className="size-16 text-selected" />
    </div>
  ),
}`,...s.parameters?.docs?.source}}}})))()}l();export{s as Colours,o as Red,c as __namedExportsOrder,a as default};