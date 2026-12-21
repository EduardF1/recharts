import{u as n,j as e}from"./index-d8efT7tr.js";import{M as o,C as h}from"./blocks-CG0k7498.js";import{C as d,W as s}from"./dimensions.stories-hMnCWajW.js";import"./iframe-DeotnRmo.js";import"./preload-helper-Dp1pzeXC.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./index-BeUHXwFp.js";import"./ChartSizeDimensions-D7lXjNFB.js";import"./zIndexSlice-E_t7F_kv.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./ComposedChart-3mGsujq3.js";import"./RechartsWrapper-CU7pe5sE.js";import"./axisSelectors-xbp07LOO.js";import"./polarAxisSelectors-BET3DJob.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIS54JOy.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./Page-Cj8EiXz7.js";import"./Line-22fZDYvm.js";import"./getMaxDotSize-DgNGIGY7.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Label-DAGPGbxf.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./Layer-CGkqdevN.js";import"./Curve-yKJRljki.js";import"./types-CKEEaNpy.js";import"./step-D5astVaM.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DOgkC-e_.js";import"./ActivePoints-DqFEs5fJ.js";import"./Dot-Bqqp95qN.js";import"./Symbols-D8a0c4Am.js";import"./symbol-BEYBR_5f.js";import"./activeStyles-DoD8l89q.js";import"./ErrorBarContext-VERMnvKR.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./useEffectiveDataKey-DitnmJ-B.js";import"./XAxis-BN5JD-IL.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./YAxis-E9txbkZk.js";import"./Legend-ThjKIeS3.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";function t(r){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",ul:"ul",...n(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:d}),`
`,e.jsxs(i.h1,{id:"usechartwidth-usechartheight",children:[e.jsx(i.code,{children:"useChartWidth"}),", ",e.jsx(i.code,{children:"useChartHeight"})]}),`
`,e.jsxs(i.p,{children:["The ",e.jsx(i.code,{children:"useChartWidth"})," hook returns the width of the chart in pixels. ",e.jsx(i.code,{children:"useChartHeight"})," returns the height of the chart in pixels."]}),`
`,e.jsxs(i.p,{children:["If you are using chart with hardcoded ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` props, then the width returned will be the same
as the `,e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"})," prop on the main chart element."]}),`
`,e.jsxs(i.p,{children:["If you are using a chart with a ",e.jsx(i.code,{children:"ResponsiveContainer"}),`, the width and height will be the size of the chart
as the ResponsiveContainer has decided it would be.`]}),`
`,e.jsxs(i.p,{children:["If the chart has any axes or legend, the ",e.jsx(i.code,{children:"width"})," and ",e.jsx(i.code,{children:"height"}),` will be the size of the chart
including the axes and legend.`]}),`
`,e.jsx(i.p,{children:`The dimensions do not scale, meaning as user zoom in and out, the width/height number will not change
as the chart gets visually larger or smaller.`}),`
`,e.jsx(h,{of:s,layout:"padded"}),`
`,e.jsx(i.h2,{id:"parent-component",children:"Parent Component"}),`
`,e.jsx(i.p,{children:"The hooks can be used within any chart:"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<AreaChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<BarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ComposedChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<FunnelChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<LineChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<PieChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<RadialBarChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Sankey/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<ScatterChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<SunburstChart/>"})}),`
`,e.jsx(i.li,{children:e.jsx(i.code,{children:"<Treemap/>"})}),`
`]})]})}function ae(r={}){const{wrapper:i}={...n(),...r.components};return i?e.jsx(i,{...r,children:e.jsx(t,{...r})}):t(r)}export{ae as default};
