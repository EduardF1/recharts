import{R as t}from"./iframe-DeotnRmo.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-E9txbkZk.js";import{R as l}from"./zIndexSlice-E_t7F_kv.js";import{C as x}from"./ComposedChart-3mGsujq3.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CLFAb1hR.js";import{L as a}from"./Line-22fZDYvm.js";import{X as c}from"./XAxis-BN5JD-IL.js";import{T as g}from"./Tooltip-XN4KyqIO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./Label-DAGPGbxf.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BET3DJob.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./axisSelectors-xbp07LOO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./Layer-CGkqdevN.js";import"./types-CKEEaNpy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-CIS54JOy.js";import"./index-BeUHXwFp.js";import"./RechartsWrapper-CU7pe5sE.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Rectangle-C9ZozqqG.js";import"./useAnimationId-DOgkC-e_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./tooltipContext-CLXi5ycB.js";import"./ErrorBarContext-VERMnvKR.js";import"./activeStyles-DoD8l89q.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./getZIndexFromUnknown-0fc4B6qK.js";import"./useEffectiveDataKey-DitnmJ-B.js";import"./getMaxDotSize-DgNGIGY7.js";import"./Curve-yKJRljki.js";import"./step-D5astVaM.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DqFEs5fJ.js";import"./Dot-Bqqp95qN.js";import"./Symbols-D8a0c4Am.js";import"./symbol-BEYBR_5f.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cm95pqb6.js";import"./Sector-DLDmyEgM.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
