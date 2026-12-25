// 사이트 공용: 상단(로고·햄버거·커버 띠), 사이드 메뉴, Contact·푸터, 맨 위로 버튼
(()=>{
// 언어: 직접 고른 값 → 브라우저 언어(한국어면 ko, 아니면 en). 검색 로봇은 ko
let lang=null;try{lang=localStorage.getItem("leto-lang")}catch(e){}
if(lang!=="ko"&&lang!=="en")lang=/bot|crawl|spider|yeti|daum/i.test(navigator.userAgent)||/^ko\b/i.test((navigator.languages&&navigator.languages[0])||navigator.language||"ko")?"ko":"en";
const EN=lang==="en",L=(k,e)=>EN?e:k;
document.documentElement.lang=lang;
const MENU=[["Works","/"],["Journal","/journal/"],["Resources","/resources/"]];
const path=location.pathname.replace(/index\.html$/,"");
const isCur=h=>h==="/"?path==="/":path.startsWith(h);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const KAKAO="https://open.kakao.com/o/shlgVZ1d",IG1="https://www.instagram.com/gahhyun_/",IG2="https://www.instagram.com/letomakesmusic/";
const LOGO=`<svg class="logo" viewBox="831 1122 1341 750" role="img" aria-label="LETO"><g fill="currentColor"><g class="lt"><g class="eq"><path d="M1114.1 1762.4C1113.6 1761.6 1113.1 1760.8 1112.5 1759.8C1108.8 1754.1 1102.4 1748 1096.8 1744.3C1091.1 1740.5 1084.2 1738.3 1076.2 1737.2C1062.3 1734.7 1046.9 1730.2 1034.3 1726.1C1022.3 1722.1 987.5 1705.1 958.3 1684.2C955.5 1682.9 953.4 1681.1 951.6 1679.2C902.9 1650.7 863.7 1618 835.3 1590.4C835.2 1598.7 835.2 1606.7 835.2 1614.3C888.4 1666.2 983.8 1739.5 1114.1 1762.4"/><path d="M835.7 1539.4C861.4 1566.1 897.8 1599.2 943.8 1628.9C943.8 1620.9 943.9 1611.6 944 1601.2C899.5 1572.6 862.9 1541.4 835.9 1515.3C835.8 1523.4 835.8 1531.4 835.7 1539.4"/><path d="M944 1661.5C943.9 1660 943.8 1658.5 943.8 1656.8C943.7 1654.4 943.7 1648.8 943.7 1641C898.7 1612.8 862.3 1581.4 835.6 1554.8C835.5 1561.6 835.5 1568.2 835.4 1574.8C861.3 1600.8 897.9 1632.7 944 1661.5"/><path d="M835.2 1671.7C835.3 1682.3 835.5 1689.2 835.8 1691.1C838.3 1706.3 842.3 1720.3 847.7 1732.9C853.1 1745.5 870 1756.1 880 1765.1C892.8 1776.7 909.1 1785.1 923.4 1794.1C942.7 1806.3 958.3 1812 974.4 1819.3C990.5 1826.6 1005 1832.1 1021.9 1837.1C1038.8 1842.2 1094.3 1856.5 1112.4 1833.1C1116.4 1827.9 1118.6 1821.4 1120.1 1814.6C1120.6 1812.3 1120.9 1809.8 1121.2 1807.3C978.5 1786.8 878 1710.4 835.2 1671.7"/><path d="M1122.1 1793.9C1121.9 1787.6 1121 1781.2 1119.3 1774.8C988.9 1753.8 891.9 1683.1 835.1 1629.7C835.1 1639.6 835.1 1648.5 835.1 1656.4C871.3 1690.7 973 1774.4 1122 1796C1122 1795.3 1122.1 1794.6 1122.1 1793.9"/><path d="M836.1 1499.8C862.1 1525.7 898.7 1558 944.1 1587.9C944.9 1497.9 946.5 1349.1 946.2 1312C945.3 1220.6 889.1 1234.5 883 1234.8C877.5 1235 863.5 1240.4 857.3 1245.4C840 1259.7 837.7 1287.8 837.9 1298.9C838.2 1308.8 837 1405.1 836.1 1499.8"/></g></g><g class="lt"><g class="eq"><path d="M1131.4 1679L1131.4 1702.1C1173.5 1708.7 1219.9 1709.8 1270.1 1702.3C1270.4 1695.6 1270.6 1689.6 1270.9 1684C1253.6 1686.1 1236.7 1687.2 1220.1 1687.4C1189.3 1687.6 1159.7 1684.5 1131.4 1679"/><path d="M1206.3 1718.7C1180.2 1718.9 1155.3 1716.8 1131.3 1713L1131.3 1732.3C1220.1 1745.9 1324.2 1735.2 1440.9 1677.7C1435.9 1676.8 1429.9 1677.7 1422.7 1680.6C1404.6 1687.9 1389.4 1693.7 1375.2 1698.9C1360.9 1704.2 1347.6 1708.8 1333.2 1713.5C1318.8 1718.2 1303.3 1722.9 1284.4 1727.9C1278.3 1729.5 1274.3 1729.2 1272.2 1727.3C1270.3 1725.5 1269.5 1721.2 1269.6 1713.8C1247.9 1716.9 1226.8 1718.6 1206.3 1718.7"/><path d="M1459.8 1700.2C1458.6 1694.9 1456.7 1690.1 1454 1686.2C1453.6 1685.5 1453 1685.2 1452.5 1684.6C1362.2 1730.3 1279.1 1748.5 1204.6 1749.1C1179.1 1749.3 1154.7 1747.4 1131.2 1743.9L1131.2 1765C1224.5 1778 1334.9 1764.5 1459.8 1700.2"/><path d="M1460.8 1732.5C1461.3 1728.8 1461.7 1725.1 1461.8 1721.8C1462 1718.4 1461.9 1715.1 1461.7 1711.9C1365.5 1760.9 1277.8 1780.4 1199.6 1781C1175.9 1781.2 1153.1 1779.5 1131.1 1776.6L1131 1797.3C1224.4 1809.1 1335.8 1796.3 1460.8 1732.5"/><path d="M1197.9 1812.6C1174.7 1812.8 1152.4 1811.4 1131 1808.7L1131 1811.9C1131 1811.9 1118.5 1867.2 1217.8 1858.7C1235.3 1858.1 1384.3 1851 1431.6 1798.5C1436.8 1792.6 1446.6 1773.8 1450.3 1766.6C1453.6 1760.1 1456.1 1753.3 1457.9 1746.5C1362.7 1793.7 1275.4 1812 1197.9 1812.6"/><path d="M1271.4 1672.2C1271.9 1660.6 1272.4 1648.4 1273.1 1632.8C1292.8 1628.1 1309 1623.4 1324 1618.8C1339 1614.1 1352.9 1609.5 1367.7 1604.2C1382.5 1598.9 1398.3 1593 1417.1 1585.5C1424.7 1582.5 1431.2 1578.2 1436.7 1572.7C1442.2 1567.1 1446.7 1560.8 1450.2 1553.8C1453.7 1546.7 1456.3 1539.5 1458.2 1532.1C1460 1524.7 1461.1 1517.6 1461.4 1510.8C1461.7 1504 1461.2 1497.4 1460 1491C1458.7 1484.6 1456.5 1479.2 1453.3 1474.8C1450.2 1470.4 1446.1 1467.4 1441.1 1465.9C1436.1 1464.3 1429.8 1465.1 1422.2 1468.1C1403.4 1475.6 1387.6 1481.5 1372.8 1486.8C1358 1492.1 1344.1 1496.7 1329.1 1501.4C1314.1 1506 1291.7 1510.7 1272 1515.4C1272.6 1500.8 1271.3 1490 1271.7 1479.1C1272.2 1468.3 1272.7 1457 1273.3 1442.7C1273.7 1434.7 1275 1429.1 1277.2 1426.1C1279.5 1423.1 1283.7 1420.8 1289.8 1419.2C1307.9 1414.5 1330.9 1409.9 1344.7 1405.4C1358.6 1400.9 1371.4 1396.5 1385.1 1391.5C1398.8 1386.5 1413.4 1380.9 1430.9 1374C1438.4 1370.9 1445 1366.6 1450.4 1361C1455.9 1355.4 1460.4 1348.7 1463.9 1341.8C1467.4 1335 1470.1 1327.8 1471.9 1320.2C1473.7 1312.6 1474.8 1305.3 1475.1 1298.3C1475.4 1291.4 1474.9 1284.7 1473.7 1278.3C1472.5 1271.9 1470.3 1266.4 1467.1 1261.9C1463.9 1257.4 1459.9 1254.3 1454.9 1252.7C1449.9 1251.1 1443.6 1251.8 1436 1254.8C1418.9 1261.6 1403.9 1267.4 1389.8 1272.5C1375.8 1277.6 1362.7 1282.1 1349.6 1286.3C1336.5 1290.6 1323.2 1294.5 1308.8 1298.4C1296.5 1301.8 1283.2 1305 1268.3 1308.1C1244.2 1313.4 1212.2 1309 1181.7 1298.1C1181.7 1298.1 1135.1 1284.7 1132.6 1344.3L1131.5 1667.2C1175.1 1675.9 1221.9 1678.5 1271.4 1672.2"/></g></g><g class="lt"><g class="eq"><path d="M1710.1 1575.2C1669.6 1585.3 1632.8 1597.8 1602.4 1609.6C1602.2 1617.7 1601.9 1625.2 1601.7 1632.2C1632.4 1620.7 1669.1 1608.8 1709.4 1599.1C1709.6 1591.6 1709.8 1583.6 1710.1 1575.2"/><path d="M1602.8 1597.5C1633.5 1585.8 1670.2 1573.6 1710.4 1563.7C1710.6 1556.8 1710.8 1549.7 1711 1542.5C1670.6 1552.6 1633.9 1565 1603.5 1576.6C1603.3 1583.8 1603 1590.8 1602.8 1597.5"/><path d="M1603.9 1564.6C1634.5 1553 1671.2 1540.9 1711.4 1531C1711.6 1524.3 1711.8 1517.5 1712 1510.7C1671.5 1520.6 1634.9 1532.7 1604.6 1544C1604.3 1551 1604.1 1557.8 1603.9 1564.6"/><path d="M1611.9 1320C1611.3 1334.3 1607.9 1439.4 1604.9 1532C1635.6 1520.7 1672.1 1508.9 1712.3 1499.2C1715.2 1400.5 1718.4 1291.3 1719 1277.8C1735.2 1272.6 1745.2 1267.9 1757.6 1264.6C1769.9 1261.3 1813.5 1246 1819.1 1241.4C1824.7 1236.7 1829.5 1230.7 1833.4 1224.4C1837.3 1218.1 1840.2 1211.2 1842.2 1203.6C1844.1 1196 1845.2 1188.7 1845.5 1181.5C1845.8 1174.4 1845.3 1167.5 1843.9 1160.7C1842.6 1153.8 1841.8 1146.2 1837 1142.3C1816.9 1125.7 1766.6 1147.8 1742.6 1154.9C1717.9 1166.1 1693.6 1177.8 1660.1 1193.3C1578.4 1231.2 1547.2 1229.8 1532.6 1236.2C1487.8 1240.4 1491.1 1296.3 1490.9 1303.4C1490.6 1310.5 1491.3 1317.4 1492.3 1324.1C1498.5 1366.9 1596.1 1326.6 1611.9 1320"/><path d="M1600.2 1676.5C1600.1 1679.6 1599.9 1682.8 1599.8 1685.9C1598.6 1714.2 1625.3 1734.7 1650.7 1725C1650.8 1724.9 1651 1724.9 1651.2 1724.8C1656.7 1722.7 1662.3 1720.6 1668.1 1718.5C1690.9 1710.2 1706.5 1688.2 1707.5 1662.9C1707.5 1662.9 1707.7 1655.3 1708.1 1642.4C1667.5 1652.2 1630.6 1664.7 1600.2 1676.5"/><path d="M1709 1610.6C1668.6 1620.5 1631.7 1632.7 1601.3 1644.2C1601 1652.3 1600.8 1659.1 1600.6 1664.4C1631.3 1652.6 1668.1 1640.4 1708.4 1630.8C1708.6 1624.8 1708.8 1618 1709 1610.6"/></g></g><g class="lt"><g class="eq"><path d="M2135.2 1735.9C2136.7 1733.7 2138.1 1731.4 2139.6 1728.8C2141.4 1725.4 2143 1721.6 2144.6 1717.6C2062.9 1611.2 1944.7 1584.9 1832.7 1591.3C1834.4 1598.9 1836.2 1606.1 1838.4 1613C1942.9 1610.1 2052.6 1638.3 2135.2 1735.9"/><path d="M1823.9 1523C1824.3 1529.8 1824.9 1537.1 1825.7 1544.8C1870.1 1541.5 1915.7 1543.1 1960.2 1552.4C1959.9 1551.9 1959.5 1551.4 1959.1 1550.8C1954.2 1543.2 1950.3 1534.9 1946.8 1526.1C1906 1519.7 1864.4 1519.4 1823.9 1523"/><path d="M2154.5 1668.2C2155.3 1661.1 2156.2 1652.9 2157.1 1643.6C2130.6 1611.2 2100.7 1586.5 2068.7 1568C2067.5 1574.9 2065.7 1580.9 2063.2 1585.8C2062.5 1587.2 2061.7 1588.4 2060.9 1589.7C2094.7 1608.6 2126.3 1634.3 2154.5 1668.2"/><path d="M1822.5 1491.6C1822.6 1496.3 1822.8 1503.3 1823.2 1511.9C1862.5 1508.4 1902.8 1508.6 1942.5 1514.2C1940.3 1507 1939 1499.7 1938.4 1492.3C1899.7 1487.6 1860.6 1488 1822.5 1491.6"/><path d="M1938 1481C1938 1480.1 1938 1479.1 1938 1478.2C1938.9 1457.2 1939.7 1440.2 1940.4 1424.1C1941.1 1407.9 1941.7 1393 1942.4 1376.9C1943.1 1360.8 1943.9 1343.7 1944.8 1322.7C1945.4 1307.8 1948 1295.8 1952.6 1286.1C1957.3 1276.3 1963.2 1268.9 1970.4 1263.9C1977.7 1258.9 1984.9 1255.9 1993 1255.5C2001.2 1255.1 2009.5 1256.8 2017.9 1260.8C2026.4 1264.8 2033.5 1270.3 2040.9 1278.1C2048.3 1285.9 2054.9 1295.7 2060.9 1307.2C2066.8 1318.8 2071.1 1331.4 2074 1345.3C2077 1359.3 2078.1 1373.7 2077.5 1389.4C2076.5 1411.4 2075.7 1429.3 2075 1446.2C2074.3 1463.1 2073.6 1478.8 2072.9 1495.7C2072.5 1503.5 2072.2 1511.6 2071.8 1520.2C2103.9 1536.7 2134.1 1558.7 2161.5 1587.4C2166 1517.3 2167.8 1426.9 2155.5 1360.3C2151.9 1341 2147.5 1323.7 2142.5 1306.6C2137.6 1289.5 2132 1273.4 2125.8 1259C2119.8 1245.3 2112.3 1231.6 2104.7 1219.3C2073.4 1159.6 2000.4 1125.6 1940.1 1138.8C1936.7 1139.9 1933.4 1140.9 1930 1142.3C1919.7 1146.6 1909.9 1152.5 1900.6 1159.5C1891.3 1166.5 1882.7 1175.6 1874.8 1185.8C1867 1196 1860 1206.8 1853.7 1219.9C1847.5 1232.9 1842.6 1246.5 1839.1 1262.5C1835.6 1278.4 1834.8 1295.2 1832.6 1313.8C1826 1371 1823.1 1459.8 1822.5 1480.5C1860.5 1476.9 1899.4 1476.6 1938 1481"/><path d="M1842.3 1624.1C1850.4 1644.1 1846.2 1665.5 1881.3 1677.6C1881.3 1677.6 1973.3 1687.3 2054.4 1746.1C2070.3 1757.6 2090.4 1759.7 2104.2 1757.7C2112.9 1756.5 2120.9 1752.4 2128.1 1744.9C2048.9 1650.3 1943.5 1622.2 1842.3 1624.1"/><path d="M2071.3 1532.6C2071 1538.9 2070.7 1545.5 2070.4 1552.5C2070.3 1553.7 2070.2 1554.7 2070.1 1555.9C2101.9 1573.6 2131.7 1597.1 2158.5 1627.8C2159.2 1619.9 2159.9 1611.6 2160.5 1602.8C2133.5 1572.7 2103.4 1549.8 2071.3 1532.6"/><path d="M2152.7 1683.8C2123.2 1646.2 2089.6 1618.4 2053.5 1598.4C2051.5 1600.1 2049.4 1601.5 2047.1 1602.5C2040.5 1605.3 2033.3 1606 2025.5 1604.8C2017.7 1603.5 2010.7 1601.1 2003.4 1596.7C1996 1592.4 1988.4 1586.1 1980.4 1578.1C1976.7 1574.3 1973.2 1570.3 1969.9 1566.1C1922.9 1554.6 1874.2 1552.3 1826.9 1555.8C1827.9 1563.9 1829.1 1572.2 1830.6 1580.4C1944 1573.5 2064.2 1599.2 2148.8 1704.7C2149.6 1701.3 2150.5 1697.7 2151.2 1693.8C2151.5 1692.3 2152 1688.8 2152.7 1683.8"/></g></g></g></svg>`;
// Journal 글: 복사·우클릭·드래그 막기
if(path.startsWith("/journal/")&&path!=="/journal/")["copy","cut","contextmenu","selectstart","dragstart"].forEach(t=>document.addEventListener(t,e=>{if(!e.target.closest||!e.target.closest("input,textarea"))e.preventDefault()},true));
const me=document.currentScript;
me.insertAdjacentHTML("beforebegin",`<header class="top"><div class="wrap">
<div class="r1"><a class="mark" href="/">${LOGO}<span>Leto makes music.. and more</span></a><button class="lang" type="button" translate="no" aria-label="${L("Switch to English","한국어로 보기")}"><span${EN?"":' class="on"'}>KR</span><span${EN?' class="on"':""}>EN</span></button><button class="burger" type="button" aria-label="${L("메뉴 열기","Open menu")}" aria-expanded="false" aria-controls="dw"><i></i><i></i><i></i></button></div>
${path!=="/"?"":`<div class="reel" aria-hidden="true"><div class="track" id="reel"></div></div>`}
${path!=="/"?"":`<nav class="r2"><a href="${path==="/"?"":"/"}#works">Works</a><a href="${path==="/"?"":"/"}#clients">Clients</a><a href="${path==="/"?"":"/"}#teaching">Teaching</a><a href="#contact">Contact</a></nav>`}
</div></header>
<div class="dw" id="dw" aria-hidden="true"><div class="ov"></div><div class="pn" role="dialog" aria-modal="true" aria-label="${L("메뉴","Menu")}">
<button class="x" type="button" aria-label="${L("메뉴 닫기","Close menu")}">×</button>
<nav>${MENU.map(([n,h])=>`<a href="${h}"${isCur(h)?' aria-current="page"':""}>${n}</a>`).join("")}</nav>
<hr><nav><a href="#contact" data-close>Contact</a></nav>
<div class="ut"><a href="${KAKAO}" target="_blank" rel="noopener">Kakaotalk</a><a href="${IG1}" target="_blank" rel="noopener">@gahhyun_</a><a href="${IG2}" target="_blank" rel="noopener">@letomakesmusic</a></div>
</div></div>`);

// 커버 띠
if(typeof COV!=="undefined"&&document.getElementById("reel")){const fs=[...new Set([...Object.values(COV),...(typeof CT!=="undefined"?Object.values(CT):[])])];
for(let i=fs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fs[i],fs[j]]=[fs[j],fs[i]]}
const one=fs.slice(0,32).map(f=>`<img src="/covers/${esc(f)}" alt="">`).join("");document.getElementById("reel").innerHTML=one+one;}

// 타이핑 문구
{const s=document.querySelector(".top .mark span"),t=s?s.textContent:"";
if(s&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
  s.textContent="";s.classList.add("typing");let i=0;
  const type=()=>{s.textContent=t.slice(0,++i);if(i<t.length)setTimeout(type,t[i-1]==="."?280:75);else setTimeout(erase,2600)};
  const erase=()=>{s.textContent=t.slice(0,--i);if(i>0)setTimeout(erase,35);else setTimeout(type,700)};
  setTimeout(type,500);}}

// 언어 버튼
document.querySelector(".lang").addEventListener("click",()=>{try{localStorage.setItem("leto-lang",EN?"ko":"en")}catch(e){}location.reload()});

// 사이드 메뉴
{const D=document.getElementById("dw"),B=document.querySelector(".burger"),X=D.querySelector(".x");
const open=()=>{D.classList.add("on");D.setAttribute("aria-hidden","false");B.setAttribute("aria-expanded","true");document.documentElement.classList.add("dw-lock");setTimeout(()=>X.focus({preventScroll:true}),50)};
const close=(back=true)=>{D.classList.remove("on");D.setAttribute("aria-hidden","true");B.setAttribute("aria-expanded","false");document.documentElement.classList.remove("dw-lock");if(back)B.focus({preventScroll:true})};
B.addEventListener("click",open);
D.addEventListener("click",e=>{if(e.target.closest(".ov,.x"))close();else if(e.target.closest("[data-close]"))close(false);else if(e.target.closest('a[aria-current="page"]')){e.preventDefault();close()}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&D.classList.contains("on"))close()});
addEventListener("pageshow",()=>close(false));}

