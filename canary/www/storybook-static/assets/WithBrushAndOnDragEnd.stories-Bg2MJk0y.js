import{R as t}from"./iframe-DeotnRmo.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-E_t7F_kv.js";import{B as p}from"./BarChart-DfWD4vY8.js";import{X as l}from"./XAxis-BN5JD-IL.js";import{Y as h}from"./YAxis-E9txbkZk.js";import{B as x}from"./Brush-CTbtMPXc.js";import{B as c}from"./Bar-CLFAb1hR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./RechartsWrapper-CU7pe5sE.js";import"./axisSelectors-xbp07LOO.js";import"./polarAxisSelectors-BET3DJob.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIS54JOy.js";import"./index-BeUHXwFp.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./Layer-CGkqdevN.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./Label-DAGPGbxf.js";import"./types-CKEEaNpy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Rectangle-C9ZozqqG.js";import"./useAnimationId-DOgkC-e_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./tooltipContext-CLXi5ycB.js";import"./ErrorBarContext-VERMnvKR.js";import"./activeStyles-DoD8l89q.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./getZIndexFromUnknown-0fc4B6qK.js";import"./useEffectiveDataKey-DitnmJ-B.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
