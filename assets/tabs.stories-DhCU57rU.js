import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{N as n,n as r}from"./iframe-Fr1Y7EY-.js";import{a as i,n as a,r as o,t as s}from"./dist-DkCASjom.js";import{i as c,n as l,r as u,t as d}from"./dist-Cm3g65Ko.js";import{n as f,t as p}from"./dist-DUfqPuqh.js";import{n as m,t as h}from"./dist-CwPLO3-O.js";import{n as ee,t as te}from"./dist-CK4Zqzjg.js";import{i as ne,n as re,r as g,t as ie}from"./dist-ZPaERYwP.js";import{K as _,n as ae}from"./index.es-BcYHJ7zc.js";import{n as oe,t as v}from"./utils-DkOg_UXb.js";import{n as se,t as ce}from"./dist-BnY6BkLk.js";function y(e,t){return`${e}-trigger-${t}`}function b(e,t){return`${e}-content-${t}`}var x,S,C,w,T,E,le,ue,D,de,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{x=e(n(),1),c(),a(),ne(),m(),i(),p(),d(),te(),S=r(),C=Object.defineProperty,w=(e,t)=>C(e,`name`,{value:t,configurable:!0}),T={Automatic:`automatic`,Manual:`manual`},E=`Tabs`,[le,ue]=s(E,[g]),D=g(),[de,O]=le(E),k=x.forwardRef(w(function(e,t){let{__scopeTabs:n,value:r,onValueChange:i,defaultValue:a,orientation:s=`horizontal`,dir:c,activationMode:u=T.Automatic,...d}=e,p=f(c),[m,h]=l({prop:r,onChange:i,defaultProp:a??``,caller:E});return(0,S.jsx)(de,{scope:n,baseId:ee(),value:m,onValueChange:h,orientation:s,dir:p,activationMode:u,children:(0,S.jsx)(o.div,{dir:p,"data-orientation":s,...d,ref:t})})},`Tabs`)),A=`TabsList`,j=x.forwardRef(w(function(e,t){let{__scopeTabs:n,loop:r=!0,...i}=e,a=O(A,n),s=D(n);return(0,S.jsx)(ie,{asChild:!0,...s,orientation:a.orientation,dir:a.dir,loop:r,children:(0,S.jsx)(o.div,{role:`tablist`,"aria-orientation":a.orientation,...i,ref:t})})},`TabsList`)),M=`TabsTrigger`,N=x.forwardRef(w(function(e,t){let{__scopeTabs:n,value:r,disabled:i=!1,...a}=e,s=O(M,n),c=D(n),l=y(s.baseId,r),d=b(s.baseId,r),f=r===s.value;return(0,S.jsx)(re,{asChild:!0,...c,focusable:!i,active:f,children:(0,S.jsx)(o.button,{type:`button`,role:`tab`,"aria-selected":f,"aria-controls":d,"data-state":f?`active`:`inactive`,"data-disabled":i?``:void 0,disabled:i,id:l,...a,ref:t,onMouseDown:u(e.onMouseDown,e=>{!i&&e.button===0&&e.ctrlKey===!1?(e.currentTarget.focus(),s.onValueChange(r)):e.preventDefault()}),onKeyDown:u(e.onKeyDown,e=>{i||e.target!==e.currentTarget||[` `,`Enter`].includes(e.key)&&s.onValueChange(r)}),onFocus:u(e.onFocus,()=>{let e=s.activationMode!==T.Manual;!f&&!i&&e&&s.onValueChange(r)})})})},`TabsTrigger`)),P=`TabsContent`,F=x.forwardRef(w(function(e,t){let{__scopeTabs:n,value:r,forceMount:i,children:a,...s}=e,c=O(P,n),l=y(c.baseId,r),u=b(c.baseId,r),d=r===c.value,f=x.useRef(d);return x.useEffect(()=>{let e=requestAnimationFrame(()=>f.current=!1);return()=>cancelAnimationFrame(e)},[]),(0,S.jsx)(h,{present:i||d,children:({present:n})=>(0,S.jsx)(o.div,{"data-state":d?`active`:`inactive`,"data-orientation":c.orientation,role:`tabpanel`,"aria-labelledby":l,hidden:!n,id:u,tabIndex:0,...s,ref:t,style:{...e.style,animationDuration:f.current?`0s`:void 0},children:n&&a})})},`TabsContent`)),w(y,`makeTriggerId`),w(b,`makeContentId`)})))()}function L({className:e,...t}){return(0,H.jsx)(k,{"data-slot":`tabs`,className:v(`flex flex-col gap-s`,e),...t})}function R({className:e,size:t=`large`,variant:n=`fill`,...r}){return(0,H.jsx)(U.Provider,{value:{size:t,variant:n},children:(0,H.jsx)(j,{"data-slot":`tabs-list`,"data-size":t,"data-variant":n,className:v(`inline-flex max-w-full items-center overflow-x-auto p-1`,n===`fill`?`gap-xxs`:`gap-0`,e),...r})})}function z({className:e,icon:t,subtitle:n,children:r,...i}){let{size:a,variant:o}=V.useContext(U);return(0,H.jsxs)(N,{"data-slot":`tabs-trigger`,className:v(W({size:a,variant:o}),e),...i,children:[t,r,n!=null&&(0,H.jsx)(`span`,{className:`font-normal opacity-80`,children:n})]})}function B({className:e,...t}){return(0,H.jsx)(F,{"data-slot":`tabs-content`,className:v(`outline-none focus-visible:ring-3 focus-visible:ring-ring`,e),...t})}var V,H,U,W;function G(){return(G=t((()=>{V=e(n(),1),I(),se(),oe(),H=r(),U=V.createContext({size:`large`,variant:`fill`}),W=ce([`relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-xxs whitespace-nowrap`,`px-s py-xs outline-none transition-[color,background-color,box-shadow] duration-150`,`focus-state:ring-3 focus-state:ring-ring disabled:cursor-not-allowed`,`data-[state=active]:font-medium [&_svg]:size-4 [&_svg]:shrink-0`],{variants:{size:{large:`text-b1-rubik`,medium:`text-b3-rubik`},variant:{fill:[`rounded-sm`,`data-[state=active]:bg-(--ods-ooredoo-blue-50) data-[state=active]:text-(--ods-ooredoo-blue-500)`,`data-[state=active]:hover-state:bg-(--ods-ooredoo-blue-100)`,`data-[state=active]:focus-state:text-(--ods-ooredoo-blue-700)`,`data-[state=active]:active-state:bg-(--ods-ooredoo-blue-200) data-[state=active]:active-state:text-(--ods-ooredoo-blue-800)`,`data-[state=active]:disabled:bg-muted data-[state=active]:disabled:text-(--ods-mono-dark-gray-400)`],line:[`rounded-none border-b border-(--ods-mono-dark-gray-100) focus-state:rounded-sm`,`data-[state=active]:border-b-2 data-[state=active]:border-(--ods-ooredoo-red-500) data-[state=active]:text-(--ods-ooredoo-blue-500)`,`data-[state=active]:hover-state:border-(--ods-ooredoo-red-700)`,`data-[state=active]:focus-state:border-(--ods-ooredoo-red-700) data-[state=active]:focus-state:text-(--ods-ooredoo-blue-700)`,`data-[state=active]:active-state:border-(--ods-ooredoo-red-800) data-[state=active]:active-state:text-(--ods-ooredoo-blue-800)`,`data-[state=active]:disabled:border-(--ods-ooredoo-red-600) data-[state=active]:disabled:text-(--ods-mono-dark-gray-400)`]}},compoundVariants:[{size:`large`,class:[`data-[state=inactive]:text-(--ods-selector-action)`,`data-[state=inactive]:hover-state:text-(--ods-selector-action-hover)`,`data-[state=inactive]:active-state:text-(--ods-selector-action-hover)`,`data-[state=inactive]:focus-state:text-(--ods-selector-action-focus)`,`data-[state=inactive]:disabled:text-(--ods-selector-action-disabled)`]},{size:`medium`,class:[`data-[state=inactive]:text-(--ods-mono-dark-gray-100)`,`data-[state=inactive]:hover-state:text-(--ods-mono-dark-gray-200)`,`data-[state=inactive]:active-state:text-(--ods-mono-dark-gray-200)`,`data-[state=inactive]:disabled:text-(--ods-mono-gray-300)`]}]})})))()}var K,q,J,Y,X,Z,fe,Q,$,pe;function me(){return(me=t((()=>{ae(),G(),K=r(),q={title:`Navigation/Tabs`,component:R,args:{size:`large`,variant:`fill`},argTypes:{size:{control:`inline-radio`,options:[`large`,`medium`]},variant:{control:`inline-radio`,options:[`fill`,`line`]}},parameters:{docs:{description:{component:"Figma: **Anchors / Tab** (Molecules › Navigation). One Figma Tab = one `TabsTrigger`. `Size` → `size` and `Show Fill`/`Show Line` → `variant` on `TabsList`; `Selected` = the Tabs `value`; `State=Disabled` → `disabled`; `Show Icon` → `icon`; `Show Subtitle` → `subtitle`. Hover/Active/Focus are browser states."}}},render:e=>(0,K.jsxs)(L,{defaultValue:`plans`,children:[(0,K.jsxs)(R,{...e,"aria-label":`Account sections`,children:[(0,K.jsx)(z,{value:`plans`,children:`Plans`}),(0,K.jsx)(z,{value:`usage`,children:`Usage`}),(0,K.jsx)(z,{value:`bills`,children:`Bills`}),(0,K.jsx)(z,{value:`locked`,disabled:!0,children:`Locked`})]}),(0,K.jsx)(B,{value:`plans`,className:`text-b2`,children:`Your plans`}),(0,K.jsx)(B,{value:`usage`,className:`text-b2`,children:`Your usage`}),(0,K.jsx)(B,{value:`bills`,className:`text-b2`,children:`Your bills`})]})},J={},Y={args:{size:`medium`}},X={args:{variant:`line`}},Z={name:`With icon and subtitle`,args:{size:`medium`},render:e=>(0,K.jsx)(L,{defaultValue:`a`,children:(0,K.jsxs)(R,{...e,"aria-label":`Lines`,children:[(0,K.jsx)(z,{value:`a`,icon:(0,K.jsx)(_,{}),subtitle:`+974 5555`,children:`Mobile`}),(0,K.jsx)(z,{value:`b`,icon:(0,K.jsx)(_,{}),subtitle:`+974 6666`,children:`Mobile 2`})]})})},fe=[`resting`,`hover`,`active`,`focus`,`disabled`],Q={name:`All variants (Figma grid)`,parameters:{layout:`padded`,a11y:{test:`off`}},render:()=>(0,K.jsx)(`div`,{className:`flex flex-col gap-m`,children:[`fill`,`line`].map(e=>[`large`,`medium`].map(t=>[!0,!1].map(n=>(0,K.jsxs)(`div`,{className:`grid grid-cols-[10rem_repeat(5,7.5rem)] items-center gap-s`,children:[(0,K.jsxs)(`span`,{className:`text-lg2 text-muted-foreground`,children:[e,` · `,t,` · `,n?`selected`:`unselected`]}),fe.map(r=>(0,K.jsx)(L,{value:n?`t`:`other`,children:(0,K.jsx)(R,{size:t,variant:e,"aria-label":r,children:(0,K.jsx)(z,{value:`t`,disabled:r===`disabled`,"data-hover":r===`hover`||void 0,"data-active":r===`active`||void 0,"data-focus":r===`focus`||void 0,children:`Tab 01`})})},r))]},e+t+n))))})},$={globals:{locale:`ar`},render:()=>(0,K.jsx)(L,{defaultValue:`a`,children:(0,K.jsxs)(R,{"aria-label":`أقسام`,children:[(0,K.jsx)(z,{value:`a`,children:`الباقات`}),(0,K.jsx)(z,{value:`b`,children:`الاستخدام`}),(0,K.jsx)(z,{value:`c`,children:`الفواتير`})]})})},pe=[`Large`,`Medium`,`Line`,`WithIcon`,`AllVariants`,`Arabic`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ args: { size: "medium" } }`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ args: { variant: "line" } }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "With icon and subtitle",
  args: { size: "medium" },
  render: (args) => (
    <Tabs defaultValue="a">
      <TabsList {...args} aria-label="Lines">
        <TabsTrigger value="a" icon={<DeviceMobileCamera />} subtitle="+974 5555">
          Mobile
        </TabsTrigger>
        <TabsTrigger value="b" icon={<DeviceMobileCamera />} subtitle="+974 6666">
          Mobile 2
        </TabsTrigger>
      </TabsList>
    </Tabs>
  ),
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: "All variants (Figma grid)",
  parameters: { layout: "padded", a11y: { test: "off" } },
  render: () => (
    <div className="flex flex-col gap-m">
      {(["fill", "line"] as const).map((variant) =>
        (["large", "medium"] as const).map((size) =>
          [true, false].map((selected) => (
            <div
              key={variant + size + selected}
              className="grid grid-cols-[10rem_repeat(5,7.5rem)] items-center gap-s"
            >
              <span className="text-lg2 text-muted-foreground">
                {variant} · {size} · {selected ? "selected" : "unselected"}
              </span>
              {STATES.map((state) => (
                <Tabs key={state} value={selected ? "t" : "other"}>
                  <TabsList size={size} variant={variant} aria-label={state}>
                    <TabsTrigger
                      value="t"
                      disabled={state === "disabled"}
                      data-hover={state === "hover" || undefined}
                      data-active={state === "active" || undefined}
                      data-focus={state === "focus" || undefined}
                    >
                      Tab 01
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              ))}
            </div>
          )),
        ),
      )}
    </div>
  ),
}`,...Q.parameters?.docs?.source},description:{story:`Same grid as Figma: rows = size × selected, columns = Resting · Hover · Active · Focus · Disabled (forced).`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  globals: { locale: "ar" },
  render: () => (
    <Tabs defaultValue="a">
      <TabsList aria-label="أقسام">
        <TabsTrigger value="a">الباقات</TabsTrigger>
        <TabsTrigger value="b">الاستخدام</TabsTrigger>
        <TabsTrigger value="c">الفواتير</TabsTrigger>
      </TabsList>
    </Tabs>
  ),
}`,...$.parameters?.docs?.source}}}})))()}me();export{Q as AllVariants,$ as Arabic,J as Large,X as Line,Y as Medium,Z as WithIcon,pe as __namedExportsOrder,q as default};