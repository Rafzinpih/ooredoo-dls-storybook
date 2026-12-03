import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-Fr1Y7EY-.js";import{n,t as r}from"./inline-message-B0FtK9Do.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i=t(),a={title:`Feedback/Inline message`,component:r,args:{status:`neutral`,title:`This is a title`,children:`This is a message`},argTypes:{status:{control:`inline-radio`,options:[`neutral`,`informative`,`warning`,`positive`,`negative`]},link:{control:!1}},parameters:{docs:{description:{component:"Figma: **Prompter / Generic message** (English + Arabic). `Status` → `status`, `Show Title` + Label → `title`, `Show Body` + Body → children, `Show Link` + Link → `link`. `Mobile` is screen size (smaller type below 768px)."}}}},o={},s={args:{status:`informative`}},c={args:{status:`warning`}},l={args:{status:`positive`}},u={args:{status:`negative`}},d={name:`With link`,args:{status:`informative`,link:(0,i.jsx)(`a`,{href:`#details`,className:`text-link3 underline`,children:`Details`})}},f={name:`All variants (Figma grid)`,parameters:{layout:`padded`},render:()=>(0,i.jsx)(`div`,{className:`grid grid-cols-[repeat(5,20.4375rem)] gap-m`,children:[`neutral`,`informative`,`warning`,`positive`,`negative`].map(e=>(0,i.jsx)(r,{status:e,title:`This is a title`,children:`This is a message`},e))})},p={globals:{locale:`ar`},args:{status:`positive`,title:`تم الحفظ`,children:`تم حفظ التغييرات`}},m=[`Neutral`,`Informative`,`Warning`,`Positive`,`Negative`,`WithLink`,`AllVariants`,`Arabic`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { status: "informative" } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { status: "warning" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { status: "positive" } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { status: "negative" } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "With link",
  args: {
    status: "informative",
    link: (
      <a href="#details" className="text-link3 underline">
        Details
      </a>
    ),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-[repeat(5,20.4375rem)] gap-m">
      {(["neutral", "informative", "warning", "positive", "negative"] as const).map((s) => (
        <InlineMessage key={s} status={s} title="This is a title">
          This is a message
        </InlineMessage>
      ))}
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`Same row as Figma: Neutral · Informative · Warning · Positive · Negative.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  globals: { locale: "ar" },
  args: { status: "positive", title: "تم الحفظ", children: "تم حفظ التغييرات" },
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as AllVariants,p as Arabic,s as Informative,u as Negative,o as Neutral,l as Positive,c as Warning,d as WithLink,m as __namedExportsOrder,a as default};