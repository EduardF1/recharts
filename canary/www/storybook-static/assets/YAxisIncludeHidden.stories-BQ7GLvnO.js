import{r as f,R as e}from"./iframe-DeotnRmo.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-E9txbkZk.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-E_t7F_kv.js";import{C as k}from"./ComposedChart-3mGsujq3.js";import{X as K}from"./XAxis-BN5JD-IL.js";import{L as v}from"./Legend-ThjKIeS3.js";import{B as a}from"./Bar-CLFAb1hR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dh5n9aPW.js";import"./get-DkFe6FfX.js";import"./Label-DAGPGbxf.js";import"./Text-DdoWIBZN.js";import"./ZIndexLayer-BaEixXi_.js";import"./index-VKtK86GT.js";import"./index-VqAd_rPp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BET3DJob.js";import"./redux-toolkit.esm-Dr57z6yP.js";import"./axisSelectors-xbp07LOO.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B6Ai_b4r.js";import"./tags-1ets24TJ.js";import"./Layer-CGkqdevN.js";import"./types-CKEEaNpy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BFU1wj67.js";import"./index-CIS54JOy.js";import"./index-BeUHXwFp.js";import"./RechartsWrapper-CU7pe5sE.js";import"./index-7RRS5BFK.js";import"./fillDefinitions-Cc-zub4a.js";import"./CartesianChart-Cs5K74nt.js";import"./chartDataContext-EJx_EJXl.js";import"./CategoricalChart-JaFct6uV.js";import"./Symbols-D8a0c4Am.js";import"./symbol-BEYBR_5f.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Xa9-V6Qo.js";import"./Rectangle-C9ZozqqG.js";import"./useAnimationId-DOgkC-e_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-kzgcm_1z.js";import"./tooltipContext-CLXi5ycB.js";import"./ErrorBarContext-VERMnvKR.js";import"./activeStyles-DoD8l89q.js";import"./SetGraphicalItem-D7d4xawQ.js";import"./getZIndexFromUnknown-0fc4B6qK.js";import"./useEffectiveDataKey-DitnmJ-B.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
