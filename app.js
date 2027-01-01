const peakRows = `
玉山|3952.4|玉山山脈|南投縣、嘉義縣、高雄市
雪山|3884.6|雪山山脈|苗栗縣、臺中市
玉山東峰|3872.7|玉山山脈|南投縣、高雄市
玉山南峰|3856.7|玉山山脈|高雄市
玉山北峰|3854.9|玉山山脈|南投縣
秀姑巒山|3826.1|中央山脈|南投縣、花蓮縣
馬博拉斯山|3774.6|中央山脈|南投縣、花蓮縣
南湖大山|3740.9|中央山脈|臺中市
東小南山|3707.9|玉山山脈|高雄市
雪山北峰|3703.0|雪山山脈|苗栗縣、臺中市
中央尖山|3697.7|中央山脈|臺中市、花蓮縣
關山|3667.4|中央山脈|高雄市、臺東縣
大水窟山|3642.6|中央山脈|南投縣、花蓮縣
南湖大山東峰|3639.4|中央山脈|臺中市、宜蘭縣、花蓮縣
東郡大山|3617.2|中央山脈|南投縣
奇萊北峰|3605.6|中央山脈|花蓮縣
向陽山|3601.1|中央山脈|高雄市、臺東縣
大劍山|3593.3|雪山山脈|臺中市
雲峰|3561.8|中央山脈|高雄市
馬利加南山|3560.9|中央山脈|南投縣、花蓮縣
奇萊主山|3560.4|中央山脈|南投縣、花蓮縣
南湖北山|3534.2|中央山脈|臺中市、宜蘭縣
大雪山|3529.6|雪山山脈|苗栗縣、臺中市
品田山|3527.9|雪山山脈|新竹縣、臺中市
玉山西峰|3519.1|玉山山脈|南投縣、嘉義縣
頭鷹山|3509.1|雪山山脈|苗栗縣、臺中市
南湖大山南峰|3504.9|中央山脈|臺中市、花蓮縣
三叉山|3494.6|中央山脈|高雄市、花蓮縣、臺東縣
大霸尖山|3489.8|雪山山脈|新竹縣、苗栗縣
東巒大山|3480.8|中央山脈|南投縣
無明山|3449.2|中央山脈|臺中市、花蓮縣
巴巴山|3448.2|中央山脈|臺中市、花蓮縣
馬西山|3442.6|中央山脈|花蓮縣
北合歡山|3421.8|中央山脈|南投縣、花蓮縣
合歡山東峰|3419.3|中央山脈|南投縣、花蓮縣
小霸尖山|3418.9|雪山山脈|苗栗縣
合歡山|3416.6|中央山脈|南投縣
南玉山|3380.8|玉山山脈|高雄市
畢祿山|3369.9|中央山脈|南投縣、花蓮縣
卓社大山|3368.0|中央山脈|南投縣
南雙頭山|3358.7|中央山脈|高雄市、花蓮縣
奇萊南峰|3357.3|中央山脈|南投縣
能高山南峰|3348.5|中央山脈|南投縣、花蓮縣
白姑大山|3341.3|雪山山脈|臺中市、南投縣
新康山|3339.9|中央山脈|花蓮縣
八通關山|3335|中央山脈|南投縣
丹大山|3329.0|中央山脈|南投縣、花蓮縣
桃山|3323.5|雪山山脈|新竹縣、臺中市
佳陽山|3313.7|雪山山脈|臺中市
火石山|3308.9|雪山山脈|苗栗縣、臺中市
池有山|3300.2|雪山山脈|新竹縣、臺中市
伊澤山|3296.3|雪山山脈|新竹縣、苗栗縣
卑南主山|3293.7|中央山脈|高雄市、臺東縣
志佳陽大山|3290.8|雪山山脈|臺中市
太魯閣大山|3282.3|中央山脈|花蓮縣
干卓萬山|3281.8|中央山脈|南投縣
轆轆山|3279|中央山脈|高雄市
內嶺爾山|3277.7|中央山脈|花蓮縣
郡大山|3277.6|玉山山脈|南投縣
喀西帕南山|3276.6|中央山脈|花蓮縣
鈴鳴山|3271.2|中央山脈|臺中市、花蓮縣
能高山|3260.8|中央山脈|南投縣、花蓮縣
萬東山西峰|3257.3|中央山脈|南投縣
劍山|3256.5|雪山山脈|臺中市
義西請馬至山|3252.0|中央山脈|南投縣、花蓮縣
小關山|3248.1|中央山脈|高雄市、臺東縣
屏風山|3247.5|中央山脈|花蓮縣
無雙山|3242.8|中央山脈|南投縣
牧山|3239.3|中央山脈|南投縣
石門山|3235.9|中央山脈|南投縣、花蓮縣
玉山前峰|3233.0|玉山山脈|南投縣、嘉義縣
塔關山|3218.5|中央山脈|高雄市、臺東縣
馬比杉山|3211.0|中央山脈|宜蘭縣、花蓮縣
達芬尖山|3206.4|中央山脈|南投縣、高雄市、花蓮縣
雪山東峰|3199.0|雪山山脈|臺中市
南華山|3181.6|中央山脈|南投縣、花蓮縣
關山嶺山|3173.7|中央山脈|高雄市、臺東縣
海諾南山|3173.2|中央山脈|高雄市、臺東縣
中雪山|3172.4|雪山山脈|苗栗縣
閂山|3167.5|中央山脈|臺中市
甘薯峰|3157.1|中央山脈|臺中市、花蓮縣
西合歡山|3144.1|中央山脈|南投縣
審馬陣山|3139.3|中央山脈|臺中市、宜蘭縣
喀拉業山|3132.5|雪山山脈|新竹縣、宜蘭縣
庫哈諾辛山|3114.0|中央山脈|高雄市
加利山|3111.9|雪山山脈|苗栗縣
白石山|3106.5|中央山脈|南投縣、花蓮縣
磐石山|3104.9|中央山脈|花蓮縣
帕托魯山|3102.1|中央山脈|花蓮縣
北大武山|3089.1|中央山脈|屏東縣、臺東縣
西巒大山|3084.9|玉山山脈|南投縣
立霧主山|3070.6|中央山脈|花蓮縣
塔芬山|3068.8|中央山脈|高雄市、花蓮縣
光頭山|3066.8|中央山脈|南投縣、花蓮縣
安東軍山|3066.5|中央山脈|南投縣、花蓮縣
羊頭山|3032.8|中央山脈|花蓮縣
駒盆山|3027|中央山脈|南投縣
布拉克桑山|3020.9|中央山脈|花蓮縣、臺東縣
六順山|3009.1|中央山脈|南投縣、花蓮縣
鹿山|2981.4|玉山山脈|高雄市
`.trim().split("\n").map(row => row.split("|"));
const getPeakRegion = counties => {
  if (counties.includes("屏東縣") || counties.includes("高雄市") || counties.includes("臺東縣")) return "南部";
  if (counties.includes("苗栗縣") || counties.includes("新竹縣") || counties.includes("宜蘭縣")) return "北部";
  if (counties === "花蓮縣" || (counties.includes("花蓮縣") && !counties.includes("南投縣") && !counties.includes("臺中市"))) return "東部";
  return "中部";
};
let peaks = peakRows.map(([name, height, range, county], i) => ({
  id: `peak-${String(i + 1).padStart(3, "0")}`,
  rank: i + 1,
  name,
  elevation: Number(height),
  region: getPeakRegion(county),
  range,
  county,
  administrativeArea: null,
  coordinates: null,
  introduction: null,
  appearance: null,
  photo: null,
  sceneUrl: `assets/peaks/${encodeURIComponent(name)}.svg`,
  route: i === 0 ? "玉山主峰線" : i === 1 ? "雪山主峰線" : "路線資料待補",
  trailhead: null,
  totalKm: null,
  duration: null,
  difficulty: null,
  ascentM: null,
  descentM: null,
  routeNodes: [],
  lodging: [],
  application: i === 0 ? "玉山國家公園入園申請；其他規定依行程確認" : i === 1 ? "雪霸國家公園入園申請；其他規定依行程確認" : "請至主管機關確認",
  officialUrl: "https://hike.taiwan.gov.tw/web_map2.aspx",
  source: "https://zh.wikipedia.org/wiki/臺灣百岳",
  lastChecked: null,
  verification: "名錄索引資料；海拔與行政區待官方來源逐筆覆核"
}));

