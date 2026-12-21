import{R as e}from"./iframe-DeotnRmo.js";import{R as i}from"./zIndexSlice-E_t7F_kv.js";import{C as n}from"./ComposedChart-3mGsujq3.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-DLzzT2uw.js";import{X as s}from"./XAxis-BN5JD-IL.js";import{Y as c}from"./YAxis-E9txbkZk.js";import{L as d}from"./Line-22fZDYvm.js";import{R as g}from"./ReferenceLine-C77_XzXD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./RechartsWrapper-CU7pe5sE.js";import"./axisSelectors-xbp07LOO.js";import"./polarAxisSelectors-BET3DJob.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIS54JOy.js";import"./index-BeUHXwFp.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./Layer-CGkqdevN.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./Label-DAGPGbxf.js";import"./types-CKEEaNpy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-DgNGIGY7.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Curve-yKJRljki.js";import"./step-D5astVaM.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DOgkC-e_.js";import"./ActivePoints-DqFEs5fJ.js";import"./Dot-Bqqp95qN.js";import"./Symbols-D8a0c4Am.js";import"./symbol-BEYBR_5f.js";import"./activeStyles-DoD8l89q.js";import"./ErrorBarContext-VERMnvKR.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./useEffectiveDataKey-DitnmJ-B.js";import"./CartesianScaleHelper-C9Oze4oB.js";const de={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},ge=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,ge as __namedExportsOrder,de as default};
