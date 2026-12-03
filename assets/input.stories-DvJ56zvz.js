import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,n}from"./iframe-Fr1Y7EY-.js";import{X as r,n as i}from"./index.es-BcYHJ7zc.js";import{n as a,t as o}from"./input-D9phss1Z.js";function s(e){let[t,n]=(0,l.useState)(`Input text`);return(0,u.jsx)(o,{...e,value:t,onChange:e=>n(e.target.value),onClear:()=>n(``),leadingIcon:(0,u.jsx)(r,{})})}function c({state:e}){return(0,u.jsx)(`div`,{ref:t=>{let n=t?.querySelector(`[data-slot=input-box]`);n&&e===`hover`&&n.setAttribute(`data-hover`,``),n&&e===`focus`&&n.setAttribute(`data-focus`,``)},children:(0,u.jsx)(o,{label:`Label`,hint:`Hint text`,defaultValue:`Input text`,leadingIcon:(0,u.jsx)(r,{}),clearable:!0,status:e===`error`||e===`success`?e:void 0,disabled:e===`disabled`})})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{l=t(),i(),a(),u=n(),d={title:`Forms/Input`,component:o,args:{label:`Label`,placeholder:`Placeholder`,hint:`Hint text`},argTypes:{status:{control:`inline-radio`,options:[void 0,`error`,`success`]},leadingIcon:{control:!1},trailingIcon:{control:!1}},parameters:{layout:`padded`,docs:{description:{component:'Figma: **Form / Input field / Textual** and **Numeric**. `Label` → `label` (shown once the field has a value, like Figma), `Hint` → `hint`, `State=Error/Success` → `status`, `State=Disabled` → `disabled`, `Show Leading Icon` → `leadingIcon`, `Close`/`Payment Method` → `trailingIcon` / `onClear`. Numeric = `type="number"` or `inputMode="numeric"`. Hover and Focus are browser states.'}}},decorators:[e=>(0,u.jsx)(`div`,{className:`w-80`,children:(0,u.jsx)(e,{})})]},f={},p={args:{defaultValue:`Input text`}},m={name:`With leading icon`,args:{defaultValue:`Input text`,leadingIcon:(0,u.jsx)(r,{})}},h={args:{defaultValue:`Input text`,status:`error`,hint:`Enter a valid number`}},g={args:{defaultValue:`Input text`,status:`success`,hint:`Looks good`}},_={args:{defaultValue:`Input text`,disabled:!0}},v={args:{label:`Amount`,placeholder:`000`,inputMode:`numeric`,type:`number`}},y={render:e=>(0,u.jsx)(s,{...e})},b=[`default`,`hover`,`focus`,`error`,`success`,`disabled`],x={name:`All states (Figma grid)`,parameters:{a11y:{test:`off`}},decorators:[e=>(0,u.jsx)(`div`,{className:`w-auto`,children:(0,u.jsx)(e,{})})],render:()=>(0,u.jsx)(`div`,{className:`grid w-max grid-cols-3 gap-x-lg gap-y-m`,children:b.map(e=>(0,u.jsxs)(`div`,{className:`w-72`,children:[(0,u.jsx)(`p`,{className:`mb-xxs text-lg2 text-muted-foreground capitalize`,children:e}),(0,u.jsx)(c,{state:e})]},e))})},S=[`Empty`,`Populated`,`WithIcon`,`Error`,`Success`,`Disabled`,`Numeric`,`Clearable`,`AllStates`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { defaultValue: "Input text" } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "With leading icon",
  args: { defaultValue: "Input text", leadingIcon: <Cube /> },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: "Input text", status: "error", hint: "Enter a valid number" },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { defaultValue: "Input text", status: "success", hint: "Looks good" } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { defaultValue: "Input text", disabled: true } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { label: "Amount", placeholder: "000", inputMode: "numeric", type: "number" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: (args) => <ClearableDemo {...args} /> }`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "All states (Figma grid)",
  parameters: { a11y: { test: "off" } },
  decorators: [
    (S) => (
      <div className="w-auto">
        <S />
      </div>
    ),
  ],
  render: () => (
    <div className="grid w-max grid-cols-3 gap-x-lg gap-y-m">
      {STATES.map((s) => (
        <div key={s} className="w-72">
          <p className="mb-xxs text-lg2 text-muted-foreground capitalize">{s}</p>
          <InputWithForcedState state={s} />
        </div>
      ))}
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`Same states as Figma (Hover and Focus forced with data attributes).`,...x.parameters?.docs?.description}}}})))()}C();export{x as AllStates,y as Clearable,_ as Disabled,f as Empty,h as Error,v as Numeric,p as Populated,g as Success,m as WithIcon,S as __namedExportsOrder,d as default};