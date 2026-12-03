import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-Fr1Y7EY-.js";import{N as r,et as i,f as a,n as o}from"./index.es-BcYHJ7zc.js";import{n as s,t as c}from"./utils-DkOg_UXb.js";import{n as l,t as u}from"./dist-BnY6BkLk.js";import{n as d,t as f}from"./link-DdJlpzUT.js";function p({className:e,status:t=`neutral`,fill:n=!0,showLeadingIcon:r=!0,trailingIcon:i,link:a,children:o,...s}){let l=g[t];return(0,m.jsxs)(`span`,{"data-slot":`label`,"data-status":t,className:c(h({status:t,fill:n}),e),...s,children:[r&&(0,m.jsx)(l,{weight:`fill`,"aria-hidden":!0}),o!=null&&o!==!1&&(0,m.jsx)(`span`,{children:o}),a,i]})}var m,h,g;function _(){return(_=e((()=>{t(),l(),o(),s(),m=n(),h=u(`inline-flex items-center gap-xxxs rounded-xxs p-xxxs text-b3-rubik whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0`,{variants:{status:{neutral:``,negative:``,positive:``,informative:``,warning:``},fill:{true:``,false:`bg-transparent`}},compoundVariants:[{fill:!0,status:`neutral`,class:`bg-(--ods-mono-gray-300) text-(--ods-mono-black)`},{fill:!0,status:`negative`,class:`bg-(--ods-danger-50) text-(--ods-danger-700)`},{fill:!0,status:`positive`,class:`bg-(--ods-success-100) text-(--ods-success-800)`},{fill:!0,status:`informative`,class:`bg-(--ods-info-100) text-(--ods-info-900)`},{fill:!0,status:`warning`,class:`bg-(--ods-warning-100) text-(--ods-warning-800)`},{fill:!1,status:`neutral`,class:`text-foreground`},{fill:!1,status:`negative`,class:`text-danger-foreground`},{fill:!1,status:`positive`,class:`text-success-foreground`},{fill:!1,status:`informative`,class:`text-info-foreground`},{fill:!1,status:`warning`,class:`text-warning-foreground`}],defaultVariants:{status:`neutral`,fill:!0}}),g={neutral:i,negative:a,positive:i,informative:r,warning:a}})))()}var v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{o(),_(),d(),v=n(),y={title:`Content/Label (status chip)`,component:p,args:{children:`label`,status:`neutral`,fill:!0,showLeadingIcon:!0},argTypes:{status:{control:`inline-radio`,options:[`neutral`,`negative`,`positive`,`informative`,`warning`]},trailingIcon:{control:!1},link:{control:!1}},parameters:{docs:{description:{component:"Figma: **Cataloguer / Label / English | Arabic** — a status chip, not a form field label. `Status` → `status`, `Fill` → `fill`, `Show Leading Icon` (AR: `Show Icon`) → `showLeadingIcon`, `Show Trailing Icon` → `trailingIcon`, `Show Link` → `link`, `Show Text` → children."}}}},b={},x={args:{status:`positive`,children:`Active`}},S={args:{status:`negative`,children:`Expired`}},C=[`neutral`,`negative`,`positive`,`informative`,`warning`],w={name:`All variants (Figma grid)`,parameters:{layout:`padded`},render:()=>(0,v.jsxs)(`div`,{className:`flex flex-col gap-m`,children:[[!0,!1].map(e=>(0,v.jsx)(`div`,{className:`flex flex-wrap items-center gap-lg`,children:C.map(t=>(0,v.jsx)(p,{status:t,fill:e,children:`label`},t))},String(e))),(0,v.jsxs)(`div`,{className:`flex flex-wrap items-center gap-lg`,children:[(0,v.jsx)(p,{status:`positive`,trailingIcon:(0,v.jsx)(i,{weight:`fill`,"aria-hidden":!0}),children:`label`}),(0,v.jsx)(p,{status:`warning`,link:(0,v.jsx)(f,{variant:`inline`,href:`#`,children:`Renew`}),children:`Expiring soon`}),(0,v.jsx)(p,{status:`informative`,showLeadingIcon:!1,children:`No icon`})]})]})},T=[`Neutral`,`Positive`,`Negative`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { status: "positive", children: "Active" } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { status: "negative", children: "Expired" } }`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-col gap-m">
      {[true, false].map((fill) => (
        <div key={String(fill)} className="flex flex-wrap items-center gap-lg">
          {STATUSES.map((s) => (
            <Label key={s} status={s} fill={fill}>
              label
            </Label>
          ))}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-lg">
        <Label status="positive" trailingIcon={<CheckCircle weight="fill" aria-hidden />}>
          label
        </Label>
        <Label
          status="warning"
          link={
            <Link variant="inline" href="#">
              Renew
            </Link>
          }
        >
          Expiring soon
        </Label>
        <Label status="informative" showLeadingIcon={false}>
          No icon
        </Label>
      </div>
    </div>
  ),
}`,...w.parameters?.docs?.source},description:{story:`Same grid as Figma: the five statuses, filled and not filled, plus link and trailing icon.`,...w.parameters?.docs?.description}}}})))()}E();export{w as AllVariants,S as Negative,b as Neutral,x as Positive,T as __namedExportsOrder,y as default};