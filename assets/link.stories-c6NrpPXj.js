import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{n,ot as r,w as i}from"./index.es-BcYHJ7zc.js";import{n as a,t as o}from"./link-DdJlpzUT.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),a(),s=t(),c={title:`Actions/Link`,component:o,args:{children:`Link`,href:`#`,variant:`floating`},argTypes:{variant:{control:`inline-radio`,options:[`floating`,`inline`]},leadingIcon:{control:!1},trailingIcon:{control:!1}},parameters:{docs:{description:{component:"Figma: **Link / Link / English | Arabic**. `Type` → `variant` (floating | inline), `Show Icons` + `Show Leading/Trailing Icon` → `leadingIcon`/`trailingIcon`, `State=Disabled` → `disabled`. Hover, Active, Focus are browser states; `Dark mode` comes from the theme; `Mobile` from screen size."}}}},l={},u={name:`With icons`,args:{leadingIcon:(0,s.jsx)(i,{}),trailingIcon:(0,s.jsx)(r,{className:`rtl:-scale-x-100`})}},d={render:e=>(0,s.jsxs)(`p`,{className:`text-b2`,children:[`Body`,` `,(0,s.jsx)(o,{...e,variant:`inline`,trailingIcon:(0,s.jsx)(r,{className:`rtl:-scale-x-100`}),children:`link`})]})},f={args:{disabled:!0}},p=[`resting`,`hover`,`active`,`focus`,`disabled`],m={name:`All variants (Figma grid)`,parameters:{layout:`padded`,a11y:{test:`off`}},render:()=>(0,s.jsxs)(`div`,{className:`flex flex-col gap-m`,children:[(0,s.jsxs)(`div`,{className:`grid grid-cols-[8rem_repeat(5,8rem)] gap-s text-lg2 text-muted-foreground`,children:[(0,s.jsx)(`span`,{}),p.map(e=>(0,s.jsx)(`span`,{className:`capitalize`,children:e},e))]}),[`floating`,`floating-icons`,`inline`].map(e=>(0,s.jsxs)(`div`,{className:`grid grid-cols-[8rem_repeat(5,8rem)] items-center gap-s`,children:[(0,s.jsx)(`span`,{className:`text-lg2 text-muted-foreground`,children:e}),p.map(t=>{let n=(0,s.jsx)(o,{href:`#`,variant:e===`inline`?`inline`:`floating`,leadingIcon:e===`floating-icons`?(0,s.jsx)(i,{}):void 0,trailingIcon:e===`floating`?void 0:(0,s.jsx)(r,{className:`rtl:-scale-x-100`}),disabled:t===`disabled`,"data-hover":t===`hover`||void 0,"data-active":t===`active`||void 0,"data-focus":t===`focus`||void 0,children:e===`inline`?`link`:`Link`});return(0,s.jsx)(`div`,{children:e===`inline`?(0,s.jsxs)(`span`,{className:`text-b2`,children:[`Body `,n]}):n},t)})]},e))]})},h=[`Floating`,`WithIcons`,`Inline`,`Disabled`,`AllVariants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "With icons",
  args: { leadingIcon: <Plus />, trailingIcon: <CaretRight className="rtl:-scale-x-100" /> },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <p className="text-b2">
      Body{" "}
      <Link {...args} variant="inline" trailingIcon={<CaretRight className="rtl:-scale-x-100" />}>
        link
      </Link>
    </p>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded", a11y: { test: "off" } },
  render: () => (
    <div className="flex flex-col gap-m">
      <div className="grid grid-cols-[8rem_repeat(5,8rem)] gap-s text-lg2 text-muted-foreground">
        <span />
        {STATES.map((s) => (
          <span key={s} className="capitalize">
            {s}
          </span>
        ))}
      </div>
      {(["floating", "floating-icons", "inline"] as const).map((row) => (
        <div key={row} className="grid grid-cols-[8rem_repeat(5,8rem)] items-center gap-s">
          <span className="text-lg2 text-muted-foreground">{row}</span>
          {STATES.map((state) => {
            const link = (
              <Link
                href="#"
                variant={row === "inline" ? "inline" : "floating"}
                leadingIcon={row === "floating-icons" ? <Plus /> : undefined}
                trailingIcon={row !== "floating" ? <CaretRight className="rtl:-scale-x-100" /> : undefined}
                disabled={state === "disabled"}
                data-hover={state === "hover" || undefined}
                data-active={state === "active" || undefined}
                data-focus={state === "focus" || undefined}
              >
                {row === "inline" ? "link" : "Link"}
              </Link>
            );
            return (
              <div key={state}>{row === "inline" ? <span className="text-b2">Body {link}</span> : link}</div>
            );
          })}
        </div>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Same grid as Figma: Resting · Hover · Active · Focus · Disabled (hover/active/focus forced for comparison).`,...m.parameters?.docs?.description}}}})))()}g();export{m as AllVariants,f as Disabled,l as Floating,d as Inline,u as WithIcons,h as __namedExportsOrder,c as default};