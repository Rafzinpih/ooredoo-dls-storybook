import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{n,t as r}from"./checkbox-BHDZG5YD.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),a={title:`Forms/Checkbox`,component:r,args:{"aria-label":`Accept`},parameters:{docs:{description:{component:"Figma: **Form / Picker** with `Single selection=False`. `Checked` → `checked`, `State=Disabled` → `disabled`. Hover/Focus/Active are browser states."}}}},o={},s={args:{defaultChecked:!0}},c={name:`With label`,args:{label:`I accept the terms`,"aria-label":void 0}},l=[`resting`,`hover`,`focus`,`disabled`],u={name:`All states (Figma grid)`,parameters:{a11y:{test:`off`}},render:()=>(0,i.jsx)(`div`,{className:`grid grid-cols-4 items-center gap-m`,children:[!1,!0].map(e=>l.map(t=>(0,i.jsx)(r,{"aria-label":t,defaultChecked:e,disabled:t===`disabled`,"data-hover":t===`hover`||void 0,"data-focus":t===`focus`||void 0},String(e)+t)))})},d=[`Unchecked`,`Checked`,`WithLabel`,`AllStates`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { defaultChecked: true } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "With label",
  args: { label: "I accept the terms", "aria-label": undefined },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "All states (Figma grid)",
  parameters: { a11y: { test: "off" } },
  render: () => (
    <div className="grid grid-cols-4 items-center gap-m">
      {[false, true].map((checked) =>
        STATES.map((s) => (
          <Checkbox
            key={String(checked) + s}
            aria-label={s}
            defaultChecked={checked}
            disabled={s === "disabled"}
            data-hover={s === "hover" || undefined}
            data-focus={s === "focus" || undefined}
          />
        )),
      )}
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:`Figma grid: unchecked and checked × Resting, Hover, Focus, Disabled.`,...u.parameters?.docs?.description}}}})))()}f();export{u as AllStates,s as Checked,o as Unchecked,c as WithLabel,d as __namedExportsOrder,a as default};