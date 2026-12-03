import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-Fr1Y7EY-.js";import{n as r,t as i}from"./utils-DkOg_UXb.js";import{n as a,t as o}from"./dist-BnY6BkLk.js";function s({className:e,variant:t=`limited-offer`,...n}){return(0,c.jsx)(`span`,{"data-slot":`tag`,"data-variant":t,className:i(l({variant:t}),e),...n})}var c,l;function u(){return(u=e((()=>{t(),a(),r(),c=n(),l=o(`inline-flex h-10 items-start justify-center rounded-t-xxs px-xxs text-b4 font-semibold whitespace-nowrap`,{variants:{variant:{"limited-offer":`bg-linear-to-r from-(--ods-turquoise) to-(--ods-info-700) text-(--ods-mono-white)`,"bonus-offer":`bg-linear-to-r from-(--ods-ooredoo-red-300) via-(--ods-ooredoo-red-600) via-42% to-(--ods-ooredoo-red-700) text-(--ods-mono-white)`,"for-you":`bg-linear-to-b from-(--ods-ooredoo-blue-400) via-(--ods-ooredoo-blue-500) via-42% to-(--ods-ooredoo-blue-700) text-(--ods-mono-white)`,"make-your-own-plan":`bg-(--ods-yellow) text-(--ods-mono-black)`,"current-plan":`bg-(--ods-ooredoo-blue-500) text-(--ods-mono-white)`}},defaultVariants:{variant:`limited-offer`}})})))()}var d,f,p,m,h,g;function _(){return(_=e((()=>{u(),d=n(),f={title:`Content/Tag`,component:s,args:{children:`Limited Offer`,variant:`limited-offer`},argTypes:{variant:{control:`select`,options:[`limited-offer`,`bonus-offer`,`for-you`,`make-your-own-plan`,`current-plan`]}},parameters:{docs:{description:{component:"Figma: **Tag** (`Type` → `variant`). A marketing tab that sits on top of an offer or plan card. The text isn't a Figma property, so pass it (translated) as children."}}}},p={},m={name:`All variants (Figma grid)`,render:()=>(0,d.jsxs)(`div`,{className:`flex flex-col items-start gap-s`,children:[(0,d.jsx)(s,{variant:`limited-offer`,children:`Limited Offer`}),(0,d.jsx)(s,{variant:`bonus-offer`,children:`Bonus Offer`}),(0,d.jsx)(s,{variant:`for-you`,children:`For You`}),(0,d.jsx)(s,{variant:`make-your-own-plan`,children:`Make Your Own Plan`}),(0,d.jsx)(s,{variant:`current-plan`,children:`Current Plan`})]})},h={name:`On a card`,render:()=>(0,d.jsxs)(`div`,{className:`flex w-72 flex-col items-start`,children:[(0,d.jsx)(s,{variant:`current-plan`,className:`ms-s`,children:`Current Plan`}),(0,d.jsx)(`div`,{className:`-mt-m w-full rounded-sm border bg-card p-m text-b2`,children:`Shahry 100 · 50 GB`})]})},g=[`LimitedOffer`,`AllVariants`,`OnACard`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  render: () => (
    <div className="flex flex-col items-start gap-s">
      <Tag variant="limited-offer">Limited Offer</Tag>
      <Tag variant="bonus-offer">Bonus Offer</Tag>
      <Tag variant="for-you">For You</Tag>
      <Tag variant="make-your-own-plan">Make Your Own Plan</Tag>
      <Tag variant="current-plan">Current Plan</Tag>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`All five Figma types.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "On a card",
  render: () => (
    <div className="flex w-72 flex-col items-start">
      <Tag variant="current-plan" className="ms-s">
        Current Plan
      </Tag>
      <div className="-mt-m w-full rounded-sm border bg-card p-m text-b2">Shahry 100 · 50 GB</div>
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`How it's meant to be used: tucked on top of a card.`,...h.parameters?.docs?.description}}}})))()}_();export{m as AllVariants,p as LimitedOffer,h as OnACard,g as __namedExportsOrder,f as default};