let forests = [
  ["滿月圓國家森林遊樂區","新北市","瀑布、溪谷與低海拔闊葉林","0200001"],
  ["內洞國家森林遊樂區","新北市","瀑布與森林步道","0200002"],
  ["太平山國家森林遊樂區","宜蘭縣","檜木林、蹦蹦車與山毛櫸步道","0100001"],
  ["拉拉山國家森林遊樂區","桃園市","森林與巨木群；遊憩資訊請查官方場域公告","0200005"],
  ["東眼山國家森林遊樂區","桃園市","森林步道與自然教育","0200003"],
  ["觀霧國家森林遊樂區","新竹縣、苗栗縣","雲霧森林與檜木巨木群","0200004"],
  ["武陵國家森林遊樂區","臺中市","高山景觀與森林遊憩場域","0300001"],
  ["八仙山國家森林遊樂區","臺中市","溪谷、森林浴與林業歷史","0300002"],
  ["大雪山國家森林遊樂區","臺中市","高山森林與觀鳥環境","0300003"],
  ["合歡山國家森林遊樂區","南投縣、花蓮縣","高山草原與山岳景觀","0300004"],
  ["奧萬大國家森林遊樂區","南投縣","楓林、吊橋與溪谷生態","0400001"],
  ["阿里山國家森林遊樂區","嘉義縣","高山森林、雲海與林業鐵道","0500001"],
  ["藤枝國家森林遊樂區","高雄市","中海拔森林與山區景觀","0600001"],
  ["雙流國家森林遊樂區","屏東縣","瀑布步道與森林生態","0600003"],
  ["墾丁國家森林遊樂區","屏東縣","珊瑚礁石灰岩與熱帶植物","0600002"],
  ["池南國家森林遊樂區","花蓮縣","林業文化與湖畔森林","0800002"],
  ["富源國家森林遊樂區","花蓮縣","溪谷、蝴蝶與森林步道","0800001"],
  ["知本國家森林遊樂區","臺東縣","森林浴與自然步道","0700001"],
  ["向陽國家森林遊樂區","臺東縣","南橫高山景觀與森林步道","0700002"]
].map((x, i) => ({ id:`forest-${i+1}`, name:x[0], county:x[1], feature:x[2], status:"園區設施、開放與票價請查官方公告", official:`https://recreation.forest.gov.tw/Forest/RA?typ_id=${x[3]}`, elevationRangeM:null, area:null, openingHours:null, admission:null, species:null, animals:null, trails:[], lastChecked:null }));
Object.assign(forests[11], {
  referenceElevationM: 2216,
  species: "蓧蕨、相馬氏石杉、阿里山十大功勞、臺灣一葉蘭",
  animals: "臺灣獼猴、帝雉、藪鳥、阿里山鴝、阿里山山椒魚",
  transport: "可由嘉義火車站搭乘阿里山林業鐵路，或自行開車沿台18線前往；班次及道路狀況請出發前查官方公告",
  lastChecked: "2026-12-21"
});
let conservation = [
  {id:"yushan-ecological", name:"玉山國家公園生態保護區", type:"國家公園生態保護區", area:"南投、嘉義、高雄、花蓮", focus:"高山森林、草原及山岳棲地", permit:"部分路線與活動須依玉山國家公園規定申請；依路線與日期確認。", official:"https://hike.taiwan.gov.tw/"},
  {id:"shei-pa-ecological", name:"雪霸國家公園生態保護區", type:"國家公園生態保護區", area:"苗栗、新竹、臺中", focus:"雪山山脈高山生態與溪流集水區", permit:"進入與開放狀態依雪霸國家公園公告及申請規定確認。", official:"https://hike.taiwan.gov.tw/"},
  {id:"taroko-ecological", name:"太魯閣國家公園生態保護區", type:"國家公園生態保護區", area:"花蓮、南投、臺中", focus:"高山、峽谷及中央山脈生態", permit:"進入規定與路線開放狀態可能調整，出發前查主管機關公告。", official:"https://hike.taiwan.gov.tw/"},
  {id:"nature-reserves", name:"自然保留區索引", type:"自然保留區", area:"全臺各主管機關轄區", focus:"依個別保留區公告之珍稀生態、地景與文化資產", permit:"自然保留區不代表可自由進入；請依林業及自然保育署及各主管機關規定申請。", official:"https://pa.forest.gov.tw/#announcement"},
  {id:"nature-protection", name:"自然保護區索引", type:"自然保護區", area:"全臺各主管機關轄區", focus:"依個別保護區公告之森林、地景與生態系", permit:"名稱相近的保護類型適用法規可能不同；請依區域及活動確認主管機關與進入許可。", official:"https://hike.taiwan.gov.tw/"},
  {id:"wildlife-refuges", name:"野生動物保護區索引", type:"野生動物保護區", area:"全臺各主管機關轄區", focus:"依各區公告保護之野生動物及重要棲地", permit:"保護區可能限制進入、採集或干擾行為；依個別公告及主管機關規定辦理。", official:"https://hike.taiwan.gov.tw/"}
];
let trailData = [
  {id:"yushan", title:"玉山主峰線", peak:"玉山", authority:"玉山國家公園", nodes:[
    {name:"塔塔加鞍部", elevationM:null, cumulativeKm:0, segmentKm:null, note:"登山口；路況與交通依官方公告確認。", facility:"登山口；設施依現場公告確認", emoji:"🚩"},
    {name:"孟祿亭", elevationM:null, cumulativeKm:null, segmentKm:null, note:"沿途休息點；高程與里程待官方路線圖資核對。", facility:"休息點資訊待官方核對", emoji:"🌲"},
    {name:"排雲山莊", elevationM:null, cumulativeKm:null, segmentKm:null, note:"住宿與床位申請依玉山國家公園公告辦理。", facility:"山屋；住宿規定依官方公告", emoji:"🏠"},
    {name:"玉山主峰", elevationM:3952.4, cumulativeKm:null, segmentKm:null, note:"百岳名錄列示海拔 3,952.4 公尺；路線里程待官方圖資核對。", facility:"山頂", emoji:"⛰️"}
  ], totalKm:null, duration:null, difficulty:null, source:"https://hike.taiwan.gov.tw/web_map2.aspx", sourceChecked:"2026-12-15"},
  {id:"snow", title:"雪山主峰線", peak:"雪山", authority:"雪霸國家公園", nodes:[
    {name:"武陵登山口", elevationM:null, cumulativeKm:0, segmentKm:null, note:"行前確認步道及園區公告。", facility:"登山口", emoji:"🚩"},
    {name:"七卡山莊", elevationM:null, cumulativeKm:null, segmentKm:null, note:"山屋申請與使用規則請查官方資訊。", facility:"山屋；申請方式依官方公告", emoji:"🏠"},
    {name:"雪山東峰", elevationM:3199, cumulativeKm:null, segmentKm:null, note:"百岳名錄列示海拔 3,199 公尺；節點里程待官方圖資核對。", facility:"山頂", emoji:"🌤️"},
    {name:"雪山主峰", elevationM:3884.6, cumulativeKm:null, segmentKm:null, note:"百岳名錄列示海拔 3,884.6 公尺；路線里程待官方圖資核對。", facility:"山頂", emoji:"⛰️"}
  ], totalKm:null, duration:null, difficulty:null, source:"https://hike.taiwan.gov.tw/web_map2.aspx", sourceChecked:"2026-12-15"},
  {id:"hehuan-main", title:"合歡山主峰步道", peak:"合歡山", authority:"太魯閣國家公園", nodes:[
    {name:"合歡山主峰登山口", elevationM:null, cumulativeKm:0, segmentKm:null, note:"出發前查詢道路、步道與天候公告。", facility:"登山口", emoji:"🚩"},
    {name:"合歡山主峰", elevationM:3416.6, cumulativeKm:null, segmentKm:null, note:"海拔取自百岳名錄，尚待官方測繪資料覆核；路線里程待官方圖資核對。", facility:"山頂", emoji:"🌿"}
  ], totalKm:null, duration:null, difficulty:null, source:"https://hike.taiwan.gov.tw/web_map2.aspx", sourceChecked:"2026-12-15"},
  {id:"shimen", title:"石門山步道", peak:"石門山", authority:"太魯閣國家公園", nodes:[
    {name:"石門山登山口", elevationM:null, cumulativeKm:0, segmentKm:null, note:"登山口海拔與路線資訊待官方圖資核對。", facility:"登山口", emoji:"🚩"},
    {name:"石門山", elevationM:3235.9, cumulativeKm:null, segmentKm:null, note:"海拔取自百岳名錄，尚待官方測繪資料覆核；路線里程待官方圖資核對。", facility:"山頂", emoji:"⛰️"}
  ], totalKm:null, duration:null, difficulty:null, source:"https://hike.taiwan.gov.tw/web_map2.aspx", sourceChecked:"2026-12-15"},
  {id:"jiaming", title:"嘉明湖國家步道", peak:"三叉山", authority:"林業及自然保育署臺東分署", nodes:[
    {name:"向陽登山口", elevationM:null, cumulativeKm:0, segmentKm:null, note:"確認入園、山屋或營地申請與道路狀況。", facility:"登山口", emoji:"🚩"},
    {name:"向陽山屋", elevationM:null, cumulativeKm:null, segmentKm:null, note:"住宿申請與抽籤資訊依官方公告。", facility:"山屋；申請方式依官方公告", emoji:"🏠"},
    {name:"向陽大崩壁", elevationM:null, cumulativeKm:null, segmentKm:null, note:"留意落石、強風與能見度；地形資訊依管理機關公告。", facility:"休息點資料待官方核對", emoji:"🪨"},
    {name:"嘉明湖", elevationM:null, cumulativeKm:null, segmentKm:null, note:"勿偏離步道，遵守自然環境保護規範。", facility:"高山湖泊；設施資料待補", emoji:"💧", photoSourceId:"jiaming-lake"}
  ], totalKm:null, duration:null, difficulty:null, source:"https://hike.taiwan.gov.tw/web_map2.aspx", sourceChecked:"2026-12-15"}
];
let imageSources = [
  {id:"yushan-main-peak",subjectType:"mountain",subjectId:"peak-001",title:"玉山主峰",caption:"玉山主峰景觀",creator:"wongwt",creatorUrl:"https://www.flickr.com/photos/wongwt/",sourcePage:"https://www.flickr.com/photos/wongwt/26778649211/",localPath:"assets/images/photos/yushan-overview.jpg",originalUrl:"https://live.staticflickr.com/7201/26778649211_25587390aa_b.jpg",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/",verifiedOn:"2026-12-21",changes:"原圖使用，未裁切或修改。"},
  {id:"xueshan-main-peak",subjectType:"mountain",subjectId:"peak-002",title:"Xueshan Mountain, Taiwan",caption:"雪山山景",creator:"Jirka Matousek",creatorUrl:"https://www.flickr.com/photos/jirka_matousek/",sourcePage:"https://www.flickr.com/photos/jirka_matousek/33231011551/",localPath:"assets/images/photos/xueshan-overview.jpg",originalUrl:"https://live.staticflickr.com/3931/33231011551_9ce2aec60f_b.jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",verifiedOn:"2026-12-21",changes:"原圖使用，未裁切或修改。"},
  {id:"jiaming-lake",subjectType:"trailNode",subjectId:"jiaming:嘉明湖",title:"嘉明湖的清晨",caption:"嘉明湖清晨景觀",creator:"大欣 Dryden",creatorUrl:"https://www.flickr.com/photos/dryden_5/",sourcePage:"https://www.flickr.com/photos/dryden_5/2515217187/",localPath:"assets/images/photos/jiaming-lake-dawn.jpg",originalUrl:"https://live.staticflickr.com/2090/2515217187_67dcb4f264_b.jpg",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/",verifiedOn:"2026-12-21",changes:"原圖使用，未裁切或修改。"},
  {id:"alishan-sunrise",subjectType:"landscape",subjectId:"alishan-region",title:"日出@阿里山 (Sunrise @ Alishan, Taiwan)",caption:"阿里山地區日出景觀（園區內拍攝點待核實）",creator:"YU-LI LIN",creatorUrl:"https://www.flickr.com/photos/digi0712/",sourcePage:"https://www.flickr.com/photos/digi0712/5549895871/",localPath:"assets/images/photos/alishan-sunrise.jpg",originalUrl:"https://live.staticflickr.com/5144/5549895871_ca9606aa9e_b.jpg",license:"CC BY-SA 2.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0/",verifiedOn:"2026-12-28",changes:"作品標題指向阿里山地區；園區內拍攝點未核實，因此不作為阿里山園區照片。原圖未裁切或修改。"},
  {id:"xitou-blechnopsis-orientalis",subjectType:"ecology",subjectId:"flora:blechnopsis-orientalis-xitou",title:"擬烏毛蕨 - 溪頭自然教育園區",caption:"擬烏毛蕨（溪頭自然教育園區）",creator:"Ping an Chang",creatorUrl:"https://commons.wikimedia.org/wiki/User:Ping_an_Chang",sourcePage:"https://commons.wikimedia.org/wiki/File:%E6%93%AC%E7%83%8F%E6%AF%9B%E8%95%A8_-_%E6%BA%AA%E9%A0%AD%E8%87%AA%E7%84%B6%E6%95%99%E8%82%B2%E5%9C%92%E5%8D%80_Blechnopsis_orientalis_-_Xitou_Nature_Education_Area,_Taiwan_20220628191131_02.jpg",localPath:"assets/images/photos/blechnopsis-orientalis-xitou.jpg",originalUrl:"https://upload.wikimedia.org/wikipedia/commons/e/e6/%E6%93%AC%E7%83%8F%E6%AF%9B%E8%95%A8_-_%E6%BA%AA%E9%A0%AD%E8%87%AA%E7%84%B6%E6%95%99%E8%82%B2%E5%9C%92%E5%8D%80_Blechnopsis_orientalis_-_Xitou_Nature_Education_Area%2C_Taiwan_20220628191131_02.jpg",license:"CC BY-SA 4.0",licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/",verifiedOn:"2026-12-28",changes:"原圖使用，未裁切或修改。"}
].map(item=>({
  ...item,
  imageName:item.title,
  relatedPlace:item.id==="yushan-main-peak"?"玉山":item.id==="xueshan-main-peak"?"雪山":item.id==="jiaming-lake"?"嘉明湖國家步道／嘉明湖節點":item.id==="alishan-sunrise"?"阿里山地區（未指定園區或拍攝點）":"溪頭自然教育園區／擬烏毛蕨",
  photographer:item.id==="alishan-sunrise"?"YU-LI LIN":item.creator,
  sourcePlatform:item.id==="xitou-blechnopsis-orientalis"?"Wikimedia Commons（作者自行上傳）":"Flickr（攝影者公開作品頁）",
  providingAgency:null,
  authorizationStatus:"confirmed",
  publicDisplayAllowed:true,
  modificationsAllowed:true,
  attributionRequired:true,
  shareAlikeRequired:item.license.includes("SA"),
  acquiredOn:null,
  acquisitionNote:"專案既有本地檔案；原始取得日期未記錄，不以檔案時間推定。",
  modificationDetails:`未修改；${item.license} 依授權允許改作並需標示變更${item.license.includes("SA")?"及依相同或相容條款分享。":"。"}`
})).concat([{
  id:"chilai-south-peak-forestry-archive",
  imageName:"奇萊南峰",
  subjectType:"mountain",
  subjectId:"peak-042",
  relatedPlace:"奇萊南峰",
  title:"奇萊南峰之壯闊景觀",
  caption:"林業及自然保育署影音資訊平台典藏照；未取得公開展示與改作授權，不使用",
  photographer:null,
  creator:"頁面未列攝影者；導演／共同著作權人列為余榮欽",
  creatorUrl:null,
  sourcePlatform:"林業及自然保育署影音資訊平台",
  providingAgency:"農業部林業及自然保育署",
  sourcePage:"https://media.forest.gov.tw/photo_page.php?mID=TFB-ph-098_00_04151",
  localPath:null,
  originalUrl:"https://media.forest.gov.tw/public/preProcessPhoto.php?filename=TFB-ph-098_00_04151-01-u.jpg&mediaID=TFB-ph-098_00_04151",
  license:"未確認；頁面列著作權人為農業部林業及自然保育署及余榮欽",
  licenseUrl:"https://www.forest.gov.tw/0004230",
  authorizationStatus:"pending-permission",
  publicDisplayAllowed:null,
  modificationsAllowed:null,
  attributionRequired:null,
  acquiredOn:null,
  verifiedOn:"2026-12-28",
  changes:"未下載、未使用；等待權利人明確回覆網站公開展示及裁切／修改權限。",
  modificationDetails:"未知；影音頁的「可借閱」及「是否需註明拍攝者」欄位不等於轉載授權。"
}]);
const photoSourceBySubject = (subjectType, subjectId) => imageSources.find(item => item.subjectType === subjectType && item.subjectId === subjectId && item.localPath && item.authorizationStatus === "confirmed" && item.publicDisplayAllowed === true);
const illustrationSourceBySubject = (subjectType, subjectId) => imageSources.find(item => item.assetType === "illustration" && item.subjectType === subjectType && item.subjectId === subjectId && item.localPath);
const imageSourceForSubject = (subjectType, subjectId, illustrationType) => photoSourceBySubject(subjectType, subjectId) || illustrationSourceBySubject(illustrationType, subjectId);
const photoSourceById = id => imageSources.find(item => item.id === id);
const photoFigure = (item, className = "licensed-photo") => item&&item.localPath
  ? item.assetType === "illustration"
    ? `<figure class="${className} original-pixel-art"><img src="${escapeHTML(item.localPath)}" alt="${escapeHTML(item.caption)}" loading="lazy"><figcaption><span>山嶼漫遊原創像素風模擬圖，非實景照片。</span><span>${escapeHTML(item.caption)} · 原創插畫，無外部照片來源或攝影者。</span><span>${escapeHTML(item.license)} · ${escapeHTML(item.modificationDetails||item.changes||"")}</span></figcaption></figure>`
    : `<figure class="${className}"><img src="${escapeHTML(item.localPath)}" alt="${escapeHTML(item.caption)}" loading="lazy"><figcaption><span>${escapeHTML(item.caption)}</span><span>攝影：${item.creatorUrl?`<a href="${escapeHTML(item.creatorUrl)}" target="_blank" rel="noopener">${escapeHTML(item.photographer||item.creator)}</a>`:escapeHTML(item.photographer||item.creator||"未列名")} · ${item.sourcePage?`<a href="${escapeHTML(item.sourcePage)}" target="_blank" rel="noopener">原始作品 ↗</a>`:"來源頁未記錄"} · ${item.licenseUrl?`<a href="${escapeHTML(item.licenseUrl)}" target="_blank" rel="noopener">${escapeHTML(item.license)}</a>`:escapeHTML(item.license)}</span><span>提供來源：${escapeHTML(item.providingAgency||item.sourcePlatform||"未記錄")} · 授權：${item.authorizationStatus==="confirmed"?"已確認":"待確認"}</span><span>網站公開展示：${item.publicDisplayAllowed===true?"允許":item.publicDisplayAllowed===false?"不允許":"待確認"} · 裁切／修改：${item.modificationsAllowed===true?"允許":item.modificationsAllowed===false?"不允許":"待確認"} · 署名：${item.attributionRequired===true?"需要":item.attributionRequired===false?"不需要":"待確認"}</span><span>取得日期：${escapeHTML(item.acquiredOn||"未記錄")} · ${escapeHTML(item.modificationDetails||item.changes||"改動方式未記錄")}</span></figcaption></figure>`
  : "";
const photoTile = (item, pendingText) => item
  ? `<figure class="tile-photo ${item.assetType==="illustration"?"original-pixel-art":""}"><img src="${escapeHTML(item.localPath)}" alt="${escapeHTML(item.caption)}" loading="lazy"><figcaption>${item.assetType==="illustration"?"原創像素風模擬圖，非實景照片":`攝影：${escapeHTML(item.photographer||item.creator||"未列名")} · ${item.providingAgency?`提供：${escapeHTML(item.providingAgency)} · `:""}${item.sourcePage?"作品來源詳見圖片授權頁 · ":""}${escapeHTML(item.license)}`}</figcaption></figure>`
  : `<div class="tile-photo tile-photo-pending" role="img" aria-label="${escapeHTML(pendingText)}">${escapeHTML(pendingText)}</div>`;
const trailSceneLayouts = {
  yushan: { image:"assets/images/trails/yushan-bg.svg", positions:[[12,82],[34,68],[57,54],[84,23]] },
  snow: { image:"assets/images/trails/xueshan-bg.svg", positions:[[12,82],[34,68],[58,52],[85,22]] },
  jiaming: { image:"assets/images/trails/jiaming-lake-bg.svg", positions:[[12,82],[35,66],[58,50],[82,66]] },
  "hehuan-main": { image:"assets/images/trails/hehuanshan-bg.svg", positions:[[13,81],[85,24]] },
  shimen: { image:"assets/images/trails/shimen-bg.svg", positions:[[13,82],[85,24]] }
};
const permitCategories = [
  ["國家公園登山入園申請","玉山、雪霸、太魯閣等國家公園管理處","依路線與日期查核；不是所有山岳都需要同一種許可。"],
  ["警政署入山許可申請","警政署及相關警察機關","請以官方最新公告確認適用區域、身分條件及申請時程。"],
  ["自然保留區進入申請","林業及自然保育署或個別主管機關","保留區有進入限制；不得未經許可進入管制區域。"],
  ["自然保護區進入申請","林業及自然保育署及各目的事業主管機關","逐區確認適用法規、申請資格及進入時段。"],
  ["野生動物保護區相關申請","各保護區公告之主管機關","以個別保護區公告和主管機關指引為準。"],
  ["山屋住宿申請","國家公園管理處、林業及自然保育署等","床位、抽籤、收費及取消規定各自不同。"],
  ["營地申請","各路線管理機關","依營地、路線及日期查詢可申請名額。"]
];
const steps = [
  "選擇登山路線與預計日期。","確認路線是否需要入山、入園或其他許可。","確認實際受理機關、路線規定及開放狀態。",
  "準備隊員、緊急聯絡人及行程資料。","前往官方網站完成申請與身分驗證。","登入官方系統查詢進度並依規定繳費或補件。",
  "以官方核定結果為準，不以本網站提醒代替許可。","出發前再次查路線、道路、天候與管制公告。","完成行程後依管理機關規定回報或辦理出園。"
];
const gear = [
  ["🎒","背包","選擇合身背負系統，妥善分配重量。"],["💧","飲水","依路線、天候與個人需求準備水與補給。"],
  ["🧥","保暖防水","分層穿著，備妥防風、防水與保暖衣物。"],["🗺️","導航","攜帶離線地圖與備援導航方式。"],
  ["🩹","急救包","備妥個人藥品與基本急救物品。"],["🔦","頭燈","備用電池，預留行程延誤時間。"],
  ["📱","通訊裝置","預先確認路線訊號盲區與緊急聯絡方式。"],["🥾","登山鞋","依地形選擇合適鞋款並事先磨合。"],
  ["🥜","行動糧","準備適量熱量補給及備用糧食。"],["🧤","手套帽子","依海拔、季節與天候準備防寒配件。"],
  ["🪪","證件許可","攜帶個人證件及主管機關核准資料。"],["🧻","垃圾袋","所有垃圾自行帶下山並遵守無痕山林原則。"]
];
const checkItems = ["查詢路線開放、道路與天氣","確認許可、山屋與營地資料","告知留守人員行程與預計返程","攜帶離線地圖及備援電源","檢查保暖、防雨與照明裝備","準備飲水、糧食及個人藥品","確認隊員體能、經驗與撤退方案","出發前重新檢查官方公告","登山完成後依規定回報"];
const main = document.querySelector("#main");
const modal = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
let selectedRegion = "全部";
let terrainScale = 1;
let dragStart = null;
let officialForestTrails = [];
let forestTrailStatuses = [];
let forestParkStatuses = [];
let forestParkPrices = [];
let sourceRegistry = [];
let elevationBands = [
  {fromM:0,toM:500,title:"海平面／海岸",vegetation:"海岸、平原、稻田與溪流",zone:"lowland"},
  {fromM:500,toM:1000,title:"丘陵／低海拔",vegetation:"丘陵與低海拔森林",zone:"lowland"},
  {fromM:1000,toM:1500,title:"中低海拔山區",vegetation:"闊葉林與溪谷",zone:"broadleaf"},
  {fromM:1500,toM:2000,title:"中海拔森林",vegetation:"闊葉林、竹林與雲霧",zone:"broadleaf"},
  {fromM:2000,toM:2500,title:"中高海拔山區",vegetation:"山地森林與霧林",zone:"conifer"},
  {fromM:2500,toM:3000,title:"高山森林",vegetation:"針葉林與森林上界",zone:"conifer"},
  {fromM:3000,toM:3500,title:"高山草原",vegetation:"草坡、高山植物與裸露地",zone:"alpine"},
  {fromM:3500,toM:3952.4,title:"高山稜線",vegetation:"裸岩、碎石坡與高山植物",zone:"ridge"}
];
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
const localRead = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
};
const localWrite = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { showDialog("無法儲存", "瀏覽器儲存空間不可用，請確認隱私或儲存設定。"); return false; }
};
function showDialog(title, body) {
  dialogContent.innerHTML = `<h2 id="dialog-title">${escapeHTML(title)}</h2>${body}`;
  modal.showModal();
}
document.querySelector(".dialog-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
const banner = (eyebrow, title, description) => `<section class="page-banner"><div class="page-banner-inner"><div class="eyebrow">${eyebrow}</div><h1 class="page-title">${title}</h1><p>${description}</p></div></section>`;
const sourceNote = text => `<p class="source-note">${text}</p>`;
const homePixelArt = (name, className = "") => {
  const drawings = {
    peak: `<path fill="#41684b" d="M3 57h11v-8h8v-9h8v-8h8v-9h8v9h8v8h8v9h8v8h6v7H3z"/><path fill="#eaf0d7" d="M38 32h8v7h8v8h-8v-7h-8z"/><path fill="#a64e37" d="M55 15h3v25h-3z"/><path fill="#c85a3b" d="M58 16h14v9H58z"/><path fill="#fff4d5" d="M61 18h6v3h-6z"/>`,
    altitude: `<path fill="#89ad70" d="M3 50h14v-7h15v-8h16v-8h16v-8h17v38H3z"/><path fill="#517553" d="M3 55h22v-7h18v-8h17v-8h18v24H3z"/><path fill="#d2bd76" d="M3 59h91v8H3z"/><path fill="#d7e8d9" d="M17 43h10v7H17zm15-8h10v7H32zm16-8h10v7H48z"/>`,
    forest: `<path fill="#41684b" d="M8 38h7V27h7V16h8v11h7v11h7v12h-9v13h-8V51h-9V40H8zM45 31h7V20h7V9h8v11h7v11h7v12h-9v13h-8V44h-9V33h-9z"/><path fill="#745b3d" d="M27 48h6v19h-6zm31-4h6v23h-6z"/><path fill="#72945e" d="M3 64h88v5H3z"/><path fill="#f3d993" d="M2 57h12v3H2z"/>`,
    wildlife: `<path fill="#453e32" d="M17 25h8v-7h10v7h20v7h10v20h-8v12h-9v-8H33v8h-9v-8h-8V39h-8v-9h9z"/><path fill="#f4ead1" d="M33 31h11v4h-7v4h-4z"/><path fill="#c78e4f" d="M11 28h7v7h-7zm46 0h7v7h-7z"/><path fill="#211f1a" d="M25 35h5v5h-5zm28 0h5v5h-5z"/><path fill="#72945e" d="M4 65h70v4H4z"/>`,
    trail: `<path fill="#d4b674" d="M4 59h15v-7h13v-7h13v-7h14v-7h16v8H61v7H47v7H33v7H19v7H4z"/><path fill="#a64e37" d="M44 16h4v23h-4z"/><path fill="#f0c45d" d="M48 17h15v8H48z"/><path fill="#304d3a" d="M23 18h7v7h-7zm-3 8h7v8h-7zm-4 9h8v7h-8zm-5 8h8v6h-8z"/><path fill="#f3e8c9" d="M22 18h3v3h-3z"/><path fill="#41684b" d="M3 65h88v4H3z"/>`,
    safety: `<path fill="#d6b36d" d="M28 17h25v7h8v11h5v25H18V35h5V24h5z"/><path fill="#73593b" d="M28 12h25v7H28z"/><path fill="#41684b" d="M25 26h31v25H25z"/><path fill="#f1ca68" d="M35 32h11v13H35z"/><path fill="#a64e37" d="M46 9h3v18h-3z"/><path fill="#f3e8c9" d="M49 10h12v8H49z"/><path fill="#304d3a" d="M26 57h29v7H26z"/>`,
    water: `<path fill="#547d9b" d="M9 35h8v-8h8v-8h8v8h8v8h8v-8h8v-8h8v8h8v8h8v24H9z"/><path fill="#9bc5c7" d="M12 41h12v4H12zm24 7h15v4H36zm23-8h15v4H59z"/><path fill="#41684b" d="M3 61h86v7H3z"/>`,
    birds: `<path fill="#304d3a" d="M8 27h14v-7h12v7h11v7H33v7H19v-7H8zm37-7h12v-7h14v7h12v7H67v7H53v-7H45z"/><path fill="#f0c45d" d="M45 24h7v4h-7zm-37 7h7v4H8z"/><path fill="#87a56f" d="M3 53h86v14H3z"/>`,
    leaf: `<path fill="#41684b" d="M14 54h9V42h11V30h12V17h15v12h-8v12H42v12H30v8H14z"/><path fill="#91aa69" d="M26 55h8V43h12V31h12v-8h8v13h-9v11H45v11H34v8H26z"/><path fill="#745b3d" d="M13 62h60v6H13z"/>`,
    weather: `<path fill="#e9b955" d="M17 14h16v7h7v16h-7v7H17v-7h-7V21h7z"/><path fill="#89adbe" d="M41 39h20v-8h10v8h10v18H35V44h6z"/><path fill="#f4ead1" d="M44 45h34v7H44z"/>`,
    checklist: `<path fill="#f3e8c9" d="M20 14h40v52H20z"/><path fill="#73593b" d="M29 9h22v10H29z"/><path fill="#41684b" d="M28 29h7v7h-7zm13 1h13v4H41zm-13 12h7v7h-7zm13 1h13v4H41zm-13 12h7v7h-7zm13 1h13v4H41z"/>`,
    hiker: `<path fill="#a64e37" d="M10 15h8v8h-8z"/><path fill="#304d3a" d="M9 24h10v8h-4v7h-5v-8H6z"/><path fill="#73593b" d="M15 37h6v8h-6zm-9 0h6v8H6z"/><path fill="#d5b874" d="M19 26h5v12h-5z"/>`
  };
  return `<svg class="home-pixel-svg ${className}" viewBox="0 0 96 76" aria-hidden="true" focusable="false" shape-rendering="crispEdges">${drawings[name] || drawings.peak}</svg>`;
};

function renderHome() {
  const markers = [
    {name:"玉山", elevation:"3,952.4 m", left:"78%", top:"22%", id:"peak-001", detail:"南投、嘉義、高雄"},
    {name:"雪山", elevation:"3,884.6 m", left:"88%", top:"18%", id:"peak-002", detail:"苗栗、臺中"},
    {name:"奇萊主山", elevation:"3,560.4 m", left:"73%", top:"33%", id:"peak-021", detail:"南投縣、花蓮縣"}
  ];
  const gateways = [
    {title:"探索台灣百岳",description:"走訪台灣 100 座經典高山。",href:"#peaks",art:"peak"},
    {title:"從平原走向高山",description:"透過海拔探索台灣不同地形與景觀。",href:"#elevation",art:"altitude"},
    {title:"走進森林秘境",description:"探索台灣森林遊樂區與自然步道。",href:"#forests",art:"forest"},
    {title:"探索自然生態",description:"認識台灣珍貴的自然保護區與生態。",href:"#conservation",art:"wildlife"},
    {title:"沿著山徑前進",description:"查看登山節點、距離、海拔與沿途風景。",href:"#trails",art:"trail"},
    {title:"出發前的登山準備",description:"查詢入山申請、入園規定與安全資訊。",href:"#permits",safetyHref:"#safety",art:"safety"}
  ];
  const gatewayCards=gateways.map(item=>{
    const artwork=`<div class="home-gateway-art gateway-art-${item.art}" aria-hidden="true"><span class="gateway-cloud"></span><span class="gateway-back-hill"></span><span class="gateway-front-hill"></span><span class="gateway-object">${homePixelArt(item.art)}</span></div>`;
    const content=`${artwork}<h3>${item.title}</h3><p>${item.description}</p>`;
    return item.safetyHref
      ? `<article class="home-gateway pixel-frame">${content}<div class="gateway-actions"><a class="pixel-button dark" href="${item.href}">入山申請 →</a><a class="pixel-button light" href="${item.safetyHref}">登山安全 →</a></div></article>`
      : `<a class="home-gateway pixel-frame" href="${item.href}" aria-label="${item.title}：${item.description}">${content}<span class="gateway-action-label">開始探索 →</span></a>`;
  }).join("");
  const featuredMountains=["peak-001","peak-002"].map(id=>{
    const peak=peaks.find(item=>item.id===id);
    const image=peak&&photoSourceBySubject("mountain",peak.id);
    return peak&&image?{peak,image}:null;
  }).filter(Boolean);
  const biomes=[
    {icon:"peak",title:"山岳稜線",description:"從百岳資料認識高山地形。",href:"#peaks"},
    {icon:"forest",title:"森林步道",description:"探索森林遊樂區與步道。",href:"#forests"},
    {icon:"water",title:"高山湖泊",description:"沿著山徑認識溪流與湖泊。",href:"#trails"},
    {icon:"birds",title:"野生動物",description:"以尊重棲地的方式認識生態。",href:"#conservation"},
    {icon:"leaf",title:"自然保護",description:"了解保護區類型與進入規範。",href:"#conservation"}
  ];
  main.innerHTML = `
    <section class="hero" aria-label="台灣像素山岳世界">
      <div class="hero-top"><div class="hero-copy"><p class="eyebrow">PIXEL WORLD / TAIWAN 001</p><h1>探索每一道山稜，<br><span>走進台灣的自然風景。</span></h1><p>從海拔探索、百岳山峰到森林秘境，展開一場屬於台灣山林的像素冒險。</p><p class="helper-text">場景為探索式視覺示意，非實際地理位置或等比例海拔圖。</p><div class="hero-action"><a class="pixel-button" href="#elevation">開始山林探索 →</a><a class="pixel-button light" href="#peaks">瀏覽百岳資料</a></div></div><div class="world-tag">SCROLL TO<br>CLIMB HIGHER ↑</div></div>
      <div class="pixel-world">
        <div class="sun-disc" aria-hidden="true"></div><i class="cloud one" aria-hidden="true"></i><i class="cloud two" aria-hidden="true"></i><span class="bird" aria-hidden="true">${homePixelArt("birds","home-bird-svg")}</span>
        <span class="pixel-hiker" aria-hidden="true">${homePixelArt("hiker","home-hiker-svg")}</span><span class="pixel-summit-flag" aria-hidden="true"><i></i></span>
        <div class="world-levels">
          <div class="world-level level-plain"><div class="sea-strip"></div><div class="field left"></div><div class="field right"></div><svg class="mountain-layer" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true"><path fill="#87b56a" d="M0 180L110 120 190 156 295 82 390 150 490 60 600 145 735 82 850 150 980 86 1100 150 1200 106V240H0Z"/><path fill="#628b58" d="M0 200L140 148 250 189 390 128 500 180 620 120 740 192 860 128 980 190 1090 136 1200 174V240H0Z"/></svg></div>
          <div class="world-level level-forest"><i class="forest-tree tree-a"></i><i class="forest-tree tree-b"></i><i class="forest-tree tree-c"></i><span class="pixel-bridge"></span><svg class="mountain-layer" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true"><path fill="#658964" d="M0 195L150 70 242 165 360 35 460 172 605 58 740 181 900 42 1000 170 1130 72 1200 130V240H0Z"/><path fill="#416a50" d="M0 210L180 130 300 196 470 110 610 203 800 125 930 200 1080 110 1200 180V240H0Z"/></svg></div>
          <div class="world-level level-mid"><i class="forest-tree tree-a"></i><i class="forest-tree tree-c"></i><svg class="mountain-layer" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true"><path fill="#87a58c" d="M0 210L160 120 270 172 420 55 520 163 690 28 820 164 980 68 1080 150 1200 86V240H0Z"/><path fill="#68866f" d="M0 218L175 165 340 206 495 132 660 200 815 133 950 194 1080 130 1200 174V240H0Z"/></svg></div>
          <div class="world-level level-alpine"><i class="forest-tree tree-b"></i><svg class="mountain-layer" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true"><path fill="#8da895" d="M0 220L135 130 250 185 405 45 510 168 660 28 805 169 950 56 1065 174 1200 96V240H0Z"/><path fill="#738a7b" d="M0 230L200 174 330 214 485 126 640 215 820 130 965 208 1100 142 1200 196V240H0Z"/></svg></div>
          <div class="world-level level-ridge"><svg class="mountain-layer" viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true"><path fill="#748778" d="M0 240L120 155 245 190 390 40 490 160 615 2 738 155 860 22 980 154 1090 60 1200 130V240Z"/><path fill="#d9e3d8" d="M390 40L352 87 397 72 430 111 467 92 490 160 615 2 582 58 621 44 660 90 690 61 738 155 860 22 826 75 872 59 910 105 938 82 980 154 1090 60 1064 101 1104 88 1140 121 1200 130V240Z"/></svg></div>
        </div>
        ${markers.map(m => `<button class="peak-marker" style="left:${m.left};top:${m.top}" data-open-peak="${m.id}" aria-label="探索${m.name}">▲<span class="marker-tooltip">${m.name}<small>${m.elevation} · ${m.detail}</small><small>點擊開啟山岳介紹 →</small></span></button>`).join("")}
        <div class="altimeter" aria-label="探索海拔刻度">${["3952m","3500m","3000m","2500m","2000m","1500m","1000m","500m","0m"].map(x=>`<span>${x}</span>`).join("")}</div>
      </div>
      <div class="world-scroll-hint">↓ 向下捲動，沿海拔世界前進</div>
    </section>
    <section class="home-sections home-gateways">
      <div class="section-heading"><div><div class="eyebrow">CHOOSE YOUR QUEST</div><h2>選擇你的山林任務</h2></div><p>從山峰、海拔、生態到行前準備，找到下一段探索方向。</p></div>
      <div class="home-gateway-grid">${gatewayCards}</div>
      <div class="feature-strip" aria-label="探索索引">
        <div class="feature-stat"><span class="stat-icon">${homePixelArt("peak")}</span><div><b>100 座</b><small>百岳名錄索引</small></div></div>
        <div class="feature-stat"><span class="stat-icon">${homePixelArt("forest")}</span><div><b>${forests.length} 處</b><small>官方名錄森林遊樂區</small></div></div>
        <div class="feature-stat"><span class="stat-icon">${homePixelArt("trail")}</span><div><b>9 階段</b><small>登山申請任務引導</small></div></div>
        <div class="feature-stat"><span class="stat-icon">${homePixelArt("safety")}</span><div><b>離線記錄</b><small>護照與行前清單保存在裝置</small></div></div>
      </div>
    </section>
    <section class="home-sections section-alt">
      <div class="section-heading"><div><div class="eyebrow">FEATURED PEAKS</div><h2>人氣山岳推薦</h2></div><p>只展示目前有已核對授權照片的山岳；其餘山峰照片持續補充中。</p></div>
      <div class="home-featured-grid">${featuredMountains.map(({peak,image})=>`<article class="info-panel pixel-frame home-featured-card">${photoFigure(image,"licensed-photo home-featured-photo")}<div class="home-featured-copy"><h3>${escapeHTML(peak.name)}</h3><p>${peak.elevation.toLocaleString()} m · ${escapeHTML(peak.county)}</p><a class="pixel-button dark" href="#mountain/${peak.id}">閱讀山岳資料 →</a></div></article>`).join("")||`<p class="empty-state">授權照片資料待補，暫無可推薦山岳。</p>`}</div>
    </section>
    <section class="home-sections">
      <div class="section-heading"><div><div class="eyebrow">ISLAND NATURE</div><h2>台灣山林特色</h2></div><p>沿著地形與生態脈絡探索島嶼，不干擾野生動物，也不帶走自然資源。</p></div>
      <div class="home-biome-grid">${biomes.map(item=>`<a class="home-biome-card pixel-frame" href="${item.href}"><span class="home-biome-icon">${homePixelArt(item.icon)}</span><h3>${item.title}</h3><p>${item.description}</p><small>查看資料 →</small></a>`).join("")}</div>
    </section>
    <section class="home-sections section-alt">
      <div class="section-heading"><div><div class="eyebrow">FIELD NOTES</div><h2>先做好準備，再走進山裡</h2></div><p>高山活動有風險；查詢公告、評估體能、準備撤退方案，並讓留守人知道你的計畫。</p></div>
      <div class="home-prep-grid">
        <article class="info-panel pixel-frame"><span class="quest-icon" aria-hidden="true">${homePixelArt("weather")}</span><h3>公告不等於即時資料</h3><p>山徑封閉、天氣、住宿名額均可能改變，請在出發前至主管機關再次確認。</p><a class="pixel-button dark" href="https://hike.taiwan.gov.tw/open.aspx" target="_blank" rel="noopener">官方路線狀態 ↗</a></article>
        <article class="info-panel pixel-frame"><span class="quest-icon" aria-hidden="true">${homePixelArt("checklist")}</span><h3>行前檢查清單</h3><p>完成裝備、天候、行程、聯絡人檢查，清單只存在你的瀏覽器。</p><a class="pixel-button dark" href="#safety">準備我的行程 →</a></article>
      </div>
    </section>
    <section class="home-sections home-sources">
      <div class="section-heading"><div><div class="eyebrow">FIELD SOURCES</div><h2>官方資訊與素材來源</h2></div><p>照片逐張記錄作者、作品頁與授權；山林動態資訊請以主管機關公告為準。</p></div>
      <div class="home-source-links"><a class="pixel-button dark" href="#image-credits">查看圖片來源與素材授權 →</a><a class="pixel-button light" href="#data-sources">查看政府資料來源與更新紀錄 →</a><a class="pixel-button light" href="https://hike.taiwan.gov.tw/" target="_blank" rel="noopener">台灣登山申請一站式服務網 ↗</a><a class="pixel-button light" href="https://recreation.forest.gov.tw/" target="_blank" rel="noopener">森林育樂資訊網 ↗</a></div>
    </section>`;
  main.querySelectorAll("[data-open-peak]").forEach(button => button.addEventListener("click", () => location.hash = `mountain/${button.dataset.openPeak}`));
}

function renderElevation() {
  terrainScale = 1;
  main.innerHTML = `${banner("ALTITUDE ATLAS / 01","台灣海拔探索","把高度當成一條生態旅程：從海岸平原經過闊葉林、雲霧森林與高山草原，走向中央山脈與玉山主峰。山峰標記可點選開啟獨立頁面，地形為探索示意，不代表實際地理比例。")}
    <section class="page-shell">
      ${sourceNote(`本頁是垂直海拔示意，不是地圖；水平位置不代表經緯度。山岳資料依目前名錄高度排序，仍需以國土測繪圖資及主管機關資料逐筆核對。未取得官方高度範圍的森林園區、保護區、步道與山屋會列在刻度之外，不以推測值定位。開放狀態請以 <a href="https://hike.taiwan.gov.tw/open.aspx" target="_blank" rel="noopener">官方路線開放資訊</a> 為準。`)}
      <div class="terrain-controls"><button class="pixel-button light" data-zoom="out" aria-label="縮小地形">− 縮小</button><button class="pixel-button light" data-zoom="in" aria-label="放大地形">＋ 放大</button><button class="pixel-button light" data-zoom="reset">重設視角</button><span class="helper-text">可拖曳探索；觸控裝置可水平滑動</span></div>
      <div class="elevation-layout">
        <div class="terrain-stage" aria-label="台灣不同高度帶的像素環境示意，並非地理地圖">
          <div class="altitude-landscape" id="altitude-landscape">
            ${elevationBands.slice().reverse().map(b=>`<div class="altitude-zone zone-${b.zone}" style="flex:0 0 ${(b.toM-b.fromM)/3952.4*100}%"><b>${b.fromM.toLocaleString()}–${Math.round(b.toM).toLocaleString()} m</b><span>${escapeHTML(b.title)} · ${escapeHTML(b.vegetation)}</span></div>`).join("")}
          </div>
        </div>
        <aside class="terrain-inspector pixel-frame"><div class="eyebrow">FIELD GUIDE</div><h3 id="terrain-title">認識高度帶</h3><p id="terrain-copy">不同海拔的環境會受到坡向、氣候與地形影響。左側像素場景為環境示意，非比例地形或地理位置圖。</p><div class="zone-list">${elevationBands.slice().reverse().map(b=>`<button data-zone="${escapeHTML(b.title)}"><b>${escapeHTML(b.title)}</b><span>${b.fromM.toLocaleString()}–${Math.round(b.toM).toLocaleString()} m</span></button>`).join("")}</div><div class="helper-text">按住滑鼠拖曳地形；滑鼠滾輪縮放。</div></aside>
      </div>
      <section class="elevation-index">
        <div class="section-heading"><div><div class="eyebrow">EXPLORE BY VERIFIED HEIGHT</div><h2>依海拔探索山林</h2></div><p>目前可排序的點位為百岳名錄山岳。其他場域僅在取得可核實的高度或範圍後才放置於刻度。</p></div>
        <div class="tool-row elevation-filters">
          <label>類別 <select id="elevation-category"><option value="all">全部類別</option><option value="mountain">山岳／台灣百岳</option><option value="forest">森林遊樂區</option><option value="protected">自然保護區域</option><option value="trail">登山步道</option><option value="shelter">山屋及休息點</option></select></label>
          <label>最低海拔 <input id="elevation-min" type="number" min="0" max="3952" placeholder="0 m"></label>
          <label>最高海拔 <input id="elevation-max" type="number" min="0" max="3952" placeholder="3952 m"></label>
          <label>縣市 <select id="elevation-county"><option value="">全部縣市</option>${[...new Set(peaks.flatMap(p=>p.county.split("、")))].sort().map(c=>`<option>${escapeHTML(c)}</option>`).join("")}</select></label>
          <label>排序 <select id="elevation-sort"><option value="desc">由高至低</option><option value="asc">由低至高</option></select></label>
          <span class="count-display" id="elevation-count" aria-live="polite"></span>
        </div>
        <div id="elevation-results"></div>
      </section>
      <section class="unplaced-areas"><div class="section-heading"><div><div class="eyebrow">ALTITUDE DATA PENDING</div><h2>未定位高度的探索資料</h2></div><p>海拔或範圍未經核實的資料不會被任意放在刻度上；點選可查看各自資料頁。</p></div><div id="unplaced-results" class="place-grid"></div></section>
    </section>`;
  const stage = main.querySelector(".terrain-stage"), landscape = main.querySelector("#altitude-landscape");
  const setScale = () => { landscape.style.transform = `scale(${terrainScale})`; };
  main.querySelectorAll("[data-zoom]").forEach(b=>b.onclick=()=>{terrainScale=b.dataset.zoom==="in"?Math.min(1.8,terrainScale+.15):b.dataset.zoom==="out"?Math.max(1,terrainScale-.15):1;setScale();});
  stage.addEventListener("wheel",e=>{e.preventDefault();terrainScale=Math.min(1.8,Math.max(1,terrainScale+(e.deltaY<0?.08:-.08)));setScale();},{passive:false});
  stage.addEventListener("pointerdown",e=>{dragStart={x:e.clientX,y:e.clientY,left:stage.scrollLeft,top:stage.scrollTop};stage.classList.add("dragging");stage.setPointerCapture(e.pointerId);});
  stage.addEventListener("pointermove",e=>{if(!dragStart)return;stage.scrollLeft=dragStart.left-(e.clientX-dragStart.x);stage.scrollTop=dragStart.top-(e.clientY-dragStart.y);});
  stage.addEventListener("pointerup",()=>{dragStart=null;stage.classList.remove("dragging");});
  main.querySelectorAll("[data-zone]").forEach(b=>b.onclick=()=>{const band=elevationBands.find(x=>x.title===b.dataset.zone);main.querySelector("#terrain-title").textContent=b.dataset.zone;main.querySelector("#terrain-copy").textContent=`${band.fromM.toLocaleString()}–${band.toM.toLocaleString()} 公尺：${band.vegetation}。此為環境概述；實際分布受坡向、地形及氣候影響。`;});
  const paintPeaks=()=>{
    const min=Number(main.querySelector("#elevation-min").value)||0;
    const max=Number(main.querySelector("#elevation-max").value)||Infinity;
    const county=main.querySelector("#elevation-county").value;
    const category=main.querySelector("#elevation-category").value;
    const direction=main.querySelector("#elevation-sort").value==="asc"?1:-1;
    const found=category==="all"||category==="mountain"?peaks.filter(p=>p.elevation>=min&&p.elevation<=max&&(!county||p.county.split("、").includes(county))).sort((a,b)=>(a.elevation-b.elevation)*direction):[];
    const results=main.querySelector("#elevation-results");
    const hasPeakCategory=category==="all"||category==="mountain";
    results.innerHTML=hasPeakCategory?`<ol class="elevation-list">${found.map(p=>`<li class="elevation-row"><a href="#mountain/${p.id}"><span class="elevation-value">⛰ ${p.elevation.toLocaleString()} m</span><span class="elevation-track"><i style="width:${Math.max(2,p.elevation/39.524)}%"></i></span><span class="elevation-name"><b>${escapeHTML(p.name)}</b><small>${escapeHTML(p.county)} · ${escapeHTML(p.range)}</small></span><span class="row-arrow" aria-hidden="true">→</span></a></li>`).join("")||`<li class="empty-state">此海拔或縣市範圍沒有符合的山岳。</li>`}</ol>`:"";
    const cards=[];
    if(category==="all"||category==="forest")forests.forEach(f=>cards.push(`<a class="data-tile" href="#forest/${f.id}"><span class="tile-number">🌲 森林遊樂區</span><h3>${escapeHTML(f.name)}</h3><p>${escapeHTML(f.county)} · 海拔範圍待官方資料核對</p></a>`));
    if(category==="all"||category==="protected")conservation.forEach(c=>cards.push(`<a class="data-tile" href="#conservation/${c.id}"><span class="tile-number">🛡️ ${escapeHTML(c.type)}</span><h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.area)} · 不代表可自由進入</p></a>`));
    if(category==="all"||category==="trail")trailData.forEach(t=>cards.push(`<a class="data-tile" href="#trail/${t.id}"><span class="tile-number">🥾 登山步道</span><h3>${escapeHTML(t.title)}</h3><p>${escapeHTML(t.authority)} · 路線海拔資料待核對</p></a>`));
    if(category==="shelter")cards.push(`<div class="empty-state">目前沒有具備可核對海拔的山屋／休息點資料；待補前不會放置於高度刻度。</div>`);
    main.querySelector("#unplaced-results").innerHTML=cards.join("")||`<div class="empty-state">此類別沒有待定位資料。</div>`;
    main.querySelector("#elevation-count").textContent=hasPeakCategory?`${found.length} / ${peaks.length} 座山岳`:`${cards.length} 筆待定位資料`;
  };
  ["#elevation-min","#elevation-max","#elevation-county","#elevation-sort","#elevation-category"].forEach(selector=>main.querySelector(selector).addEventListener("input",paintPeaks));
  main.querySelector("#elevation-county").addEventListener("change",paintPeaks);
  main.querySelector("#elevation-category").addEventListener("change",paintPeaks);
  paintPeaks();
}

function renderPeaks() {
  main.innerHTML = `${banner("PEAK DATABASE / 100","台灣百岳資料庫","100 座百岳，各自一個可分享的專屬網址。可搜尋山名、縣市或山脈，依區域與海拔範圍篩選、排序；未核實的資料欄位保留為待補。")}
  <section class="page-shell"><div class="tool-row"><input id="peak-search" type="search" placeholder="搜尋山名、縣市或山脈…" aria-label="搜尋百岳、縣市或山脈"><label>最低海拔 <input id="peak-min" type="number" min="0" max="3952" placeholder="0 m"></label><label>最高海拔 <input id="peak-max" type="number" min="0" max="3952" placeholder="3952 m"></label><label>排序 <select id="peak-sort"><option value="rank">名錄順序</option><option value="desc">海拔由高至低</option><option value="asc">海拔由低至高</option></select></label><span class="count-display" id="peak-count"></span><div class="filters" role="group" aria-label="依區域篩選">${["全部","北部","中部","南部","東部"].map(x=>`<button class="filter-chip" data-region="${x}" aria-pressed="${x===selectedRegion}">${x}</button>`).join("")}</div></div><div class="peak-grid" id="peak-grid"></div>
  ${sourceNote(`100 座山名、海拔、山脈與縣市依<a href="https://zh.wikipedia.org/wiki/臺灣百岳" target="_blank" rel="noopener">臺灣百岳測高表</a>整理；該表含測高來源註記。區域篩選為便於瀏覽的行政區歸類，跨縣市山區可能跨區。詳細路線、生態與申請規定仍須向主管機關核實。正式規定請查 <a href="https://hike.taiwan.gov.tw/" target="_blank" rel="noopener">一站式服務網</a>。`)}</section>`;
  const paint = () => {
    const query=main.querySelector("#peak-search").value.trim().toLowerCase();
    const min=Number(main.querySelector("#peak-min").value)||0,max=Number(main.querySelector("#peak-max").value)||Infinity;
    const order=main.querySelector("#peak-sort").value;
    const selected=peaks.filter(p=>(selectedRegion==="全部"||p.region===selectedRegion)&&(`${p.name} ${p.range} ${p.county}`.toLowerCase().includes(query))&&p.elevation>=min&&p.elevation<=max);
    if(order==="asc")selected.sort((a,b)=>a.elevation-b.elevation);else if(order==="desc")selected.sort((a,b)=>b.elevation-a.elevation);
    main.querySelector("#peak-count").textContent=`${selected.length} / 100 座`;
    main.querySelector("#peak-grid").innerHTML=selected.length?selected.map(p=>`<a class="data-tile tile-peak" href="#mountain/${p.id}">${photoTile(imageSourceForSubject("mountain",p.id,"mountainIllustration"),`此山岳圖片尚待製作：${p.name}`)}<span class="tile-number">PEAK ${String(p.rank).padStart(3,"0")}</span><h3>${escapeHTML(p.name)}</h3><p>${p.elevation.toLocaleString()} m · ${escapeHTML(p.county)}</p><small>${escapeHTML(p.range)}</small></a>`).join(""):`<div class="empty-state">找不到符合條件的山岳。</div>`;
  };
  ["#peak-search","#peak-min","#peak-max","#peak-sort"].forEach(selector=>main.querySelector(selector).addEventListener("input",paint));
  main.querySelectorAll("[data-region]").forEach(b=>b.onclick=()=>{selectedRegion=b.dataset.region;main.querySelectorAll("[data-region]").forEach(x=>x.setAttribute("aria-pressed",x===b));paint();});
  paint();
}
function renderMountain(id) {
  const p=peaks.find(x=>x.id===id);if(!p){location.hash="peaks";return;}
  const associatedTrail=trailData.find(t=>t.peak===p.name);
  const image=photoSourceBySubject("mountain",p.id);
  const illustration=illustrationSourceBySubject("mountainIllustration",p.id);
  const sceneUrl=image?.localPath||illustration?.localPath||p.illustrationPath||p.sceneUrl||`assets/peaks/${encodeURIComponent(p.name)}.svg`;
  const routeNodes=associatedTrail?.nodes||p.routeNodes||[];
  const photoMarkup=photoFigure(image||illustration,"mountain-photo licensed-photo")||`<div class="mountain-profile-pending">此山岳圖片尚待補充。</div>`;
  const routeItems=routeNodes.length
    ? `<ol class="mountain-route-nodes">${routeNodes.map(node=>`<li><b>${escapeHTML(node.name)}</b><span>累積 ${Number.isFinite(node.cumulativeKm)?`${node.cumulativeKm} km`:"資料待補"} · 前段 ${Number.isFinite(node.segmentKm)?`${node.segmentKm} km`:"資料待補"} · 海拔 ${Number.isFinite(node.elevationM)?`${node.elevationM} m`:"資料待補"}</span></li>`).join("")}</ol>`
    : `<p class="helper-text">尚無已核實的沿途節點；里程、海拔、時間與設施不以估算值補入。</p>`;
  const profileMarkup=`<div class="mountain-profile-pending"><span class="profile-placeholder-art" aria-hidden="true">⌁　⛰　⌁</span><b>路線海拔剖面資料待補</b><p>需取得至少兩個可核對的路線節點里程與海拔後才繪製剖面；不以山頂海拔推算路線，也不虛構中間數值。</p><small>X 軸：累積里程（km）　·　Y 軸：海拔（m）</small></div>`;
  const routeTotal=Number.isFinite(associatedTrail?.totalKm)?`${associatedTrail.totalKm} km`:Number.isFinite(p.totalKm)?`${p.totalKm} km`:"資料待補";
  const routeDuration=associatedTrail?.duration||p.duration||"資料待補";
  const routeDifficulty=associatedTrail?.difficulty||p.difficulty||"資料待補";
  main.innerHTML=`<section class="detail-hero mountain-hero"><img class="mountain-scene" src="${escapeHTML(sceneUrl)}" alt="${escapeHTML(p.name)}${image?"實景照片":"專屬原創像素風模擬圖，非實景照片"}"><div class="detail-hero-content"><div class="eyebrow">PEAK ${String(p.rank).padStart(3,"0")} / 100</div><h1>${escapeHTML(p.name)}</h1><p>${p.elevation?p.elevation.toLocaleString()+" 公尺":"海拔資料待核對"}　／　${escapeHTML(p.county)}　／　${escapeHTML(p.range)}</p><div class="detail-actions"><a class="pixel-button" href="#permits">查詢申請提醒</a><a class="pixel-button light" href="#peaks">返回百岳索引</a><a class="pixel-button light" href="#home">回到首頁</a></div></div><span class="scene-caption">${image?escapeHTML(image.caption):"山嶼漫遊原創像素風模擬圖，非實景照片"}</span></section><section class="page-shell">
    <div class="spec-grid">${[
      ["名錄海拔",p.elevation?p.elevation.toLocaleString()+" m":"待核對"],["所在縣市",p.county],["行政區",p.administrativeArea||"資料待補"],["所屬山脈",p.range],
      ["地理座標",p.coordinates?`${p.coordinates.lat}, ${p.coordinates.lon}`:"資料待補"],["登山口",p.trailhead||"資料待補"],["登山路線",associatedTrail?.title||p.route],["最後查核",p.lastChecked||"待官方逐筆核對"]
    ].map(x=>`<div class="spec-item"><small>${x[0]}</small><strong>${escapeHTML(x[1])}</strong></div>`).join("")}</div>
    <div class="mountain-detail-grid">
      <div class="mountain-column">
        <section class="mountain-panel"><h2>山岳介紹</h2><p>${escapeHTML(p.introduction||`${p.elevation?`${p.name}列於台灣百岳名錄第 ${p.rank} 位。`:"本山已列入台灣百岳名錄。"}詳細地形、行政位置與歷史資料待官方來源逐項核實。`)}</p><p class="helper-text">資料來源：<a href="${escapeHTML(p.source)}" target="_blank" rel="noopener">百岳名錄來源 ↗</a> · ${escapeHTML(p.verification)}</p></section>
        <section class="mountain-panel"><h2>${image?"山岳實景照片":"山岳專屬圖片"}</h2>${photoMarkup}${image?`<p class="helper-text">照片依作品頁標註作者、來源及授權；近景與沿途景觀照片仍待補。</p>`:`<p class="helper-text">此為本山岳獨有的原創像素風模擬圖，非實景照片；未以其他山岳照片代替。</p>`}</section>
        <section class="mountain-panel"><h2>海拔剖面</h2>${profileMarkup}<p class="helper-text">名錄山頂海拔不等於完整登山路線剖面。</p></section>
      </div>
      <div class="mountain-column">
        <section class="mountain-panel"><h2>山岳特色與自然生態</h2><p>${escapeHTML(p.appearance||"峰形、地形特色、代表植物、動物生態與最佳觀賞季節：資料待官方資料補充。")} 請遵循無痕山林，不餵食野生動物、不採集植物。</p><p><b>累積爬升／下降：</b>${Number.isFinite(p.ascentM)&&Number.isFinite(p.descentM)?`${p.ascentM} m／${p.descentM} m`:"資料待補"}</p><p><b>山屋及休息點：</b>${p.lodging?.length?p.lodging.map(escapeHTML).join("、"):"資料待補"}</p></section>
        <section class="mountain-panel"><h2>申請與安全提醒</h2><p><b>申請需求：</b>${escapeHTML(p.application||"請至主管機關確認")}</p><p>規定依實際路線、日期與管轄範圍而異；出發前確認官方開放狀態、天候、住宿與撤退方案。</p><div class="mountain-actions"><a class="pixel-button dark" href="${escapeHTML(p.officialUrl||"https://hike.taiwan.gov.tw/")}" target="_blank" rel="noopener">官方路線／申請資訊 ↗</a><a class="pixel-button light" href="#permits">申請提醒</a></div></section>
        <section class="mountain-panel"><h2>登山路線與沿途節點</h2><p><b>路線：</b>${escapeHTML(associatedTrail?.title||p.route||"資料待補")}</p><div class="mountain-route-facts"><span><b>總里程</b>${routeTotal}</span><span><b>預估時間</b>${escapeHTML(routeDuration)}</span><span><b>難度</b>${escapeHTML(routeDifficulty)}</span><span><b>登山口</b>${escapeHTML(p.trailhead||"資料待補")}</span></div><p><b>累積爬升／下降：</b>${Number.isFinite(p.ascentM)&&Number.isFinite(p.descentM)?`${p.ascentM} m／${p.descentM} m`:"資料待補"}</p>${routeItems}<a class="pixel-button" href="${associatedTrail?`#trail/${associatedTrail.id}`:"#trails"}">查看${associatedTrail?"對應":"互動"}山徑 →</a></section>
      </div>
    </div>
    ${sourceNote(`名錄來源：<a href="${p.source}" target="_blank" rel="noopener">目前資料來源頁面 ↗</a>。官方核對入口：<a href="https://maps.nlsc.gov.tw/" target="_blank" rel="noopener">國土測繪圖資服務雲 ↗</a>、<a href="https://hike.taiwan.gov.tw/web_map2.aspx" target="_blank" rel="noopener">登山路線圖資 ↗</a>。名錄值尚未逐筆完成官方覆核；地理座標、官方照片、山屋及完整路線數據未填入時均明確標示待補。`)}</section>`;
}

function renderForests() {
  main.innerHTML=`${banner("FOREST QUEST","國家森林遊樂區","用森林地圖尋找步道與自然教育場域。名錄依林業及自然保育署公開資訊整理；開放時間、票價、設施及最新公告都會變動，請點官方入口確認。")}
  <section class="page-shell">${sourceNote(`林業及自然保育署官方名錄頁及目前開放資料 API 均列 19 處；<a href="https://www.forest.gov.tw/Forest/area" target="_blank" rel="noopener">官方名錄頁 ↗</a> · <a href="https://recreation.forest.gov.tw/mis/api/BasicInfo/RA" target="_blank" rel="noopener">開放資料 JSON ↗</a>。開放資料說明頁仍標示 18 處，與現行清單數量不一致，已以逐筆 API 回應核對目前 19 筆。海拔範圍、步道圖、交通、開放時間與門票等細節仍須逐園區補充並以即時公告為準。`)}<div class="tool-row"><input id="forest-search" type="search" placeholder="搜尋園區或縣市…" aria-label="搜尋森林遊樂區"><span class="count-display">${forests.length} 處官方名錄</span></div><div class="place-grid" id="forest-grid"></div></section>`;
  const paint=()=>{const q=main.querySelector("#forest-search").value.trim();const list=forests.filter(f=>`${f.name}${f.county}`.includes(q));main.querySelector("#forest-grid").innerHTML=list.map(f=>`<a class="data-tile" href="#forest/${f.id}">${photoTile(imageSourceForSubject("forest",f.id,"forestIllustration"),`此園區圖片尚待製作：${f.name}`)}<span class="tile-number">FOREST AREA</span><h3>${escapeHTML(f.name)}</h3><p>${escapeHTML(f.county)} · ${escapeHTML(f.feature)}</p>${f.status==="待核對"?'<span class="pill pending">待官方核對</span>':''}</a>`).join("");};
  main.querySelector("#forest-search").addEventListener("input",paint);paint();
}
function renderForest(id){
  const f=forests.find(x=>x.id===id);if(!f){location.hash="forests";return;}
  const image=photoSourceBySubject("forest",f.id);
  const illustration=illustrationSourceBySubject("forestIllustration",f.id);
  const sceneUrl=image?.localPath||illustration?.localPath||f.illustrationPath||f.sceneUrl||`assets/forests/${f.id}.svg`;
  main.innerHTML=`<section class="detail-hero forest-hero"><img class="mountain-scene" src="${escapeHTML(sceneUrl)}" alt="${escapeHTML(f.name)}${image?"實景照片":"專屬原創像素風模擬圖，非實景照片"}"><div class="detail-hero-content"><div class="eyebrow">FOREST AREA / FIELD NOTES</div><h1>${escapeHTML(f.name)}</h1><p>${escapeHTML(f.county)}　／　${escapeHTML(f.feature)}</p><div class="detail-actions"><a class="pixel-button" target="_blank" rel="noopener" href="${escapeHTML(f.official)}">官方園區資訊 ↗</a><a class="pixel-button light" href="#forests">返回森林索引</a><a class="pixel-button light" href="#home">回到首頁</a></div></div><span class="scene-caption">${image?escapeHTML(image.caption):"山嶼漫遊原創像素風模擬圖，非實景照片"}</span></section><section class="page-shell"><div class="spec-grid"><div class="spec-item"><small>所在縣市</small><strong>${escapeHTML(f.county)}</strong></div><div class="spec-item"><small>園區特色</small><strong>${escapeHTML(f.feature)}</strong></div><div class="spec-item"><small>海拔範圍</small><strong>${f.elevationRangeM?`${f.elevationRangeM.min}–${f.elevationRangeM.max} m`:"待官方資料核對"}</strong></div>${Number.isFinite(f.referenceElevationM)?`<div class="spec-item"><small>官方頁面提及高度</small><strong>${f.referenceElevationM.toLocaleString()} m</strong></div>`:""}<div class="spec-item"><small>園區面積</small><strong>${f.area?`${f.area} ha`:"待官方資料核對"}</strong></div><div class="spec-item"><small>開放時間</small><strong>${escapeHTML(f.openingHours||"請查最新公告")}</strong></div><div class="spec-item"><small>門票資訊</small><strong>${escapeHTML(f.admission||"請查最新公告")}</strong></div><div class="spec-item"><small>代表植物／動物</small><strong>${escapeHTML([f.species,f.animals].filter(Boolean).join("／")||"資料待補")}</strong></div><div class="spec-item"><small>資料查核日</small><strong>${escapeHTML(f.lastChecked||f.directoryChecked||"待逐項查核")}</strong></div></div><div class="detail-columns"><div><div class="info-panel pixel-frame"><h2>森林生態與步道路線</h2><p>${escapeHTML(f.feature)}。代表植物、動物、步道名稱與里程資料待官方逐項確認。</p><p><b>步道清單：</b>${f.trails&&f.trails.length?f.trails.map(t=>`${escapeHTML(t.name)}（${t.lengthKm??"長度待補"} km；${escapeHTML(t.difficulty||"難度待補")}）`).join("、"):"資料待補"}</p><p class="helper-text">本頁像素場景為原創示意插畫，未使用或冒稱現地照片。</p></div></div><div><div class="info-panel pixel-frame"><h2>行前資訊</h2><ul><li>交通及接駁：${escapeHTML(f.transport||"請至官方網站確認")}。</li><li>開放時間、門票及設施：以當日公告為準。</li><li>最新公告：${f.announcementUrl?`<a href="${escapeHTML(f.announcementUrl)}" target="_blank" rel="noopener">查看官方公告 ↗</a>`:"請至園區官方頁面確認"}；本站不提供即時狀態。</li><li>森林遊樂區非單一海拔點；範圍未經核對前不放入高度圖。</li></ul></div></div></div>${sourceNote(`官方名錄及場域入口：<a href="${escapeHTML(f.official)}" target="_blank" rel="noopener">林業及自然保育署森林育樂場域 ↗</a>。${Number.isFinite(f.referenceElevationM)?`該官方頁提及園區所在高度約 ${f.referenceElevationM.toLocaleString()} 公尺；此非園區海拔範圍。`:"個別園區海拔範圍"}面積、步道與營運資訊仍待補。`)}</section>`;
  const photoPanel=document.createElement("section");
  photoPanel.className="info-panel pixel-frame";
  photoPanel.innerHTML=`<h2>${image?"園區實景照片":"園區專屬圖片"}</h2>${photoFigure(image||illustration)||`<div class="photo-pending" role="img" aria-label="此園區圖片尚待補充">此園區圖片尚待補充。</div>`}<p class="helper-text">未取得對應且授權可確認的實景照片時，使用本園區獨有的原創像素風模擬圖，不以其他園區影像代替。</p>`;
  main.querySelector(".spec-grid").insertAdjacentElement("afterend",photoPanel);
}
function renderConservation(){
  main.innerHTML=`${banner("CONSERVATION / ACCESS WITH CARE","台灣自然保護區域","依林業及自然保育署分類名錄整理自然保留區、野生動物保護區、野生動物重要棲息環境、自然保護區，以及國家公園與國家自然公園。保護區不是自由通行的遊憩景點，進入前務必確認個別主管機關的申請條件。")}
  <section class="page-shell"><div class="info-panel pixel-frame"><h2>重要：進入限制依區域而異</h2><p>自然保留區及其他保護區域不代表可以自由進入。不得在未取得必要許可時進入管制區域；以主管機關正式公告、法規及個案核准為準。</p><a class="pixel-button dark" href="https://pa.forest.gov.tw/" target="_blank" rel="noopener">查看官方保護區進入申請系統 ↗</a><p class="helper-text">本頁列出 ${conservation.length} 筆目前可辨識的保護區／國家公園名稱；設置範圍、生態細節及個別法規仍需依各官方公告核實。像素插畫僅為名稱及類型啟發的模擬圖，並非實景或地形資料。</p></div><div class="place-grid">${conservation.map(c=>`<a class="data-tile" href="#conservation/${c.id}">${photoTile(imageSourceForSubject("protectedArea",c.id,"protectedAreaIllustration"),`此保護區圖片尚待製作：${c.name}`)}<span class="tile-number">${escapeHTML(c.type)}</span><h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.area)} · 進入前確認許可</p></a>`).join("")}</div>${sourceNote(`官方名錄：<a href="https://www.forest.gov.tw/0004732" target="_blank" rel="noopener">棲地保育分類入口 ↗</a> · <a href="https://www.forest.gov.tw/total" target="_blank" rel="noopener">自然保護區域總表 ↗</a>。依最新分類頁列入 ${conservation.length} 筆名稱；官方總表頁面統計為 97 處，早於 pakaSan 賽夏自然保護區於 2026 年新增公告，現有分類頁數量需以主管機關更新為準。`)}</section>`;
}
function renderConservationDetail(id){
  const c=conservation.find(x=>x.id===id);if(!c){location.hash="conservation";return;}
  const image=photoSourceBySubject("protectedArea",c.id);
  const illustration=illustrationSourceBySubject("protectedAreaIllustration",c.id);
  const sceneUrl=image?.localPath||illustration?.localPath||c.illustrationPath;
  main.innerHTML=`<section class="detail-hero"><img class="mountain-scene" src="${escapeHTML(sceneUrl||"")}" alt="${escapeHTML(c.name)}${image?"實景照片":"專屬原創像素風模擬圖，非實景照片"}"><div class="detail-hero-content"><div class="eyebrow">CONSERVATION AREA</div><h1>${escapeHTML(c.name)}</h1><p>${escapeHTML(c.type)}　／　${escapeHTML(c.area)}</p><div class="detail-actions"><a class="pixel-button" href="${c.official}" target="_blank" rel="noopener">主管機關／官方入口 ↗</a><a class="pixel-button light" href="#conservation">返回保護區索引</a><a class="pixel-button light" href="#home">回到首頁</a></div></div><span class="scene-caption">${image?escapeHTML(image.caption):"山嶼漫遊原創像素風模擬圖，非實景照片"}</span></section><section class="page-shell">${photoFigure(image||illustration,"licensed-photo")}<div class="spec-grid"><div class="spec-item"><small>所在地區</small><strong>${escapeHTML(c.area)}</strong></div><div class="spec-item"><small>法定類型</small><strong>${escapeHTML(c.type)}</strong></div><div class="spec-item"><small>保護對象</small><strong>${escapeHTML(c.protectedObjects||"依個別設置公告核對")}</strong></div><div class="spec-item"><small>管理機關</small><strong>${escapeHTML(c.managementAgency||"依個別公告")}</strong></div><div class="spec-item"><small>進入限制</small><strong>${c.entryRestricted?"有限制；進入前須依個別公告確認":"依個別公告確認"}</strong></div><div class="spec-item"><small>是否需申請</small><strong>${escapeHTML(c.application||"依區域及活動查詢主管機關")}</strong></div><div class="spec-item"><small>相關法規／公告</small><strong>${escapeHTML(c.regulation||"依設置公告及主管法規待核對")}</strong></div><div class="spec-item"><small>資料查核日</small><strong>${escapeHTML(c.lastChecked||"待逐區查核")}</strong></div></div><div class="detail-columns"><section class="info-panel pixel-frame"><h2>保育目的與生態</h2><p>${escapeHTML(c.focus)}。此筆仍待逐區核對的地理範圍與保育對象，不由像素模擬圖推定。</p><p><b>主要植物：</b>${escapeHTML(c.plants||"資料待補")}　<b>主要動物：</b>${escapeHTML(c.animals||"資料待補")}</p><h3>開放與進入限制</h3><p>${escapeHTML(c.permit)}</p><p class="helper-text">上圖是依官方名稱與類型啟發的專屬原創插畫，不是實景照片或官方地形資料。</p></section><section class="info-panel pixel-frame"><h2>申請機關與注意事項</h2><p>依保護類型及實際地點，可能由國家公園管理處、林業及自然保育署或其他主管機關受理。請先確認區域邊界及活動性質。</p><a class="pixel-button dark" href="${c.official}" target="_blank" rel="noopener">前往官方入口 ↗</a><p class="helper-text">本網站非許可核發機關；不得將此頁視為核准、通行或即時開放通知。</p></section></div></section>`;
}

function renderTrails(routeId){
  const selected=trailData.find(t=>t.id===routeId)||trailData[0];
  main.innerHTML=`${banner("TRAIL QUEST / WAYPOINTS","互動山徑","每條路線有獨立頁面，節點依行進順序呈現。累積里程、單段距離及海拔分欄記錄；沒有可核對資料時清楚標示待補，不以插值或估算冒充實測。")}
  <section class="page-shell"><div class="tool-row"><label for="trail-select"><b>選擇路線</b></label><select id="trail-select">${trailData.map(t=>`<option value="${t.id}" ${selected.id===t.id?"selected":""}>${escapeHTML(t.title)}</option>`).join("")}</select><span class="pill pending">未核對的里程／高程標示為資料待補</span></div>
  <nav class="route-shortcuts" aria-label="各登山路線">${trailData.map(t=>`<a class="pixel-button ${selected.id===t.id?"":"light"}" href="#trail/${t.id}">${escapeHTML(t.title)} →</a>`).join("")}</nav>
  <div id="trail-content"></div>${sourceNote(`官方路線圖資查詢：<a href="https://hike.taiwan.gov.tw/web_map2.aspx" target="_blank" rel="noopener">臺灣登山申請一站式服務網－登山路線圖資</a>；狀態及申請以<a href="https://hike.taiwan.gov.tw/open.aspx" target="_blank" rel="noopener">官方路線開放資訊</a>為準。節點示意不可作為導航依據。`)}</section>`;
  const t=selected;
  const sceneLayout=trailSceneLayouts[t.id]||{image:"assets/images/trails/hehuanshan-bg.svg",positions:[]};
  const scenePositions=t.nodes.map((_,index)=>sceneLayout.positions[index]||[
    12+(index/(Math.max(1,t.nodes.length-1)))*76,
    80-(index/(Math.max(1,t.nodes.length-1)))*58
  ]);
  const routePath=scenePositions.map(([x,y],index)=>{
    if(index===0)return `M ${x*10} ${y*5.62}`;
    const [previousX,previousY]=scenePositions[index-1];
    const dx=x-previousX,dy=y-previousY;
    const controlX=(previousX+x)/2+dy*.12;
    const controlY=(previousY+y)/2-dx*.12;
    return `Q ${controlX*10} ${controlY*5.62} ${x*10} ${y*5.62}`;
  }).join(" ");
  const points=t.nodes.map((node,index)=>({node,index})).filter(point=>Number.isFinite(point.node.cumulativeKm)&&Number.isFinite(point.node.elevationM));
  const chartMaxKm=Number.isFinite(t.totalKm)?t.totalKm:(points.length?points[points.length-1].node.cumulativeKm:0);
  const chart=points.length>=2&&chartMaxKm>0?`<svg class="route-profile" viewBox="0 0 800 260" role="group" aria-label="${escapeHTML(t.title)}已核對節點的里程海拔剖面"><path class="profile-grid" d="M70 20V210H770M70 115H770M70 20H770"/><polyline points="${points.map(({node})=>`${70+node.cumulativeKm/chartMaxKm*700},${210-(node.elevationM/4000)*190}`).join(" ")}" fill="none" stroke="#315d42" stroke-width="5"/>${points.map(({node,index})=>`<circle class="profile-point" data-profile-node="${index}" cx="${70+node.cumulativeKm/chartMaxKm*700}" cy="${210-(node.elevationM/4000)*190}" r="7" fill="#f0bf58" stroke="#1b3027" stroke-width="3" tabindex="0" role="button" aria-label="${escapeHTML(node.name)}，累積 ${node.cumulativeKm} 公里，海拔 ${node.elevationM} 公尺"><title>${escapeHTML(node.name)} · ${node.cumulativeKm} km · ${node.elevationM} m</title></circle>`).join("")}<text x="390" y="250">${Number.isFinite(t.totalKm)?"距登山口累積里程":"已核實節點里程"}（km）</text><text x="8" y="18">海拔（m）</text></svg>`:`<div class="profile-pending"><b>路線剖面資料待補</b><p>目前未有至少兩個同時具備已核對累積里程及海拔的節點，故不繪製推測折線。已知節點資料會在下方分別列出。</p></div>`;
  main.querySelector("#trail-content").innerHTML=`<div class="section-heading"><div><div class="eyebrow">ROUTE FIELD LOG / ${escapeHTML(t.id.toUpperCase())}</div><h2>${escapeHTML(t.title)}</h2></div><p>${escapeHTML(t.authority)} · 相關山岳：<a href="#mountain/${(peaks.find(p=>p.name===t.peak)||peaks[0]).id}">${escapeHTML(t.peak)}</a><br>路線圖／節點比例僅依已核對資料呈現，非導航工具。</p></div>
  <div class="trail-summary"><div class="spec-item"><small>路線總里程</small><strong>${t.totalKm===null?"資料待補":`${t.totalKm} km`}</strong></div><div class="spec-item"><small>預估時間</small><strong>${t.duration||"資料待補"}</strong></div><div class="spec-item"><small>難度</small><strong>${t.difficulty||"資料待補"}</strong></div><div class="spec-item"><small>累積爬升／下降</small><strong>資料待補</strong></div></div>
  <p class="helper-text">里程、時間、難度及節點海拔只顯示已核對資料。地圖中的像素節點座標為視覺導覽配置，不代表實際地理座標或路段距離比例；未取得授權的實景照片會明確標示待補。</p>
  <div class="trail-board" role="region" aria-label="${escapeHTML(t.title)}像素路線示意，可水平滑動瀏覽">
    <div class="trail-map" style="--trail-scene:url('${escapeHTML(sceneLayout.image)}')">
      <img class="trail-scene" src="${escapeHTML(sceneLayout.image)}" alt="${escapeHTML(t.title)}專屬原創像素山岳場景，非實景照片">
      <div class="trail-cloud trail-cloud-one" aria-hidden="true"></div><div class="trail-cloud trail-cloud-two" aria-hidden="true"></div><span class="trail-bird" aria-hidden="true">⌁</span>
      <svg class="trail-route-overlay" viewBox="0 0 1000 562" preserveAspectRatio="none" aria-hidden="true">
        <path class="trail-route-shadow" d="${routePath}"/><path class="trail-route-line" d="${routePath}"/>
        ${scenePositions.map(([x,y])=>`<circle class="trail-route-stop" cx="${x*10}" cy="${y*5.62}" r="8"/>`).join("")}
      </svg>
      <span class="trail-scene-label trail-start-label">登山口</span>
      ${t.nodes.map((n,i)=>{const [x,y]=scenePositions[i];const nodePhoto=photoSourceById(n.photoSourceId);const nodePhotoPath=nodePhoto?.localPath||n.photo;return `<button class="trail-node" type="button" data-node="${i}" style="--node-x:${x}%;--node-y:${y}%" aria-expanded="${i===0}" aria-label="${escapeHTML(n.name)}；累積里程 ${n.cumulativeKm===null?"資料待補":n.cumulativeKm+" km"}；海拔 ${n.elevationM===null?"資料待補":n.elevationM+" m"}">
        <span class="node-marker" aria-hidden="true">${n.emoji}</span>
        <span class="node-card"><b class="node-label">${escapeHTML(n.name)}</b><span class="node-meta">累積 ${n.cumulativeKm===null?"待補":`${n.cumulativeKm} km`}<br>海拔 ${n.elevationM===null?"待補":`${n.elevationM.toLocaleString()} m`}</span></span>
        <span class="node-tooltip"><span class="node-tooltip-art" aria-hidden="true">${nodePhotoPath?`<img src="${escapeHTML(nodePhotoPath)}" alt="">`:n.emoji}</span><b>${escapeHTML(n.name)}</b><br>累積里程：${n.cumulativeKm===null?"資料待補":`${n.cumulativeKm} km`}<br>前段距離：${n.segmentKm===null?"資料待補":`${n.segmentKm} km`}<br>海拔：${n.elevationM===null?"資料待補":`${n.elevationM.toLocaleString()} m`}<br>${escapeHTML(n.note)}</span>
      </button>`;}).join("")}
    </div>
  </div>
  <section class="waypoint-detail info-panel pixel-frame" id="trail-node-detail" aria-live="polite"></section>
  <section class="info-panel pixel-frame"><h3>里程 × 海拔路線剖面</h3>${chart}<p class="helper-text">橫軸：距登山口累積里程（km）；縱軸：海拔（m）。僅使用有來源的節點資料，不推估中間高程。</p></section>
  <div class="trail-summary"><div class="spec-item"><small>山屋／休息點</small><strong>${t.nodes.filter(n=>/山屋|休息/.test(n.facility)).length?escapeHTML(t.nodes.filter(n=>/山屋|休息/.test(n.facility)).map(n=>n.name).join("、")):"資料待補"}</strong></div><div class="spec-item"><small>資料來源</small><strong><a href="${t.source}" target="_blank" rel="noopener">官方路線圖資入口 ↗</a></strong></div><div class="spec-item"><small>節點資料查核日</small><strong>${escapeHTML(t.sourceChecked||"待核對")}</strong></div><div class="spec-item"><small>節點照片</small><strong>${t.nodes.filter(n=>photoSourceById(n.photoSourceId)).length} / ${t.nodes.length} 個節點有已確認授權照片</strong></div></div>`;
  const detail=main.querySelector("#trail-node-detail");
  const selectNode=index=>{
    const n=t.nodes[index],previous=t.nodes[index-1],next=t.nodes[index+1];
    const photo=photoSourceById(n.photoSourceId);
    const photoPath=photo?.localPath||n.photo;
    main.querySelectorAll("[data-node]").forEach(button=>{const active=Number(button.dataset.node)===index;button.classList.toggle("is-active",active);button.setAttribute("aria-expanded",String(active));});
    detail.innerHTML=`<div class="waypoint-art" aria-hidden="${photo?"false":"true"}">${photoPath?`<img src="${escapeHTML(photoPath)}" alt="${escapeHTML(n.name)}">`:n.emoji}</div><div><div class="eyebrow">WAYPOINT ${String(index+1).padStart(2,"0")} / ${String(t.nodes.length).padStart(2,"0")}</div><h3>${escapeHTML(n.name)}</h3><div class="waypoint-facts"><span><b>距登山口累積里程</b>${n.cumulativeKm===null?"資料待補":`${n.cumulativeKm} km`}</span><span><b>與前一節點路段</b>${n.segmentKm===null?"資料待補":`${n.segmentKm} km`}</span><span><b>實際海拔</b>${n.elevationM===null?"資料待補":`${n.elevationM.toLocaleString()} m`}</span><span><b>上一節點</b>${previous?escapeHTML(previous.name):"起點"}</span><span><b>下一節點</b>${next?`${escapeHTML(next.name)}（${next.segmentKm===null?"距離待補":`${next.segmentKm} km`}）`:"已是最後節點"}</span><span><b>預估行走時間</b>${escapeHTML(n.walkTime||"資料待補")}</span><span><b>地形／景觀</b>${escapeHTML(n.terrain||n.note||"資料待補")}</span><span><b>設施／休息</b>${escapeHTML(n.facility)}</span><span><b>節點照片</b>${photoPath?`<img src="${escapeHTML(photoPath)}" alt="${escapeHTML(n.name)}">`:"尚無已確認授權的實景照片"}</span></div><p>${escapeHTML(n.note)}</p></div>`;
    if(photo){
      const art=detail.querySelector(".waypoint-art");
      art.removeAttribute("aria-hidden");
      art.innerHTML=`<img src="${escapeHTML(photo.localPath)}" alt="${escapeHTML(photo.caption)}" loading="lazy">`;
      detail.querySelector(".waypoint-facts").insertAdjacentHTML("beforebegin",photoFigure(photo));
    }
  };
  main.querySelectorAll("[data-node]").forEach(button=>button.addEventListener("click",()=>selectNode(Number(button.dataset.node))));
  main.querySelectorAll("[data-profile-node]").forEach(point=>{
    const activate=()=>selectNode(Number(point.dataset.profileNode));
    point.addEventListener("pointerenter",activate);
    point.addEventListener("focus",activate);
    point.addEventListener("click",activate);
  });
  selectNode(0);
  main.querySelector("#trail-select").addEventListener("change",event=>{location.hash=`trail/${event.currentTarget.value}`;});
}

function renderPermits(){
  main.innerHTML=`${banner("PERMIT QUEST / OFFICIAL LINKS","登山申請與入山證提醒中心","把申請流程拆成可理解的任務。本站僅提供資訊整合與官方入口導引；正式申請、身分驗證、繳費、進度查詢與許可核發均在主管機關系統完成。")}
  <section class="page-shell"><div class="info-panel pixel-frame"><div class="eyebrow">IMPORTANT</div><h2>此平台不會代替政府完成申請</h2><p>申請需求依山岳、路線、進出區域、日期及最新公告而異。未知或未確認的路線一律顯示「請至主管機關確認」，不會假設必須或不必申請。</p><a class="pixel-button dark" href="https://hike.taiwan.gov.tw/" target="_blank" rel="noopener">開啟臺灣登山申請一站式服務網 ↗</a></div>
    <div class="section-heading"><div><div class="eyebrow">APPLICATION TYPES</div><h2>申請資訊分類</h2></div><p>官方一站式服務整合國家公園登山申請、林業及自然保育署山屋／營地與保護區、警政署入山申請等服務。</p></div><div class="place-grid">${permitCategories.map((c,i)=>`<article class="info-panel pixel-frame"><span class="tile-number">SERVICE 0${i+1}</span><h3>${c[0]}</h3><p><b>主管機關：</b>${c[1]}</p><p>${c[2]}</p><a href="https://hike.taiwan.gov.tw/" target="_blank" rel="noopener">官方服務入口 ↗</a></article>`).join("")}</div>
    <section class="info-panel pixel-frame"><div class="eyebrow">ROUTE REQUIREMENTS</div><h2>依路線查看申請資訊</h2><p>只列出已可確認的申請方向；其餘項目請直接查主管機關，不把未知規定猜成需要或不需要。</p><div class="form-field"><label for="permit-route-select">選擇山岳／路線</label><select id="permit-route-select">${[...new Set([...trailData.map(t=>t.title),...peaks.map(p=>p.name)])].map(x=>`<option>${escapeHTML(x)}</option>`).join("")}</select></div><div id="permit-route-info" class="source-note" aria-live="polite" style="margin-top:1rem"></div></section>
    <section class="info-panel pixel-frame"><div class="eyebrow">PLAN YOUR TRIP</div><h2>建立我的行程提醒</h2><p>只在本機瀏覽器保存行程備忘，不會送交主管機關，也不代表申請已完成。</p><form id="reminder-form" class="permit-form"><div class="form-field"><label for="reminder-route">山岳／路線</label><select id="reminder-route" required>${[...new Set([...peaks.map(p=>p.name),...trailData.map(t=>t.title)])].map(x=>`<option>${escapeHTML(x)}</option>`).join("")}</select></div><div class="form-field"><label for="reminder-date">預定登山日期</label><input id="reminder-date" type="date" required></div><div class="form-field"><label for="reminder-status">申請進度（自我備忘）</label><select id="reminder-status"><option>尚未確認需求</option><option>待至官方網站申請</option><option>已於官方系統送件（自行記錄）</option><option>已於官方系統確認結果（自行記錄）</option></select></div><div><button class="pixel-button" type="submit">儲存本機提醒</button></div></form><div class="reminder-list" id="reminder-list"></div></section>
    <div class="section-heading"><div><div class="eyebrow">MISSION FLOW</div><h2>出發前的九個任務</h2></div><p>每一步都以官方系統提供的實際規定為準。</p></div><div class="permit-steps">${steps.map(x=>`<article class="permit-step"><b>${x.split("。")[0]}</b><p>${x.split("。").slice(1).join("。")}</p></article>`).join("")}</div>
    <section class="info-panel pixel-frame"><h2>官方服務入口</h2><div class="place-grid">${[
      ["線上申請","https://hike.taiwan.gov.tw/apply_1.aspx"],["草稿編輯","https://hike.taiwan.gov.tw/apply_2_1.aspx"],["申請進度、異動與取消","https://hike.taiwan.gov.tw/applySearch.aspx"],["國家公園繳費／退費","https://hike.taiwan.gov.tw/applySearch.aspx"],["路線開放狀態","https://hike.taiwan.gov.tw/open.aspx"],["可申請路線及路線圖資","https://hike.taiwan.gov.tw/web_map2.aspx"],["單日往返申請查詢","https://hike.taiwan.gov.tw/bed_7.aspx"],["宿營地與床位查詢","https://hike.taiwan.gov.tw/bed_0.aspx"],["國家公園出園回報","https://hike.taiwan.gov.tw/apply_6.aspx"],["天候資訊","https://hike.taiwan.gov.tw/information_2.aspx"],["自然保留區公告","https://pa.forest.gov.tw/#announcement"]
    ].map(x=>`<a class="data-tile" href="${x[1]}" target="_blank" rel="noopener"><span class="tile-number">OFFICIAL SERVICE</span><h3>${x[0]} ↗</h3></a>`).join("")}</div></section>
    ${sourceNote(`服務範圍與機關依<a href="https://hike.taiwan.gov.tw/" target="_blank" rel="noopener">臺灣登山申請一站式服務網</a>當前公開頁面整理。該網站說明其提供統一入口，再由各機關個別審核；申請名額、開放路線、天候與審核結果均應直接查官方服務。`)}</section>`;
  const form=main.querySelector("#reminder-form");
  const routeSelect=main.querySelector("#permit-route-select");
  const paintRouteInfo=()=>{
    const name=routeSelect.value;
    const trail=trailData.find(t=>t.title===name);
    const peak=peaks.find(p=>p.name===name);
    let authority="請至實際路線主管機關確認";
    let requirement="目前未能核實此山岳或路線的申請條件；請至主管機關確認，不以本網站內容推測。";
    let url="https://hike.taiwan.gov.tw/";
    if(trail?.id==="yushan"){authority="玉山國家公園";requirement="此路線涉及玉山國家公園登山入園服務。其他入山許可、山屋與當日規定請依日期向主管機關確認。";url="https://hike.taiwan.gov.tw/apply_1.aspx";}
    else if(trail?.id==="snow"){authority="雪霸國家公園";requirement="此路線涉及雪霸國家公園登山入園服務。其他許可、山屋與雪季規定請依日期向主管機關確認。";url="https://hike.taiwan.gov.tw/apply_1.aspx";}
    else if(trail?.id==="jiaming"){authority="林業及自然保育署相關管理單位";requirement="山屋或營地名額可能須申請；其他路線、保護區及住宿規定依行程與日期確認。";url="https://hike.taiwan.gov.tw/bed_0.aspx";}
    else if(peak?.name==="玉山"){authority="玉山國家公園";requirement="依行程確認玉山國家公園入園申請與相關規定；本網站不判定是否已取得許可。";url="https://hike.taiwan.gov.tw/apply_1.aspx";}
    else if(peak?.name==="雪山"){authority="雪霸國家公園";requirement="依行程確認雪霸國家公園入園申請與相關規定；本網站不判定是否已取得許可。";url="https://hike.taiwan.gov.tw/apply_1.aspx";}
    else if(peak?.application && peak.application!=="請至主管機關確認"){authority=peak.name==="玉山"?"玉山國家公園":"雪霸國家公園";requirement=peak.application;url="https://hike.taiwan.gov.tw/apply_1.aspx";}
    main.querySelector("#permit-route-info").innerHTML=`<b>主管機關：</b>${escapeHTML(authority)}<br><b>申請需求：</b>${escapeHTML(requirement)}<br><b>提醒：</b>正式申請、進度、繳費及核准結果一律以官方系統為準。<br><a href="${url}" target="_blank" rel="noopener">前往官方申請／查詢入口 ↗</a>`;
  };
  routeSelect.addEventListener("change",paintRouteInfo);
  paintRouteInfo();
  const paintReminders=()=>{const data=localRead("mountainReminders",[]);main.querySelector("#reminder-list").innerHTML=data.length?data.map((r,i)=>`<article class="reminder-item"><div><b>${escapeHTML(r.route)}</b><p>${escapeHTML(r.date)}　／　${escapeHTML(r.status)}</p><small>需求：請至主管機關確認 · 此為本機備忘，不是申請狀態</small></div><button class="pixel-button light" data-delete-reminder="${i}" aria-label="刪除${escapeHTML(r.route)}提醒">移除</button></article>`).join(""):`<p class="helper-text">尚無本機行程提醒。</p>`;main.querySelectorAll("[data-delete-reminder]").forEach(b=>b.onclick=()=>{const a=localRead("mountainReminders",[]);a.splice(Number(b.dataset.deleteReminder),1);if(localWrite("mountainReminders",a))paintReminders();});};
  form.addEventListener("submit",e=>{e.preventDefault();const a=localRead("mountainReminders",[]);a.push({route:form.querySelector("#reminder-route").value,date:form.querySelector("#reminder-date").value,status:form.querySelector("#reminder-status").value});if(localWrite("mountainReminders",a)){form.reset();paintReminders();}});
  paintReminders();
}

function renderSafety(){
  const saved=localRead("safetyChecklist",[]);
  main.innerHTML=`${banner("SAFETY KIT / BEFORE YOU GO","登山安全與行前準備","每一次安全登山都從保守規劃開始。天氣、路況、步道開放與救援條件都會變動；以中央氣象署、主管機關及現地公告為準。")}
  <section class="page-shell"><div class="info-panel pixel-frame"><h2>互動裝備背包</h2><p>點選裝備圖示查看說明；裝備清單需依季節、路線、天候和個人需求調整。</p><div class="pack-grid">${gear.map((g,i)=>`<button class="gear-button" data-gear="${i}" aria-label="查看${g[1]}說明">${g[0]}<span>${g[1]}</span></button>`).join("")}</div></div>
  <section class="info-panel pixel-frame"><div class="eyebrow">CHECKPOINT</div><h2>我的出發前檢查清單</h2><p>勾選狀態儲存在此瀏覽器，可隨時清除或重新勾選。</p><div class="checklist">${checkItems.map((x,i)=>`<label class="check-item"><input type="checkbox" data-check="${i}" ${saved.includes(i)?"checked":""}><span>${x}</span></label>`).join("")}</div><button class="pixel-button light" id="clear-checklist" style="margin-top:1rem">清除勾選</button></section>
  <div class="detail-columns"><section class="info-panel pixel-frame"><h2>高山症與行程原則</h2><ul><li>循序適應高度，留意頭痛、噁心、疲倦等不適；嚴重或惡化時應停止上升並及早下撤、求助。</li><li>依隊員能力規劃保守行程，預留天候及撤退時間，不勉強登頂。</li><li>行前向留守人員交代路線、隊員、交通、預計返程與逾時應變計畫。</li><li>勿單獨行動，依路線規定申請並遵守步道分級與管制。</li></ul></section><section class="info-panel pixel-frame"><h2>公告與緊急資訊</h2><ul class="notice-list"><li><b>路線開放：</b>請查官方登山申請一站式服務網，狀態可能變更。</li><li><b>天候與警特報：</b>請查中央氣象署各地預報及警特報。</li><li><b>緊急聯絡：</b>臺灣緊急電話 119；山域事故請立即通報並依接線人員指示。</li><li><b>事故資訊：</b>請以主管機關或消防機關正式公開資訊為準。</li></ul><div class="detail-actions"><a class="pixel-button dark" href="https://hike.taiwan.gov.tw/open.aspx" target="_blank" rel="noopener">路線開放狀態 ↗</a><a class="pixel-button light" href="https://www.cwa.gov.tw/V8/C/P/Warning/FIFOWS.html" target="_blank" rel="noopener">天氣警特報 ↗</a></div></section></div></section>`;
  main.querySelectorAll("[data-gear]").forEach(b=>b.onclick=()=>{const g=gear[Number(b.dataset.gear)];showDialog(`${g[0]} ${g[1]}`,`<p>${g[2]}</p><p class="helper-text">依路線、季節與個人狀況調整；無法以通用清單取代專業訓練或主管機關規範。</p>`);});
  main.querySelectorAll("[data-check]").forEach(b=>b.onchange=()=>{const next=[...main.querySelectorAll("[data-check]:checked")].map(x=>Number(x.dataset.check));localWrite("safetyChecklist",next);});
  main.querySelector("#clear-checklist").onclick=()=>{if(localWrite("safetyChecklist",[]))main.querySelectorAll("[data-check]").forEach(x=>x.checked=false);};
}

function renderPassport(){
  const stamps=localRead("passportPeaks",[]);
  main.innerHTML=`${banner("MY MOUNTAIN PASSPORT / LOCAL SAVE","我的登山護照","把完成過的探索記錄留在自己的裝置。護照不作為登頂證明、申請資格或官方紀錄；資料不會上傳。")}
  <section class="page-shell"><div class="passport-card pixel-frame"><div class="eyebrow">ISLAND TRAIL QUEST / EXPLORER CARD</div><h2>山嶼漫遊者</h2><p>百岳探索紀錄：<b id="passport-count">${stamps.length}</b> / 100</p><div class="passport-stamps">${peaks.slice(0,Math.max(5,Math.min(12,stamps.length+3))).map(p=>`<span class="stamp ${stamps.includes(p.id)?"":"locked"}" data-stamp="${p.id}" aria-label="${stamps.includes(p.id)?"已加入":"尚未加入"}${escapeHTML(p.name)}探索記錄" role="img">${stamps.includes(p.id)?"✓":"·"}<br>${escapeHTML(p.name)}</span>`).join("")}</div><p class="helper-text">完成紀念牆的照片、插釘與蓋章流程後，山岳才會加入護照。這是個人自述，不代表登頂已獲官方驗證。</p></div>
  <div class="info-panel pixel-frame"><h2>探索徽章</h2><div class="badge-row">${[
    ["🌱","初見山徑","瀏覽山岳資料庫"],["🧭","島嶼探路者","完成一項行前檢查"],["🏔️","百岳收藏家","登頂紀錄僅作個人備忘"]
  ].map((x,i)=>`<div class="badge"><span style="font-size:1.6rem">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p><span class="pill ${i===0?"":"pending"}">${i===0?"探索中":"尚未解鎖"}</span></div>`).join("")}</div></div><div id="passport-wall-slot"></div><button id="clear-passport" class="pixel-button light">清除本機護照與紀念照</button></section>`;
  const updatePassportStamps=ids=>{
    const saved=new Set(ids);
    const count=main.querySelector("#passport-count");
    if(count)count.textContent=String(saved.size);
    main.querySelectorAll("[data-stamp]").forEach(item=>{
      const completed=saved.has(item.dataset.stamp);
      item.classList.toggle("locked",!completed);
      item.textContent=`${completed?"✓":"·"}\n${peaks.find(peak=>peak.id===item.dataset.stamp)?.name||""}`;
      item.setAttribute("aria-label",`${completed?"已加入":"尚未加入"}${peaks.find(peak=>peak.id===item.dataset.stamp)?.name||"山岳"}探索記錄`);
    });
  };
  const syncWallProgress=records=>{
    const wallIds=[...new Set(records.filter(record=>record.isStamped).map(record=>record.mountainId))];
    const priorWallIds=localRead("passportWallPeaks",[]);
    const existingIds=localRead("passportPeaks",[]);
    const legacyIds=existingIds.filter(id=>!priorWallIds.includes(id));
    const combinedIds=[...new Set([...legacyIds,...wallIds])];
    if(JSON.stringify(priorWallIds)!==JSON.stringify(wallIds))localWrite("passportWallPeaks",wallIds);
    if(JSON.stringify(existingIds)!==JSON.stringify(combinedIds))localWrite("passportPeaks",combinedIds);
    updatePassportStamps(combinedIds);
  };
  const wallSlot=main.querySelector("#passport-wall-slot");
  if(window.SummitPassportWall)wallSlot.append(window.SummitPassportWall.createSection({peaks,onRecordsChanged:syncWallProgress}));
  else wallSlot.textContent="紀念牆模組載入失敗，請重新整理頁面。";
  main.querySelector("#clear-passport").onclick=async()=>{
    if(!window.confirm("確定清除本機護照、全部登頂紀念照及其記錄？此操作無法復原。"))return;
    try{
      await window.SummitPassportStorage.clear();
      const clearedPassport=localWrite("passportPeaks",[]);
      const clearedWall=localWrite("passportWallPeaks",[]);
      if(clearedPassport&&clearedWall)renderPassport();
    }catch(error){showDialog("無法清除本機資料",escapeHTML(error.message||"IndexedDB 儲存空間無法使用。"));}
  };
}

function renderImageCredits(){
  const verifiedPhotos=imageSources.filter(item=>item.assetType!=="illustration"&&item.authorizationStatus==="confirmed"&&item.publicDisplayAllowed===true&&item.localPath);
  const illustrations=imageSources.filter(item=>item.assetType==="illustration"&&item.localPath);
  const mountainArt=illustrations.filter(item=>item.subjectType==="mountainIllustration");
  const forestArt=illustrations.filter(item=>item.subjectType==="forestIllustration");
  const protectedArt=illustrations.filter(item=>item.subjectType==="protectedAreaIllustration");
  const pendingAuthorization=imageSources.filter(item=>item.authorizationStatus==="pending-permission");
  const coveredPeaks=new Set(verifiedPhotos.filter(item=>item.subjectType==="mountain").map(item=>item.subjectId));
  const coveredForests=new Set(verifiedPhotos.filter(item=>item.subjectType==="forest").map(item=>item.subjectId));
  const coveredProtectedAreas=new Set(verifiedPhotos.filter(item=>item.subjectType==="protectedArea").map(item=>item.subjectId));
  const coveredTrailNodes=new Set(verifiedPhotos.filter(item=>item.subjectType==="trailNode").map(item=>item.subjectId));
  const pendingPeaks=peaks.filter(item=>!coveredPeaks.has(item.id));
  const pendingForests=forests.filter(item=>!coveredForests.has(item.id));
  const pendingProtectedAreas=conservation.filter(item=>!coveredProtectedAreas.has(item.id));
  const trailNodes=trailData.flatMap(trail=>trail.nodes.map(node=>({trailId:trail.id,trailTitle:trail.title,name:node.name,subjectId:`${trail.id}:${node.name}`})));
  const pendingTrailNodes=trailNodes.filter(item=>!coveredTrailNodes.has(item.subjectId));
  const coveredTrailRoutes=new Set(trailNodes.filter(item=>coveredTrailNodes.has(item.subjectId)).map(item=>item.trailId));
  const contextualPhotos=verifiedPhotos.filter(item=>item.subjectType==="ecology"||item.subjectType==="landscape").length;
  const listItems=items=>items.length?items.map(item=>`<li>${escapeHTML(item)}</li>`).join(""):"<li>目前沒有待補項目。</li>";
  const photoStatusForPeak=item=>pendingAuthorization.some(source=>source.subjectId===item.id)?"官方候選照片待授權；未下載或展示":"尚無此山岳對應且授權可確認的實景照片";
  main.innerHTML=`${banner("IMAGE SOURCES / LICENSE LOG","圖片來源與素材授權","本頁列出網站實際使用的本地實景照片、授權條件與待補報告。沒有明確授權或無法確認拍攝地點的照片不會上線；像素插畫會清楚標示為非實景。")}
  <section class="page-shell">
    <div class="info-panel pixel-frame"><h2>圖片使用與授權核對原則</h2><ul><li>只把明確採用 CC 授權、允許網站公開展示的本地照片列為已完成；政府頁面可瀏覽或標示「可借閱」不等於可轉載。</li><li>每筆素材記錄原始作品頁、作者、提供平台／機關、授權方式、公開展示、修改與署名條件。</li><li>專案原有照片的實際取得日期未留存，因此誠實標記「未記錄」；不以檔案時間推定下載日期。</li><li>未取得授權的景點不會用其他山岳、園區或物種照片代替；像素插畫只作示意，不是實景證據。</li></ul><p class="helper-text">已確認 ${verifiedPhotos.length} 張可公開展示的本地實景照片，其中百岳 ${coveredPeaks.size} 座、森林遊樂區 ${coveredForests.size} 處、保護區 ${coveredProtectedAreas.size} 處、山徑節點 ${coveredTrailNodes.size} 個；另有百岳專屬插畫 ${mountainArt.length} 張、森林遊樂區 ${forestArt.length} 張、保護區域專屬插畫 ${protectedArt.length} 張。生態／地區素材 ${contextualPhotos} 張不作為其他場域的替代照。</p></div>
    <div class="section-heading"><div><div class="eyebrow">LICENSED PHOTOGRAPHS</div><h2>已核對並存於本地的實景素材</h2></div><p>${verifiedPhotos.length} 張；本地使用，未依賴外部圖片連結載入。</p></div>
    <div class="place-grid image-source-grid">${verifiedPhotos.map(item=>`<article class="info-panel pixel-frame">${photoFigure(item,item.subjectType==="ecology"?"licensed-photo botanical-photo":"licensed-photo")}<p><b>對應內容：</b>${escapeHTML(item.relatedPlace||item.caption)}</p><p><b>原始圖片：</b><a href="${escapeHTML(item.sourcePage)}" target="_blank" rel="noopener">查看原始圖片頁 ↗</a></p><p><b>提供機關：</b>${escapeHTML(item.providingAgency||"非政府機關；由個人作者透過作品平台提供")}</p><p><b>授權核對：</b>${escapeHTML(item.license)} · 網站公開展示${item.publicDisplayAllowed?"允許":"未確認"} · 裁切／修改${item.modificationsAllowed?"允許":"未確認"} · 署名${item.attributionRequired?"需要":"不需要"}</p><p><b>取得日期：</b>${escapeHTML(item.acquiredOn||"原始日期未記錄")}　<b>查核：</b>${escapeHTML(item.verifiedOn)}</p><p><b>修改方式：</b>${escapeHTML(item.modificationDetails||item.changes)}</p></article>`).join("")}</div>
    <div class="section-heading"><div><div class="eyebrow">ORIGINAL PIXEL ART</div><h2>逐項專屬像素模擬圖</h2></div><p>每個項目使用獨立本地圖檔；所有插畫均明確標示為非實景照片。</p></div>
    <div class="info-panel pixel-frame"><p>目前登錄 ${illustrations.length} 個專案本地 SVG 像素插畫檔：百岳 ${mountainArt.length} 張、森林遊樂區 ${forestArt.length} 張、保護區資料項目 ${protectedArt.length} 張，另含山徑節點插畫。插畫不計入實景照片數。</p><details><summary>展開插畫檔案與對應項目</summary><ul>${illustrations.map(item=>`<li>${escapeHTML(item.relatedPlace)} — ${escapeHTML(item.localPath)}；${escapeHTML(item.license)}</li>`).join("")}</ul></details></div>
    <div class="section-heading"><div><div class="eyebrow">PERMISSION REQUIRED</div><h2>待取得授權</h2></div><p>${pendingAuthorization.length} 筆官方候選素材；未下載、未展示，權限未知前不使用。</p></div>
    <div class="place-grid">${pendingAuthorization.map(item=>`<article class="info-panel pixel-frame"><h3>${escapeHTML(item.imageName||item.title)}</h3><p><b>對應地點：</b>${escapeHTML(item.relatedPlace||"未確認")}</p><p><b>攝影者：</b>${escapeHTML(item.photographer||"官方頁未列出")}</p><p><b>提供機關：</b>${escapeHTML(item.providingAgency||item.sourcePlatform)}</p><p><b>權利狀態：</b>${escapeHTML(item.license)}；網站公開展示、裁切／修改與署名條件均待權利人確認。</p><p><b>取得／修改：</b>${escapeHTML(item.changes)}</p><a href="${escapeHTML(item.sourcePage)}" target="_blank" rel="noopener">查看官方原始圖片頁 ↗</a></article>`).join("")||`<p class="empty-state">目前沒有待取得授權的官方候選素材。</p>`}</div>
    <div class="section-heading"><div><div class="eyebrow">COMPLETION REPORT / 2026-12-28</div><h2>圖片補齊報告</h2></div><p>照片與專屬插畫分開計數；待補清單依目前資料檔逐筆即時計算，實景照必須精確對應並確認授權。</p></div>
    <div class="photo-coverage-grid">
      <div class="info-panel pixel-frame"><h3>台灣百岳</h3><p>已核可實景照片 ${coveredPeaks.size} / ${peaks.length}；專屬像素模擬圖 ${mountainArt.length} 張；待補實景照片 ${pendingPeaks.length} 座。</p><details><summary>查看待補實景照片山岳清單</summary><ul>${pendingPeaks.map(item=>`<li>${escapeHTML(item.name)} — ${escapeHTML(photoStatusForPeak(item))}</li>`).join("")}</ul></details></div>
      <div class="info-panel pixel-frame"><h3>森林遊樂區</h3><p>已核可實景照片 ${coveredForests.size} / ${forests.length}；專屬像素模擬圖 ${forestArt.length} 張；待補實景照片 ${pendingForests.length} 處。</p><details><summary>查看待補實景照片園區清單</summary><ul>${listItems(pendingForests.map(item=>`${item.name} — 尚無此園區對應且授權可確認的實景照片`))}</ul></details></div>
      <div class="info-panel pixel-frame"><h3>自然保護區域與國家公園</h3><p>已核可實景照片 ${coveredProtectedAreas.size} / ${conservation.length}；專屬像素模擬圖 ${protectedArt.length} 張；待補實景照片 ${pendingProtectedAreas.length} 筆。</p><details><summary>查看待補實景照片項目清單</summary><ul>${listItems(pendingProtectedAreas.map(item=>`${item.name} — 尚無此區對應且授權可確認的實景照片`))}</ul></details><p class="helper-text">名錄名稱依主管機關分類頁整理；設置範圍、管理機關、法規及個別保育對象仍須逐區核實。</p></div>
      <div class="info-panel pixel-frame"><h3>互動山徑節點</h3><p>已完成 ${coveredTrailNodes.size} / ${trailNodes.length} 個節點、${coveredTrailRoutes.size} / ${trailData.length} 條路線含有授權節點照；待補 ${pendingTrailNodes.length} 個節點。</p><details><summary>查看待補節點清單</summary><ul>${listItems(pendingTrailNodes.map(item=>`${item.trailTitle}／${item.name} — 對應節點照片待授權或待尋找`))}</ul></details></div>
    </div>
    ${sourceNote(`圖片來源與授權資料：<a href="data/image-sources.json" target="_blank" rel="noopener">data/image-sources.json</a>。此報告不把像素插畫計入實景照片完成數；未找到合法授權照片的項目維持待補。`)}
  </section>`;
}

function render(){
  const route=decodeURIComponent(location.hash.slice(1)||"home").split("/");
  const page=route[0];
  const navPage=({mountain:"peaks",forest:"forests",trail:"trails"})[page]||page;
  document.querySelectorAll(".main-nav a").forEach(a=>{if(a.dataset.nav===navPage)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded","false");
  window.scrollTo(0,0);
  switch(page){
    case "home": renderHome();break;
    case "elevation": renderElevation();break;
    case "peaks": renderPeaks();break;
    case "mountain": renderMountain(route[1]);break;
    case "forests": renderForests();break;
    case "forest": renderForest(route[1]);break;
    case "conservation": route[1]?renderConservationDetail(route[1]):renderConservation();break;
    case "trails": renderTrails();break;
    case "trail": renderTrails(route[1]);break;
    case "permits": renderPermits();break;
    case "safety": renderSafety();break;
    case "passport": renderPassport();break;
    case "image-credits": renderImageCredits();break;
    default: location.hash="home";
  }
}
window.addEventListener("hashchange",render);
document.querySelector(".menu-toggle").addEventListener("click",event=>{const nav=document.querySelector(".main-nav"),open=nav.classList.toggle("open");event.currentTarget.setAttribute("aria-expanded",String(open));});
render();

async function loadStructuredData(){
  const status=document.querySelector("#data-status");
  const sources=[
    ["data/mountains.json",value=>{if(!Array.isArray(value)||value.length!==100)throw new Error("百岳資料必須包含 100 筆");peaks=value;}],
    ["data/forests.json",value=>{if(!Array.isArray(value)||value.length===0)throw new Error("森林遊樂區資料格式不正確");forests=value;}],
    ["data/protected-areas.json",value=>{if(!Array.isArray(value)||value.length===0)throw new Error("保護區資料格式不正確");conservation=value;}],
    ["data/trails.json",value=>{if(!Array.isArray(value)||value.length===0)throw new Error("登山路線資料格式不正確");trailData=value;}],
    ["data/image-sources.json",value=>{if(!Array.isArray(value))throw new Error("圖片來源資料格式不正確");imageSources=value;}],
    ["data/elevation.json",value=>{if(!Array.isArray(value)||value.length===0)throw new Error("海拔高度帶資料格式不正確");elevationBands=value;}]
  ];
  const failures=[];
  await Promise.all(sources.map(async([path,apply])=>{
    try{
      const response=await fetch(path,{cache:"no-cache"});
      if(!response.ok)throw new Error(`HTTP ${response.status}`);
      const value=await response.json();
      apply(value);
    }catch(error){
      console.error(`無法載入 ${path}`,error);
      failures.push(path);
    }
  }));
  if(failures.length){
    status.hidden=false;
    status.textContent=`資料檔載入失敗：${failures.join("、")}。目前顯示程式內建預覽資料；請以 HTTP 伺服器開啟網站，並核對資料檔是否存在。`;
  }else{
    status.hidden=true;
  }
  render();
}
loadStructuredData();
