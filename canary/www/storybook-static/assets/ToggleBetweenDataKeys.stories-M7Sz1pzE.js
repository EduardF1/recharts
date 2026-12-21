import{r as p,R as t}from"./iframe-DeotnRmo.js";import{L as m}from"./LineChart-DRuNDBKu.js";import{R as s}from"./zIndexSlice-E_t7F_kv.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DLzzT2uw.js";import{X as d}from"./XAxis-BN5JD-IL.js";import{Y as y}from"./YAxis-E9txbkZk.js";import{L as u}from"./Legend-ThjKIeS3.js";import{L as h}from"./Line-22fZDYvm.js";import{T as g}from"./Tooltip-XN4KyqIO.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CU7pe5sE.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./axisSelectors-xbp07LOO.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./polarAxisSelectors-BET3DJob.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CIS54JOy.js";import"./index-BeUHXwFp.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./Layer-CGkqdevN.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./Label-DAGPGbxf.js";import"./types-CKEEaNpy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D8a0c4Am.js";import"./symbol-BEYBR_5f.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-DgNGIGY7.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Curve-yKJRljki.js";import"./step-D5astVaM.js";import"./useAnimationId-DOgkC-e_.js";import"./ActivePoints-DqFEs5fJ.js";import"./Dot-Bqqp95qN.js";import"./activeStyles-DoD8l89q.js";import"./ErrorBarContext-VERMnvKR.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./useEffectiveDataKey-DitnmJ-B.js";import"./Cross-Cm95pqb6.js";import"./Rectangle-C9ZozqqG.js";import"./util-Dxo8gN5i.js";import"./Sector-DLDmyEgM.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
