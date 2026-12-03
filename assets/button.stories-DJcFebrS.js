import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{St as n,bt as r,n as i,v as a}from"./index.es-BcYHJ7zc.js";import{n as o,t as s}from"./badge-Dd7solBd.js";import{n as c,t as l}from"./button-Bq-EucX1.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{i(),c(),o(),u=t(),d={title:`Actions/Button`,component:l,args:{children:`Label`,variant:`primary`,size:`large`},argTypes:{variant:{control:`inline-radio`,options:[`primary`,`secondary`,`tertiary`]},size:{control:`inline-radio`,options:[`large`,`medium`,`small`]},leadingIcon:{control:!1},trailingIcon:{control:!1},icon:{control:!1},badge:{control:!1}},parameters:{docs:{description:{component:"Figma: **Button** (Atoms › Actions). `Type` → `variant`, `Label` → children, `Show Leading/Trailing Icon` + icon → `leadingIcon`/`trailingIcon`, `Icon only` → `iconOnly` + `icon`, `State=Disabled/Loading` → `disabled`/`loading`. Hover, Active and Focus are real browser states — hover, press, or Tab to see them."}}}},f={},p={args:{variant:`secondary`}},m={args:{variant:`tertiary`}},h={name:`With icons`,args:{leadingIcon:(0,u.jsx)(a,{}),trailingIcon:(0,u.jsx)(r,{className:`rtl:-scale-x-100`}),children:`Add to cart`}},g={name:`Icon only`,args:{iconOnly:!0,icon:(0,u.jsx)(r,{className:`rtl:-scale-x-100`}),"aria-label":`Next`,children:void 0}},_={name:`With badge`,args:{badge:(0,u.jsx)(s,{"aria-label":`2 items`,children:`2`}),leadingIcon:(0,u.jsx)(a,{}),children:`Cart`}},v={args:{disabled:!0}},y={args:{loading:!0}},b=[`primary`,`secondary`,`tertiary`],x=[`large`,`medium`,`small`],S=[`enabled`,`hover`,`active`,`focus`,`disabled`,`loading`],C={name:`All variants (Figma grid)`,parameters:{layout:`padded`,a11y:{test:`off`}},render:()=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-m`,children:[(0,u.jsxs)(`div`,{className:`grid grid-cols-[7rem_repeat(6,7.5rem)] gap-s text-lg2 text-muted-foreground`,children:[(0,u.jsx)(`span`,{}),S.map(e=>(0,u.jsx)(`span`,{className:`capitalize`,children:e},e))]}),b.map(e=>x.map(t=>[!1,!0].map(n=>(0,u.jsxs)(`div`,{className:`grid grid-cols-[7rem_repeat(6,7.5rem)] items-center gap-s`,children:[(0,u.jsxs)(`span`,{className:`text-lg2 text-muted-foreground`,children:[e,` · `,t,n?` · icon`:``]}),S.map(i=>(0,u.jsx)(`div`,{children:(0,u.jsx)(l,{variant:e,size:t,iconOnly:n,icon:(0,u.jsx)(r,{className:`rtl:-scale-x-100`}),"aria-label":n?`Next`:void 0,disabled:i===`disabled`,loading:i===`loading`,"data-hover":i===`hover`||void 0,"data-active":i===`active`||void 0,"data-focus":i===`focus`||void 0,children:n?void 0:`Label`})},i))]},e+t+n))))]})},w={globals:{locale:`ar`},render:()=>(0,u.jsxs)(`div`,{className:`flex gap-s`,children:[(0,u.jsx)(l,{leadingIcon:(0,u.jsx)(n,{className:`rtl:-scale-x-100`}),variant:`secondary`,children:`رجوع`}),(0,u.jsx)(l,{trailingIcon:(0,u.jsx)(r,{className:`rtl:-scale-x-100`}),children:`متابعة`})]})},T=[`Primary`,`Secondary`,`Tertiary`,`WithIcons`,`IconOnly`,`WithBadge`,`Disabled`,`Loading`,`AllVariants`,`Arabic`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { variant: "secondary" } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { variant: "tertiary" } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "With icons",
  args: {
    leadingIcon: <ShoppingCart />,
    trailingIcon: <ArrowRight className="rtl:-scale-x-100" />,
    children: "Add to cart",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Icon only",
  args: {
    iconOnly: true,
    icon: <ArrowRight className="rtl:-scale-x-100" />,
    "aria-label": "Next",
    children: undefined,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "With badge",
  args: { badge: <Badge aria-label="2 items">2</Badge>, leadingIcon: <ShoppingCart />, children: "Cart" },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { loading: true } }`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded", a11y: { test: "off" } },
  render: () => (
    <div className="flex flex-col gap-m">
      <div className="grid grid-cols-[7rem_repeat(6,7.5rem)] gap-s text-lg2 text-muted-foreground">
        <span />
        {STATES.map((s) => (
          <span key={s} className="capitalize">
            {s}
          </span>
        ))}
      </div>
      {VARIANTS.map((variant) =>
        SIZES.map((size) =>
          [false, true].map((iconOnly) => (
            <div
              key={variant + size + iconOnly}
              className="grid grid-cols-[7rem_repeat(6,7.5rem)] items-center gap-s"
            >
              <span className="text-lg2 text-muted-foreground">
                {variant} · {size}
                {iconOnly ? " · icon" : ""}
              </span>
              {STATES.map((state) => (
                <div key={state}>
                  <Button
                    variant={variant}
                    size={size}
                    iconOnly={iconOnly}
                    icon={<ArrowRight className="rtl:-scale-x-100" />}
                    aria-label={iconOnly ? "Next" : undefined}
                    disabled={state === "disabled"}
                    loading={state === "loading"}
                    data-hover={state === "hover" || undefined}
                    data-active={state === "active" || undefined}
                    data-focus={state === "focus" || undefined}
                  >
                    {iconOnly ? undefined : "Label"}
                  </Button>
                </div>
              ))}
            </div>
          )),
        ),
      )}
    </div>
  ),
}`,...C.parameters?.docs?.source},description:{story:`The same grid as the Figma component set: Enabled · Hover · Active · Focus · Disabled · Loading.
Hover, Active and Focus are forced here with data attributes so they can be compared with Figma;
in real use they come from the mouse and keyboard.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  globals: { locale: "ar" },
  render: () => (
    <div className="flex gap-s">
      <Button leadingIcon={<ArrowLeft className="rtl:-scale-x-100" />} variant="secondary">
        رجوع
      </Button>
      <Button trailingIcon={<ArrowRight className="rtl:-scale-x-100" />}>متابعة</Button>
    </div>
  ),
}`,...w.parameters?.docs?.source},description:{story:`Shows the same buttons in Arabic. Switch the toolbar "Language" to العربية to flip direction.`,...w.parameters?.docs?.description}}}})))()}E();export{C as AllVariants,w as Arabic,v as Disabled,g as IconOnly,y as Loading,f as Primary,p as Secondary,m as Tertiary,_ as WithBadge,h as WithIcons,T as __namedExportsOrder,d as default};