window.LETO={en:EN,footer(){
  const s=document.currentScript;
  const tr=document.querySelector(".post .bd.l-en"); // 영어 번역본이 있는 글
  if(document.querySelector(".post")&&!tr)document.documentElement.lang="ko"; // 번역본 없는 글은 한국어
  if(EN&&tr){const h=document.querySelector(".post h1");if(h&&h.dataset.en)document.title=document.title.replace(h.textContent,()=>h.dataset.en)}
  if(EN)document.querySelectorAll("[data-en]").forEach(e=>{e.textContent=e.dataset.en});
  s.insertAdjacentHTML("beforebegin",`<section class="band contact" id="contact"><div class="wrap">
  <h2>Contact</h2>
  <div class="links">
    <a href="${KAKAO}" target="_blank" rel="noopener"><b>Kakaotalk</b><span>open.kakao.com/o/shlgVZ1d</span></a>
    <div class="ig"><b>Instagram</b><span><a href="${IG1}" target="_blank" rel="noopener">@gahhyun_</a><a href="${IG2}" target="_blank" rel="noopener">@letomakesmusic</a></span></div>
    <a href="mailto:gahhyunlim@naver.com" id="mail"><b>Email</b><span>gahhyunlim@naver.com</span></a>
  </div>
</div></section>
<footer><div class="wrap">© Studio LETO${L(" · 스튜디오 레토","")}</div></footer>
<button class="totop" id="totop" type="button" aria-label="${L("맨 위로","Back to top")}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg></button>
<button class="share" id="share" type="button" aria-label="${L("이 페이지 주소 공유","Share this page")}"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"><path d="M6.5 9.5l3-3M7.5 4.5 9 3a2.83 2.83 0 0 1 4 4l-1.5 1.5M8.5 11.5 7 13a2.83 2.83 0 0 1-4-4l1.5-1.5"/></svg></button>
<div class="share-msg" id="share-msg" role="status" aria-live="polite"></div>`);
  const b=document.getElementById("totop");
  const f=()=>b.classList.toggle("show",scrollY>innerHeight*.8);
  addEventListener("scroll",f,{passive:true});f();
  b.addEventListener("click",()=>{const r=matchMedia("(prefers-reduced-motion: reduce)").matches;scrollTo({top:0,behavior:r?"auto":"smooth"})});
  // 공유 버튼: 폰은 기본 공유창, 컴퓨터는 주소 복사
  const sh=document.getElementById("share"),msg=document.getElementById("share-msg");let tm;
  const say=t=>{msg.textContent=t;msg.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>msg.classList.remove("on"),2000)};
  const copy=async u=>{
    try{await navigator.clipboard.writeText(u);return true}catch(e){}
    const i=document.createElement("textarea"),ae=document.activeElement;i.value=u;i.readOnly=true;i.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";
    document.body.append(i);i.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}i.remove();(ae||sh).focus({preventScroll:true});return ok};
  // 이메일: 메일 앱을 열지 않고 주소 복사
  document.getElementById("mail").addEventListener("click",async e=>{
    e.preventDefault();const m="gahhyunlim@naver.com";
    say(await copy(m)?L("이메일 주소 복사됨","Email address copied"):m)});
  sh.addEventListener("click",async()=>{
    const u=location.origin+path;
    if(navigator.share&&matchMedia("(pointer: coarse)").matches){
      try{await navigator.share({title:document.title,url:u});return}catch(e){if(e.name==="AbortError")return}}
    say(await copy(u)?L("주소 복사됨","Link copied"):u)});
}};
})();
