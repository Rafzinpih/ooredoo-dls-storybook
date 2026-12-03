import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{n,t as r}from"./search-FlYXR7j3.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),a={title:`Forms/Search`,component:r,args:{placeholder:`Search by topic or keyword`},argTypes:{view:{control:`inline-radio`,options:[`first-level`,`second-level`]}},parameters:{layout:`padded`,docs:{description:{component:"Figma: **Form / Search**. `View=First level|Second level` → `view`, `Status=Populated` → value, `State=Disabled` → `disabled`. Hover and Focus are browser states."}}},decorators:[e=>(0,i.jsx)(`div`,{className:`w-96`,children:(0,i.jsx)(e,{})})]},o={},s={args:{defaultValue:`eSIM`}},c={name:`Second level`,args:{view:`second-level`}},l={args:{disabled:!0}},u={name:`All states (Figma grid)`,parameters:{a11y:{test:`off`}},render:e=>(0,i.jsx)(`div`,{className:`flex flex-col gap-s`,children:[`default`,`hover`,`focus`,`disabled`].map(t=>(0,i.jsx)(`div`,{ref:e=>{let n=e?.querySelector(`[data-slot=search]`);n&&t===`hover`&&n.setAttribute(`data-hover`,``),n&&t===`focus`&&n.setAttribute(`data-focus`,``)},children:(0,i.jsx)(r,{...e,"aria-label":t,disabled:t===`disabled`,defaultValue:t===`focus`?`Input text`:void 0})},t))})},d=[`Empty`,`Populated`,`SecondLevel`,`Disabled`,`AllStates`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { defaultValue: "eSIM" } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ name: "Second level", args: { view: "second-level" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "All states (Figma grid)",
  parameters: { a11y: { test: "off" } },
  render: (args) => (
    <div className="flex flex-col gap-s">
      {(["default", "hover", "focus", "disabled"] as const).map((s) => (
        <div
          key={s}
          ref={(el) => {
            const box = el?.querySelector("[data-slot=search]");
            if (box && s === "hover") box.setAttribute("data-hover", "");
            if (box && s === "focus") box.setAttribute("data-focus", "");
          }}
        >
          <Search
            {...args}
            aria-label={s}
            disabled={s === "disabled"}
            defaultValue={s === "focus" ? "Input text" : undefined}
          />
        </div>
      ))}
    </div>
  ),
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as AllStates,l as Disabled,o as Empty,s as Populated,c as SecondLevel,d as __namedExportsOrder,a as default};