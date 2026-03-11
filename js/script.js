// --- 資料結構定義 (加入 articleText 關聯公約條文) ---
const treeData = {
  name: "CRPD 第二次國家審查\n結論性意見",
  children: [
    {
      name: "I. 引言 (點次 1-13)",
      details: "1. 2014年通過CRPD施行法。2017年通過初次審查。\n2. 2020年提交第二次國家報告，受疫情影響延至2022年審查。\n3-5. 邀請5位國際專家組成委員會(IRC)，並收到平行報告。\n7-9. 2022年8月在台北舉行審查會議，採實體與線上混合。\n10-13. 肯定政府決心，強調身心障礙者參與至關重要，並感謝公民社會與衛福部的協助。",
      articleText: "此部分為審查會議的背景說明、程序性敘述與感謝辭，並未對應單一公約條文。"
    },
    {
      name: "II. 正面意見 (點次 14)",
      details: "14. 委員會肯定國家在以下方面的努力：\na. 成立國家人權委員會。\nb. 發布國家人權行動計畫。\nc. 制定包含指標的 CRPD 行動計畫（回應2017建議）。\nd. 發展兒少替代性照顧政策，減少非必要家外安置。",
      articleText: "總體檢視國家在落實各項公約權利與人權保障機制的進展，肯定其在法制面與政策面的正向發展。"
    },
    {
      name: "III. 一般性議題 (點次 15-35)",
      children: [
        { name: "人權模式", details: "15-19. 強調典範轉移，將身障者視為權利主體而非被照顧對象。從集中式照顧轉向社區自立生活、從隔離到融合。對政府依然採取慈善/生物醫學模式感到失望。", articleText: "第 1 條 宗旨\n本公約宗旨係促進、保障與確保所有身心障礙者充分及平等享有所有人權及基本自由，並促進對身心障礙者固有尊嚴之尊重。\n\n第 3 條 一般原則\n(a)尊重固有尊嚴、包括自由作出自己選擇之個人自主及個人自立；\n(d)尊重差異，接受身心障礙者是人之多元性之一部分與人類之一份子；" },
        { name: "平等及不歧視", details: "20-22. 缺乏適當的平等立法，未明確規定拒絕提供合理調整構成歧視。導致就業歧視及污名化持續存在。", articleText: "第 5 條 平等與不歧視\n1. 締約國確認，在法律之前，人人平等，有權不受任何歧視地享有法律給予之平等保障與平等受益。\n2. 締約國應禁止所有基於身心障礙之歧視...\n3. 為促進平等與消除歧視，締約國應採取所有適當步驟，以確保提供合理之對待。" },
        { name: "參與", details: "23-24. 參與是核心。目前促進參與的機制不充分且不可及，申訴機制也不實用。", articleText: "第 4 條 一般義務\n3. 為執行本公約以發展及實施立法及政策時... 締約國應與代表身心障礙者之組織、身心障礙者，包括身心障礙兒童，密切協商，以使其積極涉入。\n第 33 條 國家實施與監測\n3. 公民社會，特別是身心障礙者及其代表組織，應涉入並充分參與監測程序。" },
        { name: "在社區中生活", details: "25-26. 面臨交通、資訊、學校等不可及。政府計畫建造新機構背離CRPD精神，應將資金投資於社區式支持服務。", articleText: "第 19 條 自立生活與融合社區\n本公約締約國體認所有身心障礙者享有於社區中生活之平等權利以及與其他人同等之選擇，並應採取有效及適當之措施，以促進身心障礙者充分享有該等權利以及充分融合及參與社區..." },
        { name: "心理健康", details: "27-28. 採取高度保護主義，著重留置和強制治療（生物醫學模式）。缺乏促進心理健康和復元取向。", articleText: "第 14 條 人身自由與安全\n1(b)不被非法或任意剝奪自由... 且於任何情況下均不得以身心障礙作為剝奪自由之理由。\n第 25 條 健康\n(d)要求醫事人員，包括於徵得身心障礙者自由意識並知情同意之基礎上，提供身心障礙者與其他人相同品質之照護..." },
        { name: "身心障礙策略與協調", details: "29-35. 缺乏整體實施願景，跨部會協調不足。建議發展涵蓋所有條款的身心障礙策略，並由國家人權委員會監督。", articleText: "第 33 條 國家實施與監測\n1. 締約國應依其組織體制...於政府內設立或指定一協調機制，以促進不同部門及不同層級間之有關行動。\n2. 締約國應...指定或設立一架構，包括一個或多個獨立機制，以促進、保障與監測本公約之實施。" }
      ]
    },
    {
      name: "IV. 主要關切及建議",
      children: [
        {
          name: "A. 一般原則及義務(第1-4條)",
          children: [
            { name: "關切情形 (點次 36)", details: "36. 關切情形：\na. 身權法草案對身障定義不符CRPD。\nb. 未經常性諮詢身障團體，意見未被納入。\nc. 缺乏實施CRPD的國家策略。\nd. 公部門與社區缺乏身障權利培訓。", articleText: "第 1 條 宗旨\n身心障礙者包括肢體、精神、智力或感官長期損傷者，其損傷與各種障礙相互作用，可能阻礙身心障礙者與他人於平等基礎上充分有效參與社會。\n第 4 條 一般義務\n3. ...締約國應與代表身心障礙者之組織、身心障礙者，包括身心障礙兒童，密切協商，以使其積極涉入。" },
            { name: "委員會建議 (點次 37)", details: "37. 建議國家：\na. 修正身權法草案中身障的定義。\nb. 確保身障者積極、定期參與程序。\nc. 納入聲音，通過國家身心障礙策略。\nd. 提供資源予身障團體辦理培訓教育。", articleText: "第 8 條 意識提升\n1. 締約國承諾採取立即有效與適當措施，以便：\n(a)提高整個社會...對身心障礙者之認識，促進對身心障礙者權利與尊嚴之尊重；\n(d)推行瞭解身心障礙者及其權利之培訓方案。" }
          ]
        },
        {
          name: "B. 個別權利(第5-33條)",
          children: [
            {
              name: "平等及不歧視 (第5條)",
              children: [
                { name: "關切 (38-40)", details: "38-40. 尚未制定綜合性平等法案；人員對拒絕合理調整缺乏瞭解；LGBTIQ保障僅限學校與職場。", articleText: "第 5 條 平等與不歧視\n1. 締約國確認，在法律之前，人人平等...\n2. 締約國應禁止所有基於身心障礙之歧視，保障身心障礙者獲得平等與有效之法律保護..." },
                { name: "建議 (41)", details: "41. a-i. 提交平等法案前應諮詢；法案應明定直接/間接/交織歧視及拒絕合理調整為非法；提供有效救濟與法扶；強化機關培訓。", articleText: "第 5 條 平等與不歧視\n3. 為促進平等與消除歧視，締約國應採取所有適當步驟，以確保提供合理之對待。\n第 2 條 定義\n“合理之對待”是指根據具體需要...進行必要及適當之修改與調整..." }
              ]
            },
            {
              name: "身心障礙婦女/兒童 (第6-7條)",
              children: [
                { name: "婦女 (42-43)", details: "42. 性平政策綱領未充分解決多重歧視。\n43. 建議採取積極措施賦權，解決暴力庇護及輔具、心理支持需求。", articleText: "第 6 條 身心障礙婦女\n1. 締約國體認身心障礙婦女與女孩受到多重歧視，就此應採取措施，確保其充分與平等地享有所有人權及基本自由。\n2. 締約國應採取所有適當措施，確保婦女獲得充分發展，提高地位及賦權增能..." },
                { name: "兒童 (44-45)", details: "44. 兒童意見常被代言或不受尊重。\n45. 建議確保尊重兒童不斷發展的能力，提供表達意見的額外支持，建立反霸煙通報與支持。", articleText: "第 7 條 身心障礙兒童\n1. 締約國應採取所有必要措施，確保身心障礙兒童在與其他兒童平等基礎上，充分享有所有人權與基本自由。\n3. ...確保身心障礙兒童有權...就所有影響本人之事項自由表達意見，並獲得適合其身心障礙狀況及年齡之協助措施..." }
              ]
            },
            {
              name: "可及性/無障礙 (第9條)",
              children: [
                { name: "關切 (50)", details: "50. 缺乏綜合無障礙策略；交通、政府網站存在障礙；停車位不足；手語/字幕不足；醫療資訊缺乏可及格式。", articleText: "第 9 條 無障礙\n1. 為使身心障礙者能夠獨立生活及充分參與生活各個方面，締約國應採取適當措施，確保身心障礙者在與其他人平等基礎上，無障礙地進出物理環境，使用交通工具，利用資訊及通信..." },
                { name: "建議 (51)", details: "51. 通過國家無障礙行動計畫；增加低底盤公車與改善人行道；確保數位可及性；增加手語字幕；提供可及格式醫療資訊。", articleText: "第 9 條 無障礙\n2(a)擬訂、發布並監測向公眾開放或提供之設施與服務為無障礙使用之最低標準及準則...\n(g)促進身心障礙者有機會使用新資訊與通信技術及系統，包括網際網路；" }
              ]
            },
            {
              name: "生命權 (第10條)",
              children: [
                { name: "關切死刑與醫決 (52-56)", details: "52-55. 震驚仍對心理社會障礙者求處/執行死刑，法規未有效防止。\n56. 關切病人自主權利法缺乏監督，潛在威脅生命權。", articleText: "第 10 條 生命權\n締約國重申人人享有固有之生命權，並應採取所有必要措施，確保身心障礙者在與其他人平等基礎上確實享有生命權。" },
                { name: "建議 (57)", details: "57. a. 立即廢除死刑，修正規則確保不對心智/心理障礙者執行。\nb. 確保病主法提供替代方案、蒐集資訊、建立機制避免外部壓力。", articleText: "第 10 條 生命權\n締約國應採取所有必要措施，確保身心障礙者在與其他人平等基礎上確實享有生命權。\n\n第 12 條 在法律之前獲得平等承認\n4. ...確保與行使權利能力有關之措施，尊重本人之權利、意願及選擇，無利益衝突及不當影響..." }
              ]
            },
            {
              name: "近用司法 (第13條)",
              children: [
                { name: "關切 (64-65)", details: "64. 未充分考慮神經多樣性者需求；缺乏程序調整指引與系統性訓練；遠距聽證恐致雙重標準。\n65. 疫情間限制律師接觸當事人。", articleText: "第 13 條 獲得司法保護\n1. 締約國應確保身心障礙者在與其他人平等基礎上有效獲得司法保護，包括透過提供程序與適齡對待措施，以增進其於所有法律訴訟程序中...有效發揮其作為直接和間接參與之一方..." },
                { name: "建議 (66-67)", details: "66-67. 諮詢身障團體發布近用司法指引；為法官/法院人員提供專家培訓；建立無障礙監督諮詢機構；醫療機構應保障律師視訊連線權利。", articleText: "第 13 條 獲得司法保護\n2. 為了協助確保身心障礙者有效獲得司法保護，締約國應促進對司法領域工作人員，包括警察與監所人員進行適當之培訓。" }
              ]
            },
            {
              name: "人身自由及安全 (第14條)",
              children: [
                { name: "關切 (68-70)", details: "68. 精神衛生法修法偏向強制留置而非社區支持。\n69. 監所身障與心理支持人力不足，缺乏去機構化準備。\n70. 「暫行安置」和「監護處分」導致無限期留置，違反CRPD。", articleText: "第 14 條 人身自由與安全\n1. (a)享有人身自由及安全之權利；\n(b)不被非法或任意剝奪自由...且於任何情況下均不得以身心障礙作為剝奪自由之理由。" },
                { name: "建議 (71-73)", details: "71-73. 中止精神衛生法中違反承諾之討論；制定個別化出院計畫；針對矯正機關青少年提供專業評估與支持；修正暫行安置/監護處分立法。", articleText: "第 14 條 人身自由與安全\n2. 締約國應確保，於任何過程中被剝奪自由之身心障礙者，在與其他人平等基礎上，有權獲得國際人權法規定之保障，並應享有符合本公約宗旨及原則之待遇..." }
              ]
            },
            {
              name: "自立生活及社區融合 (第19條)",
              children: [
                { name: "關切 (84-85)", details: "85. 仍計畫投資集中式照顧機構；財源過度依賴公益彩券；個人助理服務有限；輔具需沉重自付額且納入家戶所得評估。", articleText: "第 19 條 自立生活與融合社區\n本公約締約國體認所有身心障礙者享有於社區中生活之平等權利以及與其他人同等之選擇...包括確保：\n(b)身心障礙者享有近用各種居家、住所及其他社區支持服務，包括必要之個人協助，以支持於社區生活及融合社區，避免功立或隔離於社區之外；" },
                { name: "建議 (86)", details: "86. 制定去機構化策略；擴大個人助理服務；修正輔具分配；修正法規保證獲得社區支持服務；確保轉銜支持；預算改由官方編列。", articleText: "第 19 條 自立生活與融合社區\n(a)身心障礙者有機會在與其他人平等基礎上選擇居所，選擇於何處、與何人一起生活，不被強迫於特定之居住安排中生活；\n(c)為大眾提供之社區服務及設施，亦可由身心障礙者平等使用，並回應其需求。" }
              ]
            },
            {
              name: "教育 (第24條)",
              children: [
                { name: "關切 (95)", details: "95. 對融合教育定義混淆；融合進展緩慢；人員未準備好通用設計；家庭需自付支持費；偏鄉機會有限；常對身障童採取停課或強制離開措施。", articleText: "第 24 條 教育\n1. 締約國確認身心障礙者享有受教育之權利。為了於不受歧視及機會均等之基礎上實現此一權利，締約國應確保於各級教育實行融合教育制度及終身學習...\n2(a)身心障礙者不因身心障礙而被排拒於普通教育系統之外..." },
                { name: "建議 (96)", details: "96. 促進融合教育；責任從特教轉移至普教；提升通用學習設計培訓；移除父母自付支持責任；納入課綱；延長特教助理員服務時間。", articleText: "第 24 條 教育\n2(c)提供合理之對待以滿足個人需求；\n2(e)符合充分融合之目標下，於最有利於學業與社會發展之環境中，提供有效之個別化協助措施。\n4. ...締約國應採取適當措施...並對各級教育之專業人員與工作人員進行培訓。" }
              ]
            },
            {
              name: "工作及就業 (第27條)",
              children: [
                { name: "關切 (101)", details: "101. 勞參率低；缺乏法律禁止拒絕合理調整；雇主因偏見拒絕；大量身障者困於庇護工場的灰色經濟，缺乏轉銜開放市場機制。", articleText: "第 27 條 工作與就業\n1. 締約國承認身心障礙者享有與其他人平等之工作權利；此包括於一個開放、融合與無障礙之勞動市場及工作環境中，身心障礙者有自由選擇與接受謀生工作機會之權利。\n(a)禁止基於身心障礙者就各種就業形式有關之所有事項上之歧視..." },
                { name: "建議 (102)", details: "102. 制定提高勞參率策略；為庇護工場員工制定轉銜計畫，逐步淘汰庇護工場；立法禁止就業歧視；建立有效救濟系統。", articleText: "第 27 條 工作與就業\n1(e)促進身心障礙者於勞動市場上之就業機會與職涯提升，協助身心障礙者尋找、獲得、保持及重返就業；\n(i)確保於工作場所為身心障礙者提供合理之空間安排；" }
              ]
            },
            {
              name: "政治參與及其他 (第29, 31-33條)",
              children: [
                { name: "政治參與 (105-106)", details: "105. 受監護宣告者被禁投票/參選；缺乏郵寄/不在籍投票；機構未提供資訊。\n106. 確保所有身障者投票與參選權；提供可及選舉資訊與投票所；採行郵寄/不在籍投票。", articleText: "第 29 條 參與政治與公共生活\n締約國應保障身心障礙者享有政治權利，及有機會在與其他人平等基礎上享有該等權利，並應承諾：\n(a)確保身心障礙者能夠在與其他人平等基礎上...享有選舉與被選舉之權利及機會..." },
                { name: "統計與執行監督 (109-114)", details: "109-114. 關切：缺乏分組資料，身障比例(5.03%)低於國際；政院推動小組協調不足；國家人權會無明確獨立監督授權。\n建議：收集分組資料；授權國家人權委員會為獨立監督機制；加強跨部會協調策略。", articleText: "第 31 條 統計與資料收集\n1. 締約國承諾收集適當之資訊，包括統計與研究資料，以利形成與推動實踐本公約之政策...\n第 33 條 國家實施與監測\n2. 締約國應...指定或設立一架構，包括一個或多個獨立機制，以促進、保障與監測本公約之實施。" }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "V. 追蹤及傳達 (點次 115-118)",
      details: "115. 要求12個月內公開宣傳平等不歧視(點次41)與自立生活(點次86)的措施。\n116. 要求廣泛向各級政府、專業團體傳達結論性意見。\n117. 鼓勵公民社會參與定期報告。\n118. 以國語、少數族群語言、台灣手語及各種可及性格式廣為傳達。",
      articleText: "第 35 條 締約國提交之報告\n4. ...締約國於編寫給委員會之報告時，務請採用公開、透明程序，並適度考慮本公約第 4 條第 3 項規定。\n第 36 條 報告之審議\n4. 締約國應對國內公眾廣泛提供本國報告，並便利獲得有關該等報告之意見與一般性建議。"
    }
  ]
};

// --- D3 樹狀圖實作 ---
const container = document.getElementById('mindmap');
const width = container.clientWidth;
const height = container.clientHeight;
const margin = { top: 20, right: 120, bottom: 20, left: 120 };

// 建立 SVG
const svg = d3.select("#mindmap").append("svg")
  .attr("width", width)
  .attr("height", height)
  .style("user-select", "none");

// 加入群組以便縮放
const g = svg.append("g")
  .attr("transform", `translate(${margin.left},${height / 2})`);

// 設定 Zoom 行為
const zoom = d3.zoom()
  .scaleExtent([0.3, 3])
  .on("zoom", (event) => {
    g.attr("transform", event.transform);
  });
svg.call(zoom);

// 初始 Zoom 位置調整
const initialTransform = d3.zoomIdentity.translate(margin.left + 50, height / 2).scale(0.85);
svg.call(zoom.transform, initialTransform);

// 設定樹狀圖佈局
const treeLayout = d3.tree().nodeSize([45, 300]); // [節點垂直間距, 節點水平間距]

const root = d3.hierarchy(treeData);
root.x0 = 0;
root.y0 = 0;

// 預設折疊第三層以後的節點，讓畫面乾淨
root.children.forEach(collapseLevel2);

function collapseLevel2(d) {
  if (d.children && d.data.name !== "IV. 主要關切及建議") {
    d._children = d.children;
    d._children.forEach(collapseChildren);
    d.children = null;
  } else if (d.children) {
    // 如果是 IV，只展開 A 和 B，折疊其下的細節
    d.children.forEach(collapseChildren);
  }
}

function collapseChildren(d) {
  if (d.children) {
    d._children = d.children;
    d._children.forEach(collapseChildren);
    d.children = null;
  }
}

let i = 0; // 節點 ID
const duration = 500; // 動畫時間

update(root);

// 處理節點更新
function update(source) {
  const treeData = treeLayout(root);
  const nodes = treeData.descendants();
  const links = treeData.descendants().slice(1);

  // 確保節點不會疊在一起，設定固定的深度距離
  nodes.forEach(d => { d.y = d.depth * 280; });

  // --- 節點處理 ---
  const node = g.selectAll('g.node')
    .data(nodes, d => d.id || (d.id = ++i));

  const nodeEnter = node.enter().append('g')
    .attr('class', d => d.data.details ? 'node leaf-node' : 'node')
    .attr('transform', d => `translate(${source.y0},${source.x0})`)
    .on('click', click);

  // 圓點
  nodeEnter.append('circle')
    .attr('class', 'node')
    .attr('r', 1e-6);

  // 文字
  nodeEnter.append('text')
    .attr('dy', '.35em')
    .attr('x', d => d.children || d._children ? -13 : 13)
    .attr('text-anchor', d => d.children || d._children ? 'end' : 'start')
    .text(d => d.data.name)
    // 處理標題換行
    .call(wrapText);

  const nodeUpdate = nodeEnter.merge(node);

  // 展開的動畫
  nodeUpdate.transition()
    .duration(duration)
    .attr('transform', d => `translate(${d.y},${d.x})`);

  nodeUpdate.select('circle.node')
    .attr('r', 6)
    .style('fill', d => d._children ? '#1e3a8a' : (d.data.details ? '#064e3b' : '#1e293b'));

  const nodeExit = node.exit().transition()
    .duration(duration)
    .attr('transform', d => `translate(${source.y},${source.x})`)
    .remove();

  nodeExit.select('circle').attr('r', 1e-6);
  nodeExit.select('text').style('fill-opacity', 1e-6);

  // --- 連線處理 ---
  const link = g.selectAll('path.link')
    .data(links, d => d.id);

  const linkEnter = link.enter().insert('path', 'g')
    .attr('class', 'link')
    .attr('d', d => {
      const o = { x: source.x0, y: source.y0 };
      return diagonal(o, o);
    });

  const linkUpdate = linkEnter.merge(link);

  linkUpdate.transition()
    .duration(duration)
    .attr('d', d => diagonal(d, d.parent));

  const linkExit = link.exit().transition()
    .duration(duration)
    .attr('d', d => {
      const o = { x: source.x, y: source.y };
      return diagonal(o, o);
    })
    .remove();

  nodes.forEach(d => {
    d.x0 = d.x;
    d.y0 = d.y;
  });

  // 繪製平滑曲線
  function diagonal(s, d) {
    return `M ${s.y} ${s.x}
                    C ${(s.y + d.y) / 2} ${s.x},
                      ${(s.y + d.y) / 2} ${d.x},
                      ${d.y} ${d.x}`;
  }
}

// 節點點擊事件
function click(event, d) {
  if (d.data.details) {
    // 如果是末端點（有 details），顯示 Modal，傳入條文內容
    openModal(d.data.name, d.data.details, d.data.articleText);
  } else if (d.children) {
    // 折疊
    d._children = d.children;
    d.children = null;
    update(d);
  } else if (d._children) {
    // 展開
    d.children = d._children;
    d._children = null;
    update(d);
  }
}

// 處理 SVG 文字換行 (簡易版：基於 \n)
function wrapText(textGroup) {
  textGroup.each(function () {
    const text = d3.select(this);
    const lines = text.text().split('\n');
    if (lines.length > 1) {
      text.text(null);
      lines.forEach((line, index) => {
        text.append('tspan')
          .attr('x', text.attr('x'))
          .attr('dy', index === 0 ? 0 : '1.2em')
          .text(line);
      });
    }
  });
}

// --- Modal 邏輯 ---
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalContent = document.getElementById('modal-content');
const modalArticleSection = document.getElementById('modal-article-section');
const modalArticleContent = document.getElementById('modal-article-content');

const closeBtn1 = document.getElementById('close-modal');
const closeBtn2 = document.getElementById('close-modal-btn');

function openModal(title, content, articleText) {
  // 清理標題中的換行符
  modalTitle.innerText = title.replace(/\n/g, ' ');

  // 處理結論性意見內容
  modalContent.innerText = content;

  // 處理公約條文內容
  if (articleText) {
    modalArticleContent.innerText = articleText;
    modalArticleSection.classList.remove('hidden');
  } else {
    modalArticleSection.classList.add('hidden');
  }

  modal.classList.remove('modal-hidden');
  modal.classList.add('modal-visible');
}

function closeModal() {
  modal.classList.remove('modal-visible');
  modal.classList.add('modal-hidden');
}

closeBtn1.addEventListener('click', closeModal);
closeBtn2.addEventListener('click', closeModal);

// 點擊背景也能關閉
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// 支援視窗大小改變時重繪
window.addEventListener('resize', () => {
  const newWidth = container.clientWidth;
  const newHeight = container.clientHeight;
  svg.attr("width", newWidth).attr("height", newHeight);
});
