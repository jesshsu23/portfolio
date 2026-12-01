// Cymetrics case study, transcribed from the designer's draft (2026-11-23).
// Copy is the designer's own; English lives in cymetrics.en.ts.

import type { CaseData, Img } from './vulcan'

const I = (name: string, alt: string, extra: Partial<Img> = {}): Img => ({
  src: `works/cymetrics/${name}.jpg`,
  alt,
  ...extra,
})

export const cymetrics: CaseData = {
  id: 'cymetrics',
  name: 'Cymetrics',
  lede: '從駭客視角出發，完整部署全方位資安檢測',
  tags: ['SaaS 資訊安全檢測平台'],
  cover: 'works/cymetrics/cover-office.jpg',
  coverAlt: '辦公室裡的筆電顯示 Cymetrics 官網首頁，旁邊為 Microsoft Gold Partner 標誌',
  context: { src: 'works/cymetrics/context.jpg', ratio: '1448 / 815', alt: '在筆電上打字的雙手，旁邊是 Cymetrics BD、合作夥伴與企業 MIS 三種角色相互連結的示意圖' },
  meta: [
    { label: '專案期間', value: '2021 - 2023' },
    { label: '合作對象', value: '產品經理 ×1、工程師 ×6、資安工程師 ×4' },
    { label: '我的角色', value: '產品設計師' },
    { label: '負責範圍', value: '優化官網、平台視覺和體驗、行銷設計' },
  ],
  backgroundLead: '300+ 全球客戶',
  background: [
    'Cymetrics 將傳統資安檢測延伸至 SaaS 雲端平台，協助企業持續掌握網域風險、安排修補，降低檢測的人力與溝通成本。產品透過 Internal、Partner 與 Customer 三個 Portal，串連內部服務、合作夥伴客戶管理與企業資安檢測。',
    '我參與官網與平台改版，透過不同角色的訪談與研究，將使用者需求轉化為介面與流程改善。官網聚焦清楚傳達產品價值；平台則著重任務效率、風險資訊理解與後續處理。',
  ],
  proof: [],
  sections: [
    {
      id: 'challenge',
      heading: '設計挑戰',
      blocks: [
        {
          kind: 'cards',
          note: true,
          cols: 3,
          items: [
            { title: '複雜角色與需求取捨', body: '面對中小企業、合作夥伴與內部團隊的不同需求，釐清角色關係與痛點，並在客製化需求與產品共通性之間，制定改版優先順序。' },
            { title: '資安專業的理解與轉譯', body: '深入理解檢測項目的意義與使用者判讀方式，將專業資訊轉化為清楚的官網溝通與平台介面，協助使用者理解服務、辨識風險。' },
            { title: '跨系統的流程整合', body: '三個 Portal 各有不同任務，功能卻彼此連動。優化時需評估跨系統影響，兼顧角色差異與操作一致性，讓服務流程順暢銜接。' },
          ],
        },
      ],
    },
    {
      id: 'brand',
      divider: true,
      wide: true,
      roomy: true,
      heading: '在有限時程內，調整品牌的視覺溝通',
      intro: [
        '官網改版是我剛加入團隊時最優先、也最緊急的任務，須在一週內完成改版上線，為了在有限時程內掌握產品定位與品牌期待，我透過與 PO 的訪談，釐清溝通方向，並提案以「安心、可信賴」作為視覺調整的核心。',
        '舊版以紅色作為主要視覺識別；新版則改以藍色為主調，希望讓官網傳達的印象更貼近安心、穩定的資安服務，**新版視覺獲得團隊與老闆的高度肯定**，也讓我在剛加入團隊、時程有限的情況下，透過與 PO 的溝通快速對齊品牌期待。',
      ],
      blocks: [
        {
          kind: 'pair',
          imgs: [
            I('site-before-full', '舊版 Cymetrics 官網首頁，可在框內捲動：以紅色為主要視覺，由上而下為主視覺、三項檢測服務、五大特點、媒體關注與獲獎紀錄', { caption: 'Before', scroll: '1440 / 1870' }),
            I('site-after-full', '新版 Cymetrics 官網首頁，可在框內捲動：以藍色為主調，由上而下為主視覺、三項檢測服務、五大特點、媒體關注與得獎紀錄', { caption: 'After', scroll: '1440 / 1870' }),
          ],
        },
        {
          kind: 'splitDemo',
          heading: '降低免費資安評級的申請門檻',
          body: [
            '官網的免費資安評級是潛在客戶接觸 Cymetrics 的重要入口，舊版流程要求使用者先註冊帳號，才能填寫申請表單，增加了取得服務前的操作負擔。',
            '我重新設計資料表單，將評級申請與帳號註冊、登入流程分離，讓使用者能直接填寫資料、提出申請，以更簡潔的流程完成當下需求。',
            '**改版後，申請轉換率增加 30%。**',
          ],
          demo: {
            page: I('free-trial-base', ''),
            popup: I('free-trial-popup', ''),
            // 16:10 like the laptop screen: the page image is cropped to its top 900px.
            ratio: '1440 / 900',
            target: [84.7, 4.44],
            box: [32.71, 19.78, 34.51],
            label: '操作示意：滑鼠點擊官網右上角的「免費資安評級」按鈕後，跳出「索取免費資安評級報告」表單，可直接填寫姓名、公司名稱、電子郵件與需求說明，不需先註冊帳號',
          },
        },
        {
          kind: 'text',
          heading: '以 Lottie 動畫，讓官網內容更生動',
          body: ['為官網製作 Lottie 動畫，透過動態節奏與品牌視覺元素，引導使用者注意重點，讓產品資訊的呈現更生動，並延續整體品牌風格。'],
        },
        {
          kind: 'row',
          imgs: [
            { ...I('lottie-1', '官網動畫：坐著使用筆電的人物與長條圖，標示 15 分鐘內取得資安評估報告', { static: true, bare: true }), src: 'works/cymetrics/lottie-1.gif', still: 'works/cymetrics/lottie-1-still.jpg' },
            { ...I('lottie-2', '官網動畫：站著閱讀報告的人物、紙飛機與雲端盾牌，標示檢測頻率與準確度提升 10 倍', { static: true, bare: true }), src: 'works/cymetrics/lottie-2.gif', still: 'works/cymetrics/lottie-2-still.jpg' },
            { ...I('lottie-3', '官網動畫：手持硬幣的人物、錢幣與上鎖的筆電，標示節省超過 30% 預算', { static: true, bare: true }), src: 'works/cymetrics/lottie-3.gif', still: 'works/cymetrics/lottie-3-still.jpg' },
            { ...I('lottie-4', '官網動畫：抱著地球的人物與打勾的清單，標示合規管理效率提升 10 倍', { static: true, bare: true }), src: 'works/cymetrics/lottie-4.gif', still: 'works/cymetrics/lottie-4-still.jpg' },
          ],
        },
      ],
    },
    {
      id: 'research',
      divider: true,
      wide: true,
      roomy: true,
      heading: '理解不同角色的需求，找出跨平台的體驗斷點',
      intro: ['Cymetrics 的服務橫跨內部團隊、合作夥伴與企業用戶，各角色的任務不同，卻透過客戶管理、檢測與報告彼此連動。'],
      blocks: [
        {
          kind: 'journey',
          labels: ['參與角色', '主要接觸點'],
          stages: [
            { no: '01', tag: '推薦', title: '合作夥伴推薦', roles: ['合作夥伴業務', '企業客戶'], touch: ['客戶拜訪與產品介紹', '檢測報告展示', '合作夥伴網站／推薦資訊'] },
            { no: '02', tag: '評估', title: '企業評估與試用', roles: ['企業評估者', '合作夥伴／業務'], touch: ['官網產品資訊', '免費試用申請表', '業務與合作夥伴溝通'] },
            { no: '03', tag: '使用', title: '首次操作與閱讀報告', roles: ['企業使用者', '服務支援人員'], touch: ['Customer Portal 與檢測報告', '操作說明', 'Email／人員諮詢'] },
          ],
          aside: {
            img: { ...I('roles', 'Cymetrics BD、Partner 與企業 MIS 三種角色以三角形相互連結'), src: 'works/cymetrics/roles-trio.png' },
            items: [
              { title: 'Internal Portal｜內部團隊', body: '管理服務與客戶溝通' },
              { title: 'Partner Portal｜合作夥伴', body: '管理企業客戶、推廣產品' },
              { title: 'Customer Portal｜企業用戶', body: '執行檢測、查看報告與風險' },
            ],
          },
        },
        {
          kind: 'split',
          wideText: true,
          body: ['我透過實際走訪客戶，整理不同角色的工作方式、資訊需求與使用阻礙。研究除了幫助我們理解個別功能，也讓我們從整體服務流程思考：平台如何協助使用者完成任務、理解風險，並建立對產品的信任。'],
          img: I('visit', '客戶訪談現場：三個人圍著桌子討論，桌上攤著手繪的介面草圖與文件', { static: true, bare: true, square: true, max: 520, alignEnd: true }),
        },
        { kind: 'text', lead: true, heading: '將研究觀察轉化為設計原則', body: [] },
        {
          kind: 'cards',
          cols: 3,
          items: [
            { icon: 'route', title: '簡化任務流程', body: '不同角色帶著明確的工作任務進入平台。我們依據各自的需求，優化操作路徑、資訊安排與功能銜接，減少不必要的步驟，讓使用者更順暢地完成工作。' },
            { icon: 'eye', title: '讓風險資訊易讀', body: '考量使用者的資安知識差異，透過清楚的資訊層級與資料視覺化，協助使用者先掌握檢測概況，再深入查看風險細節，作為後續處理的依據。' },
            { icon: 'shield', title: '傳達專業形象', body: '呼應品牌「安心、可信賴」的期待，減少非必要裝飾與過於活潑的視覺元素，統一色彩與介面樣式，讓資訊與操作成為焦點，呈現穩重的專業形象。' },
          ],
        },
        { kind: 'text', lead: true, heading: '核心設計策略', body: [] },
        {
          kind: 'strategy',
          scale: ['重要', '加分'],
          labels: ['行為與痛點', '設計策略'],
          items: [
            { pain: '追蹤修補成效', painBody: '使用者需要開啟多份報告，逐一比較分數與漏洞變化，才能確認修補後的資安狀況是否改善，查找與核對的負擔較高。', title: '自動對比與歷史紀錄', body: '整合歷次分數、漏洞增減與檢測紀錄，讓使用者直接掌握前後差異，更容易追蹤修補成效。' },
            { pain: '判斷風險優先順序', painBody: '資安總分不足以支持修補決策。使用者需要了解評分細項與漏洞嚴重程度，才能判斷哪些問題應優先處理。', title: '評分細項與風險視覺化', body: '透過資訊分層、圖表與風險等級，呈現整體概況及漏洞細節，協助使用者辨識需要優先關注的項目。' },
            { pain: '因應不同產業需求', painBody: '不同產業的檢測需求、預算與法規要求有所差異，使用者關注的資訊與優先順序也不盡相同。', title: '彈性的資訊配置', body: '規劃可自訂的資訊區塊，讓使用者選擇需要的內容並調整排序，以符合不同工作情境。', note: '此功能尚未實作' },
          ],
        },
      ],
    },
    {
      id: 'p1',
      wide: true,
      tag: '設計項目 1',
      divider: true,
      roomy: true,
      heading: '優化 Dashboard 資訊架構',
      intro: ['研究發現，使用者需要比對多份報告才能追蹤修補成效，也希望快速辨識應優先處理的漏洞。因此，我依循「簡化任務流程、讓風險資訊易讀、傳達專業形象」三項設計原則，重新安排 Dashboard 的資訊層級與操作入口。'],
      blocks: [
        {
          kind: 'split',
          heading: 'Before：資訊分散，重點與變化不易掌握',
          body: ['舊版以多張卡片呈現評級、檢測狀態與風險資訊，雖已有趨勢圖，但可直接比較的歷史數據有限。高風險數量的視覺優先度不足，而不常使用的檢測位置資訊占據較大版面，壓縮了核心資訊的呈現空間。'],
          img: I('dash-old', '舊版 EAS Dashboard：我的分數、前三類別、目前 Scan 位置、風險數量矩陣與趨勢圖分散在多張卡片', { laptop: true }),
        },
        { kind: 'text', lead: true, heading: 'After：風險重點前置，歷史變化一目了然', body: [] },
        {
          kind: 'annotated',
          blue: true,
          stacked: true,
          // Marker positions follow the draft, mapped onto this screenshot.
          marks: {
            size: [1440, 1049],
            items: [
              { n: 1, at: [918, 318], to: [841, 318] },
              { n: 1, at: [1488, 247], to: [1415, 247] },
              { n: 2, at: [591, 334], to: [490, 334] },
              { n: 3, at: [106, 958], to: [0, 958] },
              { n: 4, at: [1130, 37], to: [1236, 37] },
              { n: 5, at: [295, 465], to: [193, 465] },
            ],
          },
          items: [
            { title: '增加歷史和同產業比較，減少跨報告核對', body: '回應使用者追蹤修補成效的需求，補充分數、風險數量與歷史趨勢的比較資訊，讓前後變化更容易掌握。' },
            { title: '高風險資訊前置，協助決定下一步', body: '優先呈現高風險數量與重點問題，讓使用者進入 Dashboard 後，能先辨識需要關注的風險，再深入查看細節與安排修補。' },
            { title: '調整視覺傳達專業感', body: '將偏可愛的視覺表現調整為更簡潔、穩重的樣式，減少裝飾感，統一卡片、色彩與文字層級，呼應資安產品的專業形象。' },
            { title: '聚焦核心資訊', body: '考量使用者不需頻繁切換檢測位置，將原本占據大區塊的呈現方式整合至頂部切換入口，保留操作可及性，並釋出空間呈現風險與比較數據。' },
            { title: '依任務重要性重整導覽', body: '重新檢視選單項目的重要程度與分類，調整排列及層級，讓常用功能更容易找到，同時降低導覽的視覺雜訊。' },
          ],
          img: I('dash-clean', '新版 Dashboard，標示五項調整：歷史與同產業比較、高風險數量前置、簡潔穩重的視覺、側邊欄的網域切換入口，以及重新整理的側邊導覽', { static: true, bare: true }),
        },
        { kind: 'text', lead: true, heading: 'Customer Portal 頁面總覽', body: [] },
        {
          kind: 'prototype',
          text: {
            label: 'Cymetrics Customer Portal 可操作原型',
            lockTitle: '此頁面已上鎖',
            placeholder: '輸入密碼',
            submit: '解鎖',
            wrong: '密碼不正確，請再試一次。',
            back: '返回 Dashboard',
          },
        },
      ],
    },
    {
      id: 'p2',
      wide: true,
      tag: '設計項目 2',
      divider: true,
      roomy: true,
      heading: '以任務效率為核心的 Partner Portal',
      intro: ['Partner Portal 協助合作夥伴管理企業客戶與資安檢測服務。使用者通常帶著明確的工作目標進入平台，因此，我以易用性與任務效率為設計重點，依工作流程安排資訊與操作入口，減少不必要的查找與步驟，讓合作夥伴更直接地完成客戶管理與服務作業。'],
      blocks: [
        {
          kind: 'partnerDemo',
          text: {
            label: 'Partner Portal 操作流程示範：建立客戶、新增網域、勾選網域並啟動掃描，最後下載報告',
            stages: ['建立客戶', '設定網域', '準備檢測', '啟動掃描', '取得報告'],
            play: '播放示範',
            pause: '暫停示範',
          },
        },
        {
          kind: 'text',
          full: true,
          heading: '易用性測試：為新客戶進行網域掃描，並下載報告',
          body: [
            '我以「為新客戶進行網域掃描並下載報告」作為核心測試情境，在 Wireframe 階段邀請 3 位受測者操作，檢視從建立客戶資料、設定檢測到取得報告的流程是否清楚。',
            '測試中，我逐步記錄操作觀察、痛點與改善機會，作為後續設計調整的依據。',
          ],
        },
        {
          kind: 'cards',
          cols: 3,
          items: [
            { icon: 'users', title: '3 位具相關背景的內部同事', body: '參與對象：依合作夥伴情境進行角色模擬' },
            { icon: 'search', title: '逐步操作觀察', body: '評估方式：逐步記錄觀察、痛點與改善機會' },
            { icon: 'route', title: 'Wireframe 階段測試', body: '測試素材：在視覺定稿前，先驗證流程與資訊架構' },
          ],
        },
        { kind: 'steps', title: '測試流程：將原始九個操作步驟，整合為五個任務階段', items: ['建立客戶', '設定網域', '準備檢測', '啟動掃描', '取得報告'] },
        {
          kind: 'text',
          full: true,
          heading: '從測試發現到設計調整',
          body: ['測試紀錄的痛點集中在建立客戶資料、新增網域與開始掃描三個環節。我依此完成三項設計調整，再發展為上方的 Prototype 版本。'],
        },
        {
          kind: 'cards',
          cols: 3,
          items: [
            { title: '重大操作前加入確認', body: '對應「開始掃描」：啟動掃描會扣除點數，刪除資料則無法復原。送出前以彈窗說明影響範圍，讓使用者確認後再執行。' },
            { title: '重排客戶清單的資訊順序', body: '對應「建立與填寫客戶資料」：依使用時的重要性重新安排欄位順序，讓合作夥伴更快找到並確認客戶資料。' },
            { title: '調整選單項目', body: '對應「新增與填寫網域」：選單依任務流程排列為 Client List、Domains、Scan、Reports，建立客戶後可順著往下完成網域設定與掃描。' },
          ],
        },
        {
          kind: 'split',
          body: ['測試過程以看板逐步整理每位受測者在各操作步驟的觀察、痛點與改善機會，作為上述調整的依據。'],
          img: I('board', '易用性測試看板：依操作步驟整理各受測者的觀察、痛點與改善機會便利貼', { src: 'works/cymetrics/board.svg', static: true, bare: true, square: true, max: 520, alignEnd: true }),
        },
      ],
    },
    {
      id: 'p3',
      tag: '設計項目 3',
      divider: true,
      aside: true,
      heading: '優化報告編排，讓資安資訊更容易理解',
      intro: ['除了平台介面，我也參與 PDF 資安報告的資訊編排，透過清楚的章節結構、文字層級與視覺呈現，協助讀者掌握檢測重點、查找風險細節，並延續產品一致的專業形象。'],
      blocks: [
        {
          kind: 'report',
          text: { prev: '上一頁', next: '下一頁' },
          pages: [
            { label: '封面', title: '延續品牌識別的報告封面', body: ['以品牌色與幾何圖形建立報告的第一印象，並清楚標示客戶名稱、報告類型與檢測日期，讓讀者一眼辨識文件。'], img: I('report-cover', 'EAS 報告封面：深藍底搭配 Cymetrics 標誌與幾何圖形，標示客戶名稱、日期與 Exposure Assessment Report') },
            { label: '01', title: '以評級總覽建立整體印象', body: ['先呈現整體資安評級，再依類別列出各自的評級與檢測項目，讓讀者從全貌進入細節。'], img: I('report-1', 'EAS 報告的 Executive Summary 頁：整體資安評級 B-，以及 External Service、Web、Email、Credential、Cloud Security 各類別的評級') },
            { label: '02', title: '掌握概況與風險變化', body: ['整合資安評級、風險數量與前次檢測比較，讓讀者快速掌握目前狀況，並辨識新增或減少的問題。'], img: I('report-2', '報告的 Issues Summary 頁：高、中、低風險數量，以及與前次檢測比較的漏洞變化表') },
            { label: '03', title: '連結修補項目與預期改善', body: ['將修補建議與預期評分變化並列，搭配風險及處理複雜度，協助讀者評估後續處理方向。'], img: I('report-3', '報告的 Improvement Suggestion 頁：修補後評級由 C+ 提升至 B-、各合規框架的符合度，以及附風險與複雜度的修補項目') },
            { label: '04', title: '以一致結構呈現問題細節', body: ['透過標題、狀態標籤與內容分區，區分漏洞描述、修補建議與受影響目標，讓讀者依循固定結構查找資訊。'], img: I('report-4', '報告的 Issue Details 頁：以固定結構列出漏洞描述、修補建議、受影響目標與對應的合規項目') },
          ],
        },
        {
          kind: 'article',
          heading: '設計反思與知識分享',
          intro: [
            '在 Cymetrics，使用產品的人、決定採購的人與協助導入的合作夥伴，往往不是同一群人。這讓我學會先釐清每個角色帶著什麼任務進入平台，再決定資訊的優先順序與操作入口，而不是以單一使用者的直覺來設計。',
            '我也將這段期間的觀察整理成文章，發表於 OneDegree Tech Blog，分享 B2B 與 B2C 產品在設計上的差異。',
          ],
          href: 'https://medium.com/onedegree-tech-blog/%E6%88%91%E5%80%91%E4%B8%8D%E4%B8%80%E6%A8%A3-b2b-%E8%88%87-b2c-%E4%B9%8B%E9%96%93%E7%9A%84%E7%94%A2%E5%93%81%E8%A8%AD%E8%A8%88%E5%B7%AE%E7%95%B0-e24a440ff528',
          source: 'OneDegree Tech Blog',
          title: '我們不一樣！B2B 與 B2C 之間的產品設計差異',
          body: '設計師在設計 B2B 及 B2C 的產品上面，會面臨到哪些不同之處呢？',
          cta: '在 Medium 閱讀全文',
          img: I('article-cover', '', { src: 'works/cymetrics/article-cover.svg' }),
        },
      ],
    },
    {
      id: 'marketing',
      divider: true,
      wide: true,
      roomy: true,
      heading: '延伸品牌視覺，支援產品行銷',
      intro: ['除了官網與平台設計，我也參與 Cymetrics 的行銷素材製作，依不同宣傳情境整理產品資訊，透過清楚的視覺層級傳達服務特色，並延續品牌專業、可信賴的形象，讓產品在不同接觸點維持一致的溝通。'],
      blocks: [
        {
          kind: 'text',
          full: true,
          minor: true,
          heading: '資訊設計｜讓重點更容易理解',
          body: ['透過內容梳理、資訊分層與視覺編排，將資安議題轉化為易於閱讀的圖文，協助讀者掌握重點，並維持一致的品牌識別。'],
        },
        {
          kind: 'showcase',
          imgs: [
            I('mk-vas', '社群圖文：三種資安檢測，曝險評估 EAS、弱點偵測 VAS 與滲透測試 PTS'),
            I('mk-bec-1', '社群圖文：BEC 手法一，駭客假冒海外供應商要求企業付款'),
            I('mk-bec-3', '社群圖文：BEC 手法三，與客戶聯繫的企業窗口 Email 帳號被駭'),
            I('mk-catch', '社群圖文：搶先駭客一步，7 天內更新漏洞情資'),
            I('mk-bec-2', '社群圖文：BEC 手法二，駭入企業高階主管的 Email 帳號'),
            I('mk-bec', '社群圖文：BEC 詐騙（變臉詐騙）常見手法'),
            I('mk-raas', '社群圖文：勒索軟體即服務 RaaS，三分之二的企業曾遭勒索軟體鎖定'),
          ],
        },
        { kind: 'text', full: true, minor: true, heading: '行銷視覺｜回應不同溝通需求', body: ['透過內容梳理、資訊分層與視覺編排，將資安議題轉化為易於閱讀的圖文，協助讀者掌握重點，並維持一致的品牌識別。'] },
        {
          kind: 'strip',
          imgs: [
            I('hol-newyear', '2022 虎年新年賀圖：Happy Chinese New Year 虎虎生風迎新春'),
            I('hol-hiring', '徵才圖：誠徵 Mid～Senior UX/UI Designer'),
            I('hol-xmas', '聖誕節賀圖：Merry Christmas 聖誕快樂'),
            I('hol-midautumn', '中秋節賀圖：Happy Mid-Autumn Festival 中秋節快樂'),
          ],
        },
      ],
    },
  ],
}
