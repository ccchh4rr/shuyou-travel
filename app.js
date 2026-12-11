/* 蜀游 v2 — 真正生效的个性化行程规划 */
const $ = (id) => document.getElementById(id);
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
const state = {
  cities: [], from: "深圳", start: "", end: "", group: "solo",
  interests: ["文化历史", "自然风光"], budget: "适中",
  trip: [], dbs: {}, spotCatalogs: {}, ai: { mode: "none" }
};

const BUDGET_MAP = { "经济": 1, "适中": 2, "宽裕": 3 };
const INTERESTS = ["美食", "文化历史", "自然风光", "亲子休闲", "非遗体验"];

function allSpots(city) { return SpotCatalog.all(city); }
function tripSpotCatalog(city) {
  return state.spotCatalogs[city.n] ||= SpotCatalog.create(city);
}
function foodOf(city) { return (typeof FOOD_GUIDE !== "undefined" && FOOD_GUIDE[city.n]) || []; }
function natureOf(city) { return (typeof NATURE_GUIDE !== "undefined" && NATURE_GUIDE[city.n]) || []; }
function imgOf(s) {
  if (s.img) return s.img;
  if (typeof FALLBACK_IMAGES === "undefined") return "";
  const t = s.tags || [];
  if (t.includes("美食")) return FALLBACK_IMAGES.food;
  if (t.includes("非遗体验")) return FALLBACK_IMAGES.temple;
  if (t.includes("文化历史")) return FALLBACK_IMAGES.culture;
  if (t.includes("自然风光")) return FALLBACK_IMAGES.nature;
  if (t.includes("亲子休闲")) return FALLBACK_IMAGES.hotel;
  return FALLBACK_IMAGES.garden;
}
function photo(s, cls) {
  const src = imgOf(s);
  return src
    ? `<img class="${cls}" src="${src}" alt="${s.n}" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('no-photo');this.remove()">`
    : `<span class="img-fallback">${s.e || "🏞️"}</span>`;
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function diffDays(a, b) { return Math.round((new Date(b) - new Date(a)) / 86400000) + 1; }
/* 行程第 dayIdx 天（从 0 开始）是几号、星期几 */
const WEEK = ["日", "一", "二", "三", "四", "五", "六"];
function addDays(iso, offset) {
  const p = String(iso).split("-").map(Number);
  const d = new Date(p[0], p[1] - 1, p[2] + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function dateInfo(iso) {
  if (!iso) return { label: "", md: "", wd: -1 };
  const d = new Date(`${iso}T00:00:00`);
  const wd = WEEK[d.getDay()];
  return { label: `${d.getMonth() + 1}月${d.getDate()}日 周${wd}`,
    md: `${d.getMonth() + 1}月${d.getDate()}日`, wd: d.getDay() };
}
/* 名称里带「馆 / 博物院 / 故居」的景点，周一大多闭馆 */
function isMuseum(spot) { return /馆|博物院|故居/.test(spot.n); }

/* ---------- 导航 ---------- */
function go(v) {
  document.querySelectorAll(".view").forEach(x => x.classList.remove("active"));
  $("view-" + v).classList.add("active");
  document.querySelectorAll(".tabbar .tab").forEach(tab => {
    const active = tab.dataset.v === v;
    tab.classList.toggle("on", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "instant" });
}
document.querySelectorAll(".tabbar .tab").forEach(t => t.onclick = () => go(t.dataset.v));

/* ---------- 城市选择 ---------- */
function renderChosen() {
  $("chosen").innerHTML = state.cities.length
    ? state.cities.map((c, i) => `<span class="chip on">${i+1}. ${c}<span class="x" onclick="removeCity(${i})">✕</span></span>`).join("")
    : `<span class="placeholder">还没选城市，在下方搜索或点热门城市</span>`;
}
function renderSuggest(q = "") {
  const box = $("suggest");
  const list = CITY_DB.filter(c => !q || c.n.includes(q) || c.p.includes(q)).slice(0, 30);
  box.innerHTML = list.length
    ? list.map(c => `<div class="suggest-item ${state.cities.includes(c.n)?"selected":""}" data-city="${c.n}">
        <span>${c.n}</span><small>${c.p} · ${allSpots(c).length} 景点</small></div>`).join("")
    : `<div class="suggest-item"><span>没有找到匹配城市，试试其他关键词</span></div>`;
  box.classList.add("show");
  box.querySelectorAll(".suggest-item[data-city]").forEach(it => {
    it.onclick = () => { addCity(it.dataset.city); $("city-search").value = ""; renderSuggest(""); $("suggest").classList.remove("show"); };
  });
}
function addCity(name) {
  if (!CITY_DB.some(c => c.n === name) || state.cities.includes(name)) return;
  state.cities.push(name);
  renderChosen();
  renderHot();
}
function removeCity(i) { state.cities.splice(i, 1); renderChosen(); renderHot(); }
function renderHot() {
  const hot = CITY_DB.filter(c => c.hot).slice(0, 12);
  $("hot-cities").innerHTML = hot.map(c =>
    `<span class="chip ${state.cities.includes(c.n)?"on":""}" onclick="toggleCity('${c.n}')">${c.n}</span>`).join("");
}
function toggleCity(n) {
  const i = state.cities.indexOf(n);
  if (i >= 0) state.cities.splice(i, 1); else state.cities.push(n);
  renderChosen(); renderHot();
}
$("city-search").addEventListener("input", e => renderSuggest(e.target.value.trim()));
$("city-search").addEventListener("focus", e => renderSuggest(e.target.value.trim()));
$("city-search").addEventListener("blur", () => setTimeout(() => $("suggest").classList.remove("show"), 180));
$("city-search").addEventListener("keydown", e => {
  if (e.key !== "Enter" || e.isComposing) return;
  e.preventDefault();
  const first = $("suggest").querySelector(".suggest-item[data-city]");
  if (!first) {
    $("suggest").classList.add("show");
    return;
  }
  addCity(first.dataset.city);
  e.target.value = "";
  $("suggest").classList.remove("show");
});

/* ---------- 日期 ---------- */
function setupDates() {
  $("start-date").min = today();
  $("end-date").min = today();
  ["start-date", "end-date"].forEach(id => $(id).addEventListener("change", updateDayHint));
}
function updateDayHint() {
  const s = $("start-date").value, e = $("end-date").value;
  const hint = $("day-hint");
  if (s && e) {
    const n = diffDays(s, e);
    hint.textContent = n > 0
      ? `${dateInfo(s).md} 出发 · ${dateInfo(e).md} 返程 · 共 ${n} 天${n > 31 ? "（超出 31 天，按 31 天规划）" : ""}`
      : "返程日期不能早于出发日期";
  } else hint.textContent = "选择日期后自动计算天数";
}

/* ---------- 选项组 ---------- */
function bindSeg(id, key, isArray) {
  $(id).querySelectorAll(".chip").forEach(c => c.onclick = () => {
    if (isArray) {
      c.classList.toggle("on");
      state[key] = [...$(id).querySelectorAll(".chip.on")].map(x => x.dataset.v);
    } else {
      $(id).querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      c.classList.add("on");
      state[key] = c.dataset.v;
    }
  });
}

/* ---------- 核心算法：兴趣 + 预算 + 同行人 真实影响结果 ---------- */
function scoreSpot(spot, cityData) {
  let score = 0;
  // 兴趣匹配：命中一个偏好 +100
  spot.tags.forEach(t => { if (state.interests.includes(t)) score += 100; });
  // 亲子同行：偏好亲子休闲
  if (state.group === "family" && spot.tags.includes("亲子休闲")) score += 60;
  if (state.group === "students" && (spot.tags.includes("文化历史") || spot.tags.includes("非遗体验"))) score += 40;
  // 预算匹配：价格档位越接近预算越高分
  const b = BUDGET_MAP[state.budget] || 2;
  score += (4 - Math.abs(spot.price - b)) * 8;
  // 非遗偏好额外加权
  if (state.interests.includes("非遗体验") && cityData.heritage && cityData.heritage.steps.length >= 4) score += 20;
  return score;
}

function pickSpots(cityData, count) {
  const pool = allSpots(cityData);
  const scored = pool.map((s, i) => ({ s, i, score: scoreSpot(s, cityData) }));
  // 无偏好命中时也要有基础分差，保证稳定排序
  scored.sort((a, b) => b.score - a.score || a.i - b.i);
  return scored.slice(0, count).map(x => x.s);
}

/* 按行程中的具体日期给景点排序（exclude 是已经排过的景点）。
   周一多数博物馆、纪念馆闭馆：当天压低场馆类，优先安排户外。 */
function rankSpots(cityData, exclude, dayIdx) {
  const monday = !!state.start && dateInfo(addDays(state.start, dayIdx)).wd === 1;
  return allSpots(cityData).map((s, i) => {
    let score = scoreSpot(s, cityData);
    if (monday) {
      if (isMuseum(s)) score -= 150;
      else if (s.tags.includes("自然风光") || s.tags.includes("亲子休闲")) score += 30;
    }
    return { s, i, score };
  }).filter(x => !exclude.has(SpotCatalog.key(x.s.n)))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .map(x => x.s);
}

function allocate(cityCount, totalDays) {
  const base = Math.floor(totalDays / cityCount), extra = totalDays % cityCount;
  return Array.from({ length: cityCount }, (_, i) => base + (i < extra ? 1 : 0));
}

/* ---------- 城际交通规划：出发城市 → 各目的地 → 返回 ----------
   票价与耗时都按两城直线距离估算，只用于比较「飞机还是高铁」，不是实时数据。 */
function cityT(name) { return (typeof CITY_TRANSPORT !== "undefined" && CITY_TRANSPORT[name]) || departT(name); }
/* 出发城市不在 CITY_TRANSPORT 里时，用 DEPART_CITIES 的坐标和机场；火车站按「城市名 + 站」处理 */
const DEPART_INDEX = (typeof DEPART_CITIES !== "undefined" ? DEPART_CITIES : []).reduce((m, r) => { m[r[0]] = r; return m; }, {});
function departT(name) {
  const r = DEPART_INDEX[name];
  if (!r) return null;
  return { ll: [r[2], r[3]], ap: r[5] ? [[r[4], r[5]]] : [], st: [name + "站"], acc: "", via: "", from: true };
}
/* 出发地没有机场时，找一个最近的机场城市作参考 */
function nearestAirportCity(name) {
  const A = cityT(name);
  if (!A) return "";
  let best = null, bd = Infinity;
  Object.keys(DEPART_INDEX).forEach(k => {
    const r = DEPART_INDEX[k];
    if (!r[5]) return;
    const d = kmBetween(A.ll, [r[2], r[3]]);
    if (d < bd) { bd = d; best = k; }
  });
  return best ? `${best}（距出发地约 ${Math.round(bd)} 公里）` : "";
}
function kmBetween(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function fmtDur(h) {
  const m = Math.max(10, Math.round(h * 6) * 10), hh = Math.floor(m / 60), mm = m % 60;
  return hh ? (mm ? `${hh} 小时 ${mm} 分` : `${hh} 小时`) : `${mm} 分钟`;
}
function planLeg(from, to, iso, kind) {
  const leg = { kind, from, to, iso, same: from === to };
  if (leg.same) return leg;
  const A = cityT(from), B = cityT(to);
  const d = A && B ? kmBetween(A.ll, B.ll) : 0;
  leg.km = d ? Math.round(d) : null;
  leg.opts = [];
  const canTrain = !!(A && B && B.st.length);
  const canFly = !!(A && B && A.ap.length && B.ap.length && d >= 350);
  if (canTrain && d) {
    const ride = d * 1.2 / 280 + 0.4;          // 铁路里程约为直线距离的 1.2 倍，均速按 280km/h
    leg.opts.push({ id: "train", mode: d < 150 ? "高铁 / 城际铁路" : "高铁 / 火车", ride, total: ride + 1,
      price: Math.round(d * 1.2 * 0.46 / 10) * 10, full: false,
      why: "车站多在市区，进出站和换乘比机场省时间" });
  } else if (canTrain) {
    leg.opts.push({ id: "train", mode: "火车（需中转）", ride: 0, total: 0, price: null, full: false, why: "没有直达车次，请在购票平台查询中转方案" });
  }
  if (canFly && d) {
    const ride = d / 800 + 0.67;               // 巡航约 800km/h，另加起降约 40 分钟
    leg.opts.push({ id: "plane", mode: "飞机", ride, total: ride + 3, price: Math.round((d * 1.3 + 100) / 10) * 10, full: true,
      why: "还要算上提前到机场、安检和机场到市区的时间" });
  }
  if (!leg.opts.length) leg.opts.push({ id: "bus", mode: "长途汽车 / 拼车", ride: 0, total: 0, price: null, full: false, why: "两地之间没有直达高铁，可在地图里查询长途汽车或包车" });
  const t = leg.opts.find(o => o.id === "train"), p = leg.opts.find(o => o.id === "plane");
  if (t && p) {
    const rich = state.budget === "宽裕" && d > 600;
    leg.best = rich ? p.id : (d < 800 && t.total <= 6.5) || t.total <= p.total + 0.5 ? "train" : "plane";
  } else leg.best = leg.opts[0].id;
  leg.acc = B ? (B.acc || "") : "";           // 到达后机场 / 车站怎么进城
  leg.via = B ? (B.via || "") : "";
  leg.ap = B ? B.ap : []; leg.st = B ? B.st : [];
  leg.apFrom = A ? A.ap : []; leg.stFrom = A ? A.st : [];
  leg.viaFrom = A && A.from && !A.ap.length ? nearestAirportCity(from) : "";
  return leg;
}
/* 整趟行程的交通段：出发 → 第 1 城、城与城之间、最后一城 → 返回 */
function tripLegs(total) {
  const alloc = allocate(state.cities.length, total);
  const legs = [];
  let day = 0;
  state.cities.forEach((c, ci) => {
    legs.push(planLeg(ci ? state.cities[ci - 1] : state.from, c, addDays(state.start, day), ci ? "next" : "go"));
    day += alloc[ci];
  });
  legs.push(planLeg(state.cities[state.cities.length - 1], state.from, addDays(state.start, total - 1), "back"));
  return legs;
}
function legBest(leg) { return leg.same ? null : leg.opts.find(o => o.id === leg.best); }
function legLinks(leg) {
  const q = encodeURIComponent;
  const fly = leg.apFrom.length && leg.ap.length
    ? `https://flights.ctrip.com/online/list/oneway-${leg.apFrom[0][1]}-${leg.ap[0][1]}?depdate=${leg.iso}&cabin=y_S_C_F&adult=1&child=0&infant=0` : "";
  const canSearchTrain = leg.st.length && leg.stFrom.length;
  const trainSearch = canSearchTrain ? buildTrainDirectSearch(leg.from, leg.to, leg.iso) : null;
  const transferSearch = canSearchTrain ? buildTrainTransferSearch(leg.from, leg.to, leg.iso) : null;
  return {
    fly,
    train: trainSearch ? trainSearch.href : "",
    transfer: transferSearch ? transferSearch.href : "",
    trainDirect: !!(trainSearch && trainSearch.direct),
    transferDirect: !!(transferSearch && transferSearch.direct),
    trainReason: trainSearch ? trainSearch.reason : "",
    trainFrom: trainSearch && trainSearch.from ? trainSearch.from.name : "",
    trainTo: trainSearch && trainSearch.to ? trainSearch.to.name : ""
  };
}
function priceText(o) { return o.price ? `¥${o.price}${o.full ? "（全价参考，常有折扣）" : "（二等座参考）"}` : "需查询"; }
/* 某一天是否有交通段到达（用于把到达日的行程排宽松） */
function legOnDay(legs, iso, to) { return (legs || []).find(l => l.iso === iso && (!to || l.to === to) && l.kind !== "back") || null; }
function legArriveText(leg) {
  if (!leg || leg.same) return "游客当天从本地出发，一早就可以开始游览。";
  const o = legBest(leg);
  const t0 = new Date(`${leg.iso}T08:30:00`), t1 = new Date(t0.getTime() + o.total * 3600000);
  const clock = `${t1.getHours()}:${String(t1.getMinutes()).padStart(2, "0")}`;
  return `游客 ${dateInfo(leg.iso).md} 早上约 8:30 从「${leg.from}」出发，乘${o.mode}，门到门约 ${fmtDur(o.total)}，预计 ${clock} 前后到达「${leg.to}」市区（${o.why}）。`;
}

function rotate(arr, offset) {
  if (!arr.length) return arr;
  const k = offset % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}
function guideMap(city, place) {
  const query = encodeURIComponent(`${city} ${place}`);
  // 网页分享入口：携带搜索词，避免进入需要开发者账号的开放平台页面。
  return `https://map.baidu.com/search/${query}/?querytype=s&wd=${query}&da_src=shareurl`;
}

function restaurantCard(city, restaurant, compact = false) {
  const { name, branch, dishes, type, reason, guide } = restaurant;
  const place = branch ? `${name}（${branch}）` : name;
  const heading = compact ? "h5" : "h4";
  return `<article class="restaurant${compact ? " restaurant-compact" : ""}">
    <div class="restaurant-head"><${heading}>${esc(name)}</${heading}><span class="guide-kind">${esc(type)}</span></div>
    ${branch ? `<p class="restaurant-branch">${esc(branch)}</p>` : ""}
    <p class="restaurant-dishes"><b>特色菜</b> ${esc(dishes.join("、"))}</p>
    <p class="guide-text">${esc(reason)}</p>
    <div class="guide-actions">
      <a href="${guideMap(city, place)}" target="_blank" rel="noopener" aria-label="在网页地图查看${esc(place)}">网页地图 · 查看门店</a>
      ${guide && !compact ? `<a href="${guide}" target="_blank" rel="noopener">米其林条目</a>` : ""}
    </div>
  </article>`;
}

function localFoodRows(dishes) {
  return dishes.map(f => `<div class="explore-item"><b>${esc(f.n)}</b><span>📍 ${esc(f.where)}</span><em>${esc(f.d)}</em></div>`).join("");
}

function foodBlock(city, offset) {
  const restaurants = RESTAURANTS[city.n] || [];
  const budget = BUDGET_MAP[state.budget] || 2;
  const choices = restaurants.filter(r => r.price <= budget).sort((a, b) => b.price - a.price);
  const meal = choices.length ? choices[offset % choices.length] : null;
  const specialties = rotate(foodOf(city), offset).slice(0, budget + 1);
  const content = meal ? restaurantCard(city.n, meal, true) : localFoodRows(specialties);
  return `<div class="explore meal-guide">
    <div class="meal-guide-head"><h4>今日推荐${meal ? "门店" : "美食"}</h4>
      <button type="button" class="guide-link" data-guide="food" data-city="${esc(city.n)}">查看${esc(city.n)}美食</button></div>
    ${content}${state.group === "family" ? '<p class="tip">带孩子出行，点单前可以先问辣度和分量。</p>' : ""}
  </div>`;
}
function natureBlock(city, offset = 0) {
  const b = BUDGET_MAP[state.budget] || 2;
  const pick = rotate(natureOf(city), offset).slice(0, b === 1 ? 2 : 3);
  const rows = pick.map(n => `<div class="explore-item"><b>⛰️ ${n[0]}</b><span>📍 ${n[1]}</span><em>${n[2]}</em></div>`).join("");
  return `<div class="explore nature"><div class="explore-title">自然风光探索 · 去哪里、看什么</div>${rows}</div>`;
}

/* ---------- 住宿建议 ---------- */
function stayInfo(city) { return (typeof CITY_STAY !== "undefined" && CITY_STAY[city]) || null; }
function hotelLinks(city, area, dayIdx, nights) {
  const s = stayInfo(city); const q = encodeURIComponent;
  const cin = dayIdx >= 0 && state.start ? addDays(state.start, dayIdx).replace(/-/g, "") : "";
  const cout = dayIdx >= 0 && state.start ? addDays(state.start, dayIdx + nights).replace(/-/g, "") : "";
  const ctrip = s && s.id
    ? `https://hotels.ctrip.com/hotels/list?city=${s.id}&checkin=${cin}&checkout=${cout}&adult=1`
    : `https://www.baidu.com/s?wd=${q("携程 " + city + " 酒店")}`;
  return { ctrip, map: guideMap(city, area + " 酒店") };
}
const HOTEL_ORDER = { "经济型": 0, "舒适型": 1, "高档型": 2 };
function hotelBlock(city, dayIdx, nights) {
  const s = stayInfo(city); if (!s) return "";
  const cls = STAY_CLASS_BY_BUDGET[state.budget] || "舒适型";
  const range = (STAY_TIERS[s.tier] || STAY_TIERS[2])[cls];
  const area = s.areas[0].split("：")[0];
  const named = (s.hotels || []).slice().sort((a, b) => Math.abs(HOTEL_ORDER[a[2]] - HOTEL_ORDER[cls]) - Math.abs(HOTEL_ORDER[b[2]] - HOTEL_ORDER[cls]));
  const top = named[0] && named[0][2] === cls ? named[0] : null;
  const L = hotelLinks(city, area.split(" / ")[0], dayIdx, nights);
  const item = (name, sub, clsName, lo, hi, rec) => `<div class="hotel-item${rec ? " rec" : ""}">
      <div class="hotel-name">${rec ? "✔ " : ""}<b>${esc(name)}</b><span class="hotel-price">约 ¥${lo}–${hi}<small>/晚</small></span></div>
      <div class="hotel-sub">📍 ${esc(sub)} · ${esc(clsName)}</div></div>`;
  const main = top
    ? item(top[0], top[1], top[2], top[3], top[4], true)
    : item(`${cls}酒店`, `${area}，可选${STAY_BRANDS[cls]}`, cls, range[0], range[1], true);
  const others = named.filter(h => h !== top).slice(0, 2).map(h => item(h[0], h[1], h[2], h[3], h[4], false)).join("");
  return `<div class="explore hotel"><div class="explore-title">🏨 住宿建议 · ${esc(city)} · ${nights} 晚<span class="explore-note">按你的${esc(state.budget)}预算推荐；价格为平日参考价，节假日和旺季会上浮</span></div>
    ${main}${others ? `<div class="explore-sub">也可以看看</div>${others}` : ""}
    <div class="hotel-areas"><b>推荐住在：</b>${s.areas.map(a => `<div>${esc(a)}</div>`).join("")}</div>
    <div class="tr-links"><a href="${L.ctrip}" target="_blank" rel="noopener">查看实时房价并预订（携程）</a><a href="${L.map}" target="_blank" rel="noopener">网页地图 · 查看附近酒店</a></div></div>`;
}

/* 组装一天：batch 是这一天的景点；aiDay 存在时表示这天由 AI 规划。
   leg 是当天到达这座城市的交通段：到达日的景点从下午开始排 */
function makeDay(cityData, d, ci, batch, aiDay, dayIdx, leg) {
  const catalog = tripSpotCatalog(cityData);
  const info = dayIdx >= 0 ? dateInfo(addDays(state.start, dayIdx)) : dateInfo("");
  const wait = leg && !leg.same && legBest(leg) ? legBest(leg).total : 0;
  const slots = wait >= 3 ? ["14:30", "17:00"] : wait >= 1 ? ["11:00", "14:30", "17:30"] : ["09:00", "13:30", "17:30"];
  const seen = new Set();
  const stops = batch.map((s, j) => {
    const idx = catalog.add(s);
    if (idx < 0 || seen.has(idx)) return null;
    seen.add(idx);
    const a = aiDay && aiDay.stops[j] ? aiDay.stops[j] : null;
    return {
      spot: catalog.spots[idx],
      idx,
      time: slots[j] || "19:00",
      dur: j === batch.length - 1 ? "傍晚" : (j === 0 && batch.length === 3 ? "上午" : "下午"),
      reason: a ? a.reason : "", note: a ? a.note : "",
      closed: info.wd === 1 && isMuseum(s)      // 排在周一的场馆类：提醒可能闭馆
    };
  }).filter(Boolean);
  const segs = stops.slice(0, -1).map((s, j) => ({
    from: s.spot.n, to: stops[j+1].spot.n,
    mode: "市内交通",
    detail: stops.length === batch.length && aiDay && aiDay.transit && aiDay.transit[j]
      ? `AI 建议：${aiDay.transit[j]}（请以实时导航为准）`
      : "建议用地图导航查询实时公交 / 地铁 / 打车路线",
    mins: "以实时路况为准"
  }));
  return {
    city: cityData.n, stops, segs,
    meal: foodBlock(cityData, d),
    nature: natureBlock(cityData, d),
    outbound: null,   // 城际交通在 buildTrip 里按「这座城市的最后一天」设置
    ai: aiDay ? { tip: aiDay.tip || "" } : null,
    date: info.label, wd: info.wd,
    arrive: leg && !leg.same ? { wait, best: legBest(leg) } : null
  };
}

/* plans[ci] 是 AI 对这座城市的规划；为 null 表示这座城市用本地规则 */
function buildTrip(totalDays, plans) {
  plans = plans || [];
  const alloc = allocate(state.cities.length, totalDays);
  const legs = tripLegs(totalDays);
  const trip = [];
  state.legs = legs;
  state.dbs = {};
  state.spotCatalogs = {};
  state.cities.forEach((name, ci) => {
    const cityData = CITY_DB.find(c => c.n === name);
    if (!cityData) return;
    const days = alloc[ci];
    const aiPlan = plans[ci] || null;
    // used 只记录真正排入行程的项目，reserved 防止补齐时占用后续 AI 安排。
    const used = new Set();
    const reserved = new Set();
    if (aiPlan) aiPlan.days.forEach(d => d.stops.forEach(s => reserved.add(SpotCatalog.key(s.spot.n))));
    const first = trip.length;   // 这座城市第一天在整趟行程里的序号
    state.dbs[name] = cityData;
    for (let d = 0; d < days; d++) {
      const dayIdx = first + d;
      let batch = [], aiDay = null;
      if (aiPlan && aiPlan.days[d]) {
        const planned = aiPlan.days[d];
        const seen = new Set(used);
        const stops = planned.stops.filter(s => {
          const id = SpotCatalog.key(s.spot.n);
          if (!id || seen.has(id)) return false;
          seen.add(id);
          return true;
        });
        aiDay = { ...planned, stops, transit: stops.length === planned.stops.length ? planned.transit : [] };
        batch = aiDay.stops.map(x => x.spot);
        while (batch.length < 2) {
          const rest = rankSpots(cityData, new Set([...used, ...reserved, ...batch.map(s => SpotCatalog.key(s.n))]), dayIdx);
          if (!rest.length) break;
          batch.push(rest[0]);
        }
      } else {
        // 按这一天的真实日期排序（周一避开场馆类）
        batch = rankSpots(cityData, new Set([...used, ...reserved]), dayIdx).slice(0, 3);
        // 景点不足时生成延展主题，避免空白日
        if (!batch.length) {
          const foods = foodOf(cityData).map(f => ({ n: f.n, e: "🍜", d: `${f.where}：${f.d}`, tags: ["美食"], price: 1 }));
          const natures = natureOf(cityData).map(n => ({ n: n[0], e: "⛰️", d: `${n[1]}：${n[2]}`, tags: ["自然风光"], price: 1 }));
          const seen = new Set([...used, ...reserved]);
          batch = (d % 2 === 0 ? [...natures, ...foods] : [...foods, ...natures]).filter(s => {
            const id = SpotCatalog.key(s.n);
            if (!id || seen.has(id)) return false;
            seen.add(id);
            return true;
          }).slice(0, 3);
        }
      }
      // 到达日（路上要 3 小时以上）：本地规则只排下午起的 2 个景点
      const leg = legOnDay(legs, addDays(state.start, dayIdx), name);
      if (leg && !leg.same && legBest(leg).total >= 3 && batch.length > 2) batch = batch.slice(0, 2);
      batch.forEach(s => used.add(SpotCatalog.key(s.n)));
      const day = makeDay(cityData, d, ci, batch, aiDay, dayIdx, leg);
      day.outbound = ci < state.cities.length - 1 && d === days - 1 ? state.cities[ci+1] : null;
      if (d === 0) day.stay = hotelBlock(name, dayIdx, days);   // 每座城市第一天给出住宿建议
      trip.push(day);
    }
  });
  return trip;
}

/* 说明这一趟行程是谁生成的，写在路线最上方，不隐藏 */
function aiBanner() {
  const a = state.ai || { mode: "none" };
  if (a.mode === "ai" || a.mode === "mixed") {
    const n = (a.logs || []).filter(l => l.ok).length;
    const head = a.mode === "ai" ? "✦ 这份行程由 AI 实时规划" : "✦ 这份行程由 AI 与本地规则共同生成";
    const detail = a.mode === "mixed" ? "（部分城市 AI 没有成功，已用本地规则补齐）" : "";
    const logs = (a.logs || []).map(l => `
      <div class="ai-log-item"><div class="ai-log-head">${esc(l.city)} · ${esc(l.model || "AI")} · ${l.ok ? "成功" : "未成功：" + esc(l.reason)}</div>
      <div class="ai-log-label">发给 AI 的提示词</div><pre>${esc(l.prompt)}</pre>
      ${l.ok ? `<div class="ai-log-label">AI 的回复</div><pre>${esc(l.raw)}</pre>` : ""}</div>`).join("");
    return `<div class="mode-banner ai"><b>${head}</b><span>共 ${n} 次模型调用 · 用时 ${Math.round((a.ms || 0) / 1000)} 秒${detail}</span></div>
      ${logs ? `<details class="ai-log"><summary>查看发给 AI 的提示词与 AI 回复</summary>${logs}</details>` : ""}`;
  }
  const text = {
    offline: "根据你选择的城市、日期和偏好安排路线。",
    gap: `操作太快了，请 ${a.wait || 6} 秒后再试。这份行程由本地规则生成。`
  }[a.reason] || `AI 这次没有成功（${a.msg || "服务暂时不可用"}）。这份行程由本地规则生成，稍后可以再试一次。`;
  return `<div class="mode-banner local"><b>本地规则生成</b><span>${esc(text)}</span></div>`;
}

/* ---------- 交通渲染 ---------- */
const KIND_TEXT = { go: "去程", next: "城际", back: "返程" };
function renderLeg(leg, opts) {
  opts = opts || {};
  const d = dateInfo(leg.iso);
  const head = `<div class="leg-head"><span class="mode">${KIND_TEXT[leg.kind]}</span><b>${esc(leg.from)} → ${esc(leg.to)}</b><small>${d.label}</small></div>`;
  if (leg.same) return `<div class="leg">${head}<div class="leg-same">出发地就是目的地，市内出行，不需要买机票或火车票。</div></div>`;
  const best = legBest(leg);
  const other = leg.opts.filter(o => o.id !== leg.best);
  const links = legLinks(leg);
  return `<div class="leg ${opts.day ? "in-day" : ""}">${head}
    <div class="leg-best">推荐 <b>${best.mode}</b>${best.total ? ` · 门到门约 ${fmtDur(best.total)}` : ""}${best.price ? ` · ${priceText(best)}` : ""}</div>
    <div class="leg-why">${esc(best.why)}${leg.km ? `　两城直线距离约 ${leg.km} 公里。` : ""}</div>
    ${other.map(o => `<div class="leg-alt">也可选 ${o.mode}${o.total ? `，门到门约 ${fmtDur(o.total)}` : ""}${o.price ? `，${priceText(o)}` : ""}${o.id === "plane" && leg.best === "train" ? "（更省时，但通常更贵）" : ""}</div>`).join("")}
    ${leg.best === "plane" && leg.ap.length ? `<div class="leg-acc">到达机场：${esc(leg.ap[0][0])}。${esc(leg.acc)}</div>` : ""}
    ${leg.best === "train" && leg.st.length ? `<div class="leg-acc">到达车站：${esc(leg.st.join("、"))}${leg.acc ? "。" + esc(leg.acc) : ""}</div>` : ""}
    ${leg.viaFrom ? (legBest(leg).total > 8
      ? `<div class="leg-acc">出发地「${esc(leg.from)}」没有民航机场，这段坐火车要十多个小时；建议先坐高铁或汽车到${esc(leg.viaFrom)}乘机，能省下大半天。</div>`
      : `<div class="leg-acc">出发地「${esc(leg.from)}」没有民航机场，最近的可选机场在${esc(leg.viaFrom)}，也可以先到那里乘机。</div>`) : ""}
    ${!leg.ap.length && leg.via ? `<div class="leg-acc">${esc(leg.to)}没有民航机场，最近的机场是${esc(leg.via)}，可先飞到那里再坐高铁或汽车。</div>` : ""}
    <div class="leg-links">
      ${links.fly ? `<a href="${links.fly}" target="_blank" rel="noopener">✈️ 查当天机票</a>` : ""}
      ${links.train ? `<a href="${links.train}" target="_blank" rel="noopener">${links.trainDirect ? "🚄 查直达车票" : "🚄 手动查火车 / 中转"}</a>` : ""}
      ${links.transfer && links.transferDirect ? `<a href="${links.transfer}" target="_blank" rel="noopener">🔁 查中转方案</a>` : ""}
    </div>
    ${links.train && links.trainDirect && (links.trainFrom !== leg.from || links.trainTo !== leg.to) ? `<div class="leg-note">12306 查询站点：${esc(links.trainFrom)} → ${esc(links.trainTo)}</div>` : ""}
    ${links.train && !links.trainDirect ? `<div class="leg-note">${links.trainReason === "same-station" ? `两地都对应「${esc(links.trainFrom)}」站；请在 12306 选择实际车站后查询。` : `这段暂未匹配到 12306 站码；打开后选择「中转换乘」，再填写出发地、目的地和日期。`}</div>` : ""}
    ${opts.note === false ? "" : `<div class="leg-note">票价与耗时是按距离估算的参考值，不是实时数据；火车按钮分别查询 12306 当天直达车次和中转方案。</div>`}
  </div>`;
}
function transportCard() {
  const legs = state.legs || [];
  if (!legs.length) return "";
  let total = 0, n = 0;
  legs.forEach(l => { if (!l.same) { const b = legBest(l); if (b && b.price) { total += b.price; n++; } } });
  return `<div class="card transport-card"><div class="tc-title">✈️ 机票与车票规划 <small>从 ${esc(state.from)} 出发，1 位成人</small></div>
    ${legs.map((l, i) => renderLeg(l, { note: i === legs.length - 1 })).join("")}
    ${n ? `<div class="tc-total">交通参考合计：约 ¥${total}<span>（${n} 段，按推荐方式估算）</span></div>` : ""}</div>`;
}

/* ---------- 渲染 ---------- */
function renderRoute() {
  const body = $("route-body");
  if (!state.trip.length) {
    body.innerHTML = `<div class="card"><div class="empty"><span class="big">🗺️</span><p>请先在首页选择城市与日期</p></div></div>`;
    $("route-summary").textContent = "先在首页选择城市与日期";
    return;
  }
  const range = state.start ? `${dateInfo(state.start).md}–${dateInfo(addDays(state.start, state.trip.length - 1)).md} · ` : "";
  const cities = [...new Set(state.trip.map(day => day.city))];
  $("route-summary").textContent = `${state.from} 出发 · ${cities.join(" → ")} · ${range}${state.trip.length} 天 · ${state.budget}预算 · ${state.interests.join("/") || "无特别偏好"}`;
  const legs = state.legs || [];
  const transport = legs.length ? `<details class="tc-fold"><summary>机票与车票总览 · ${legs.length} 段</summary>${transportCard()}</details>` : "";
  const back = legs.find(l => l.kind === "back");
  body.innerHTML = `${aiBanner()}${transport}<div class="route-days">${state.trip.map((day, i) => renderRouteDay(day, i, legs, back)).join("")}</div>`;
}

function renderRouteDay(cur, index, legs, back) {
  const iso = addDays(state.start, index);
  const dayLeg = legOnDay(legs, iso, cur.city);
  const firstInCity = index === 0 || state.trip[index - 1].city !== cur.city;
  let html = `<section class="card route-day" aria-labelledby="route-day-${index + 1}">
    <header class="route-day-head">
      <div class="route-day-label"><time datetime="${iso}">${cur.date}</time>${cur.ai ? '<span class="route-ai-label">AI 规划</span>' : ""}</div>
      <h3 id="route-day-${index + 1}">第 ${index + 1} 天 · ${esc(cur.city)}</h3>
      ${cur.wd === 1 ? '<p>周一多有场馆闭馆，已优先安排户外景点。</p>' : ""}
      ${cur.arrive && dayLeg && !dayLeg.same ? `<p>从${esc(dayLeg.from)}抵达${cur.arrive.wait >= 3 ? "，下午开始游览" : "，上午稍晚开始游览"}。</p>` : ""}
      ${firstInCity ? `<button class="guide-link" type="button" data-guide="heritage" data-city="${esc(cur.city)}">探索${esc(cur.city)}非遗</button>` : ""}
    </header>`;
  if (dayLeg && !dayLeg.same) html += renderLeg(dayLeg, { day: true, note: false });
  if (!cur.stops.length) html += '<p class="route-free-time">这座城市的推荐项目已安排完，今天留作自由活动，可按体力与天气调整。</p>';
  cur.stops.forEach((st, i) => {
    const why = st.spot.tags.filter(t => state.interests.includes(t));
    const reason = st.reason
      ? `<div class="why ai">✦ AI 推荐理由：${esc(st.reason)}</div>`
      : (why.length ? `<div class="why">✓ 匹配你的偏好：${why.join("、")}</div>` : "");
    const metro = metroLine(cur.city, st.spot.n);
    html += `<div class="stop" onclick="openSpot('${cur.city}',${st.idx})">
      <div class="stop-main">
        <div class="time">${st.time} · ${st.dur}</div>
        <div class="name">${st.spot.e} ${st.spot.n}</div>
        <div class="desc">${st.spot.d}</div>
        ${st.note ? `<div class="ai-note">📝 ${esc(st.note)}</div>` : ""}
        <div class="tags">${st.spot.tags.map(t => `<span>${t}</span>`).join("")}</div>
        ${reason}
        ${st.closed ? `<div class="closed">⚠ 这一天是周一，此类场馆多闭馆，出发前请确认官方开放时间</div>` : ""}
        ${metro ? `<div class="metro">🚇 地铁 ${esc(metro.lines)} · ${esc(metro.st)}，${esc(metro.walk)}</div>` : ""}
        <div class="stop-actions" onclick="event.stopPropagation()"><button class="mini-btn" onclick="openTransit('${cur.city}',${st.idx},${i > 0 ? cur.stops[i-1].idx : ""})">🧭 怎么走</button></div>
      </div>
      <div class="stop-photo">${photo(st.spot, "photo")}</div>
    </div>`;
    if (cur.segs[i]) html += `<div class="seg"><span class="mode">${cur.segs[i].mode}</span><b>${cur.segs[i].from} → ${cur.segs[i].to}</b><br>${esc(cur.segs[i].detail)} · ${cur.segs[i].mins}
      <div class="stop-actions" onclick="event.stopPropagation()"><button class="mini-btn" onclick="openTransit('${cur.city}',${cur.stops[i+1].idx},${st.idx})">🧭 查公交 / 地铁怎么走</button></div></div>`;
  });
  if (cur.ai && cur.ai.tip) html += `<div class="ai-tip">💡 AI 当日提醒：${esc(cur.ai.tip)}</div>`;
  html += cur.meal + cur.nature;
  if (cur.stay) html += cur.stay;
  if (cur.outbound) {
    html += `<div class="outbound"><span class="mode">明天</span><b>${esc(cur.city)} → ${esc(cur.outbound)}</b></div>`;
  }
  if (back && index === state.trip.length - 1 && !back.same) html += renderLeg(back, { day: true });
  return html + "</section>";
}

/* ---------- 市内交通：地铁数据 + 地图导航 ---------- */
function metroLine(city, spotName) {
  if (city !== "深圳" || typeof SZ_METRO === "undefined") return null;
  return SZ_METRO.spots[spotName] || null;
}
function mapLinks(city, fromName, toName) {
  const q = encodeURIComponent;
  const from = `${city} ${fromName}`, to = `${city} ${toName}`;
  // 百度网页分享的名称端点格式；无需地图 API Key 或登录。
  const start = q(`2$$$$$$${from}$$0$$$$`);
  const end = q(`2$$$$$$${to}$$0$$$$`);
  return {
    route: `https://map.baidu.com/dir/${q(from)}/${q(to)}/?querytype=bt&sn=${start}&en=${end}&da_src=shareurl`,
    place: guideMap(city, toName)
  };
}
function openTransit(city, idx, prevIdx) {
  const d = state.dbs[city]; if (!d) return;
  const pool = tripSpotCatalog(d).spots;
  const s = pool[idx]; if (!s) return;
  const prev = prevIdx === "" || prevIdx == null ? null : pool[prevIdx];
  const metro = metroLine(city, s.n);
  const T = cityT(city);
  const fromPrev = prev ? mapLinks(city, prev.n, s.n) : null;
  const place = mapLinks(city, s.n, s.n);
  $("modal-body").innerHTML = `
    <h2>🧭 怎么去 ${s.n}<span class="citybadge">${city}</span></h2>
    ${metro ? `<div class="tr-box metro"><div class="tr-title">🚇 坐地铁</div>
        <div class="tr-main">乘 ${esc(metro.lines)} 到 <b>${esc(metro.st)}</b></div>
        <div class="tr-sub">${esc(metro.walk)}</div></div>
      <div class="tr-note">${esc(SZ_METRO.intro)}</div>` : ""}
    ${!metro && T && T.st.length ? `<div class="tr-box"><div class="tr-title">🚄 到达${esc(city)}的车站</div><div class="tr-sub">${esc(T.st.join("、"))}${T.ap.length ? `；机场：${esc(T.ap.map(a => a[0]).join("、"))}` : ""}。市内公交地铁请在地图里查询实时路线。</div></div>` : ""}
    ${prev ? `<div class="tr-box"><div class="tr-title">📍 从上一站「${esc(prev.n)}」出发</div>
        <div class="tr-sub">已填好起点和终点。打开网页即可查公交 / 地铁路线，也可切换步行或驾车；若有同名地点，先选择正确的结果。</div>
        <div class="tr-links"><a href="${fromPrev.route}" target="_blank" rel="noopener">百度地图网页版 · 查公交 / 地铁</a></div></div>` : ""}
    <div class="tr-box"><div class="tr-title">📍 查看位置或更换出发地</div>
      <div class="tr-sub">已填入城市和景点名称。选中地图搜索结果后，可查询到这里的路线，并按需要输入出发地。</div>
      <div class="tr-links"><a href="${place.place}" target="_blank" rel="noopener">百度地图网页版 · 查看位置</a></div></div>
    <div class="tr-note">地点搜索和路线查询无需注册登录。网页的「发送到手机」「收藏」属于账号功能；手机出现安装提示时，可取消后继续浏览。</div>
    <div class="note">地铁信息按公开线路资料整理，出口和步行时间仅供参考；请以地图实时导航和现场指引为准。</div>`;
  $("modal").classList.add("open");
}

function renderSpots() {
  const body = $("spot-body");
  if (!Object.keys(state.dbs).length) {
    body.innerHTML = `<div class="card"><div class="empty"><span class="big">🏞️</span><p>请先选择目的地城市</p></div></div>`;
    return;
  }
  let html = "";
  state.cities.forEach(name => {
    const d = state.dbs[name];
    if (!d) return;
    const pool = tripSpotCatalog(d).spots;
    html += `<div class="city-head">📍 ${name} <small>${pool.length} 个景点</small></div>`;
    html += `<div class="spot-grid">` + pool.map((s, i) => {
      const match = s.tags.some(t => state.interests.includes(t));
      return `<div class="spot" onclick="openSpot('${name}',${i})">
        <div class="thumb">${photo(s, "thumb-img")}</div>
        <div class="body"><div class="n">${s.n}</div><div class="d">${s.d}</div>
        ${match ? `<div class="why">✓ 推荐</div>` : ""}</div></div>`;
    }).join("") + `</div>`;
  });
  body.innerHTML = html;
}

const FEATURED_GUIDE_CITIES = ["成都", "重庆", "北京"];

function guideCities(view) {
  const selected = $(`${view}-city`).value;
  const names = state.trip.length ? [...new Set(state.trip.map(day => day.city))] : FEATURED_GUIDE_CITIES;
  return (selected ? [selected] : names).map(name => CITY_DB.find(city => city.n === name));
}

function heritageProject(city, project) {
  const { name, form, icon, intro, exhibit, visit, place, image, source } = project;
  const src = image && SPOT_IMAGES[image];
  return `<article class="card heritage-project">
    ${src ? `<figure class="heritage-photo"><img src="${src}" alt="" loading="lazy" decoding="async" width="640" height="280"><figcaption>${esc(image)} · 场地参考</figcaption></figure>` : ""}
    <header class="heritage-project-head"><span class="heritage-icon" aria-hidden="true">${icon}</span><div><p class="guide-kind">${esc(form)}</p><h4>${esc(name)}</h4></div></header>
    <p class="guide-text">${esc(intro)}</p>
    <dl class="heritage-detail">
      <div><dt>现场看什么</dt><dd>${esc(exhibit)}</dd></div>
      <div><dt>去哪体验</dt><dd><strong>${esc(place)}</strong><br>${esc(visit)}</dd></div>
    </dl>
    <div class="guide-actions">
      <a href="${guideMap(city, place)}" target="_blank" rel="noopener" aria-label="在网页地图查看${esc(place)}">网页地图 · 查看地点</a>
      ${source ? `<a href="${source}" target="_blank" rel="noopener">联合国教科文组织资料</a>` : ""}
    </div>
  </article>`;
}

function renderHeritage() {
  $("heritage-body").innerHTML = guideCities("heritage").map(city => {
    const projects = HERITAGE_PROJECTS[city.n] || [];
    const culture = city.heritage;
    return `<section class="guide-city">
      <h3 class="city-head">${esc(city.n)}</h3>
      ${projects.map(project => heritageProject(city.n, project)).join("")}
      ${culture ? `<details class="card culture-notes" ${projects.length ? "" : "open"}>
        <summary>地方文化 · ${esc(culture.name)}</summary>
        <dl class="heritage-detail">${culture.steps.map(step => `<div><dt>${esc(step.t)}</dt><dd>${esc(step.p)}</dd></div>`).join("")}</dl>
      </details>` : ""}
    </section>`;
  }).join("");
}

function renderFood() {
  $("food-body").innerHTML = guideCities("food").map(city => {
    const restaurants = RESTAURANTS[city.n] || [];
    const dishGuide = foodOf(city);
    return `<section class="guide-city">
      <h3 class="city-head">${esc(city.n)}</h3>
      ${restaurants.length ? `<div class="restaurant-grid">${restaurants.map(entry => restaurantCard(city.n, entry)).join("")}</div>` : ""}
      ${dishGuide.length ? `<details class="card local-food" ${restaurants.length ? "" : "open"}>
        <summary>地方风味 · 去哪吃</summary>
        ${localFoodRows(dishGuide)}
      </details>` : ""}
    </section>`;
  }).join("");
}

const GUIDE_VIEWS = { heritage: renderHeritage, food: renderFood };
function setupGuides() {
  Object.entries(GUIDE_VIEWS).forEach(([view, render]) => {
    const filter = $(`${view}-city`);
    filter.add(new Option("精选城市", ""));
    CITY_DB.forEach(city => filter.add(new Option(city.n, city.n)));
    filter.addEventListener("change", render);
    render();
  });
  $("route-body").addEventListener("click", event => {
    const button = event.target.closest("button[data-guide]");
    if (!button) return;
    const { guide, city } = button.dataset;
    $(`${guide}-city`).value = city;
    GUIDE_VIEWS[guide]();
    go(guide);
  });
}

function openSpot(city, idx) {
  const d = state.dbs[city]; if (!d) return;
  const s = tripSpotCatalog(d).spots[idx]; if (!s) return;
  const match = s.tags.filter(t => state.interests.includes(t));
  $("modal-body").innerHTML = `
    ${imgOf(s) ? `<img class="modal-photo" src="${imgOf(s)}" alt="${s.n}">` : ""}
    <h2>${s.e} ${s.n}<span class="citybadge">${city}</span></h2>
    <p class="sub">${s.d}</p>
    <h3>为什么值得去</h3>
    <p class="why">${s.d}。${match.length ? `它符合你选择的「${match.join("、")}」偏好，` : ""}安排在这趟行程里，可以让体验更完整。${s.price <= (BUDGET_MAP[state.budget]||2) ? "按你的预算也比较好安排。" : "建议提前了解门票与预约要求。"}</p>
    <div class="hl">${s.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="modal-go"><button class="mini-btn" onclick="closeModal();openTransit('${city}',${idx})">🧭 怎么走（地铁 / 公交）</button>${city === "深圳" && metroLine(city, s.n) ? `<span>🚇 地铁 ${esc(metroLine(city, s.n).lines)} · ${esc(metroLine(city, s.n).st)}</span>` : ""}</div>
    <p class="sub">💡 开放时间、门票与交通出行前请核对官方信息。</p>
    <div class="note">信息为公开资料整理的示例，仅供行程规划参考。</div>`;
  $("modal").classList.add("open");
}
function closeModal() { $("modal").classList.remove("open"); }
$("modal").onclick = e => { if (e.target === $("modal")) closeModal(); };

/* ---------- 生成 ---------- */
let generating = false;
function genStatus(msg) {
  const el = $("gen-status");
  if (!el) return;
  el.textContent = msg || "";
  el.classList.toggle("show", !!msg);
  if (!msg) el.classList.remove("error");
}
/* 条件没填对时，把提示直接写在按钮下方（预览面板里弹窗可能被拦截，看不到） */
function genError(msg, fieldId) {
  const el = $("gen-status");
  genStatus(msg);
  el.classList.add("error");
  const field = fieldId ? $(fieldId) : null;
  if (field) {
    field.classList.remove("shake");
    void field.offsetWidth;
    field.classList.add("shake");
    field.scrollIntoView({ block: "center", behavior: "smooth" });
  }
}
function genBusy(on, label) {
  const b = $("generate-btn");
  b.disabled = on;
  b.innerHTML = on ? `<span class="spin">✦</span> ${esc(label || "AI 正在规划…")}` : `生成我的行程 <span>→</span>`;
}
function finishTrip() {
  renderRoute();
  renderSpots();
  Object.entries(GUIDE_VIEWS).forEach(([view, render]) => {
    const filter = $(`${view}-city`);
    filter.options[0].text = "行程中的城市";
    filter.value = "";
    render();
  });
  go("route");
}

async function generate() {
  if (generating) return;
  if (!state.cities.length) { genError("请先选择至少一座城市", "city-search"); return; }
  if (!fromValid()) return;
  const s = $("start-date").value, e = $("end-date").value;
  if (!s || !e) { genError("请先选择出发和返程日期，行程会按具体日期来排", s ? "end-date" : "start-date"); return; }
  if (e < s) { genError("返程日期不能早于出发日期", "end-date"); return; }
  if (s < today()) { genError("出发日期不能早于今天", "start-date"); return; }
  const total = Math.min(diffDays(s, e), 31);
  if (total < state.cities.length) { genError(`去 ${state.cities.length} 座城市，天数至少要 ${state.cities.length} 天`, "end-date"); return; }
  state.start = s;
  genStatus("");

  /* AI 服务可用时交给模型规划，否则使用本地规则 */
  const gate = (typeof AI !== "undefined") ? AI.gate() : { ok: false, reason: "offline" };
  if (gate.ok) {
    generating = true; genBusy(true); genStatus("正在连接 AI…");
    AI.record();
    const t0 = Date.now();
    const cities = state.cities.map(n => CITY_DB.find(c => c.n === n)).filter(Boolean);
    const legs = tripLegs(total);
    let chars = 0;
    let out;
    try {
      out = await AI.run(cities, allocate(cities.length, total), s, ev => {
        if (ev.delta) { chars += ev.delta.length; genStatus(`AI 正在规划 ${ev.city}… 已收到 ${chars} 字`); }
        else genStatus(`${ev.done ? "✓" : "⚠"} ${ev.city} ${ev.done ? "规划完成" : "未成功，改用本地规则"}（${ev.index + 1}/${ev.total}）`);
      }, legs);
    } catch (err) {
      out = { results: [], logs: [], stopped: (typeof AI.explain === "function" && AI.explain(err)) || { msg: "AI 暂时不可用" } };
    }
    const anyAI = out.results.some(Boolean);
    state.ai = {
      mode: anyAI ? (out.results.every(Boolean) ? "ai" : "mixed") : "local",
      logs: out.logs || [], ms: Date.now() - t0,
      reason: anyAI ? "" : ((out.stopped && out.stopped.kind) || "login"),
      wait: 0
    };
    if (!anyAI) {
      state.ai.msg = out.stopped && out.stopped.msg ? out.stopped.msg : "AI 暂时不可用";
      state.ai.reason = out.stopped && out.stopped.kind === "fatal" ? "fatal" : "retry";
    }
    state.trip = buildTrip(total, out.results);
    generating = false; genBusy(false); genStatus("");
    finishTrip();
    return;
  }

  /* 触发本地频率控制或 AI 不可用时，使用本地规则生成 */
  state.ai = { mode: "local", reason: gate.reason, wait: gate.wait || 0 };
  state.trip = buildTrip(total, null);
  finishTrip();
}
$("generate-btn").onclick = generate;

/* ---------- 出发城市：输入搜索（支持城市名、拼音全拼、拼音首字母、省份） ---------- */
function fromRow(n) { return Object.hasOwn(DEPART_INDEX, n) ? DEPART_INDEX[n] : null; }
function searchDepart(q) {
  q = (q || "").trim().toLowerCase().replace(/\s+/g, "");
  if (!q) return [];
  const res = [];
  Object.keys(DEPART_INDEX).forEach(n => {
    const r = DEPART_INDEX[n], py = r[6], ini = r[7];
    let s = -1;
    if (n === q) s = 0;
    else if (n.startsWith(q)) s = 1;
    else if (py === q) s = 2;
    else if (py.startsWith(q)) s = 3;
    else if (ini.startsWith(q)) s = 4;
    else if (n.includes(q) || r[1] === q) s = 5;
    else if (py.includes(q) || ini.includes(q)) s = 6;
    if (s >= 0) res.push([s, n, r]);
  });
  res.sort((a, b) => a[0] - b[0] || (a[2][5] && !b[2][5] ? -1 : !a[2][5] && b[2][5] ? 1 : 0));
  return res;
}
function resolveFrom(q) {
  if (fromRow(q)) return q;
  const [match] = searchDepart(q);
  return match && match[0] <= 3 ? match[1] : "";
}
function setFrom(n) {
  state.from = n;
  $("from-city").value = n;
  try { localStorage.setItem("shuyou_from", n); } catch (e) { /* 忽略 */ }
  try {
    const recent = (localStorage.getItem("shuyou_recent_from") || "").split(",").filter(x => x && x !== n);
    localStorage.setItem("shuyou_recent_from", [n].concat(recent).slice(0, 6).join(","));
  } catch (e) { /* 忽略 */ }
}
function departLabel(r) {
  if (r[4]) return `${r[1]} · ${r[4].replace(/国际机场|机场/g, "")} ${r[5]}`;
  return `${r[1]} · 无民航机场（可先到邻近机场）`;
}
function setupFrom() {
  const input = $("from-city"), drop = $("from-drop");
  const saved = (() => { try { return localStorage.getItem("shuyou_from"); } catch (e) { return null; } })();
  state.from = fromRow(saved) ? saved : "深圳";
  let list = [], active = -1, open = false;
  const HOT = ["北京", "上海", "广州", "深圳", "成都", "杭州", "重庆", "西安", "武汉", "南京", "长沙", "郑州", "昆明", "青岛", "厦门", "苏州", "海口", "三亚"].filter(n => fromRow(n));
  function renderHot() {
    const recent = (() => { try { return (localStorage.getItem("shuyou_recent_from") || "").split(",").filter(n => fromRow(n) && n !== state.from).slice(0, 4); } catch (e) { return []; } })();
    drop.innerHTML = `<div class="cs-hint">常用出发地${recent.length ? " · 最近使用" : ""}</div>
      <div class="cs-hot">${recent.map(n => `<button type="button" data-city="${esc(n)}">${esc(n)}</button>`).join("")}${HOT.map(n => `<button type="button" data-city="${esc(n)}">${esc(n)}</button>`).join("")}</div>
      <div class="cs-hint">或直接输入城市名 / 拼音，支持全国 ${DEPART_CITIES.length} 个城市</div>`;
    list = [];
  }
  function renderList(q) {
    const res = searchDepart(q);
    list = res.slice(0, 12).map(x => x[1]);
    active = list.length ? 0 : -1;
    if (!q) { renderHot(); return; }
    drop.innerHTML = res.length
      ? list.map(n => `<div class="cs-item${n === state.from ? " active" : ""}" data-city="${esc(n)}" role="option"><b>${esc(n)}</b><span>${esc(departLabel(fromRow(n)))}</span></div>`).join("")
        + (res.length > list.length ? `<div class="cs-more">还有 ${res.length - list.length} 个相关城市，继续输入可缩小范围</div>` : "")
      : `<div class="cs-empty">没有找到「${esc(q)}」<br>请输入城市全名，例如：成都、乌鲁木齐、呼伦贝尔</div>`;
  }
  function show(q) { renderList(q); drop.classList.add("open"); input.setAttribute("aria-expanded", "true"); open = true; }
  function hide() { drop.classList.remove("open"); input.setAttribute("aria-expanded", "false"); open = false; }
  function pick(n) {
    if (!fromRow(n)) return;
    setFrom(n);
    hide();
    if (state.trip.length && state.start) {
      state.legs = tripLegs(state.trip.length);
      renderRoute();
    }
  }
  function markActive() {
    Array.from(drop.querySelectorAll(".cs-item")).forEach((el, i) => el.classList.toggle("active", i === active));
    const cur = drop.querySelectorAll(".cs-item")[active];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: "nearest" });
  }
  input.value = state.from;
  input.addEventListener("focus", () => { input.select(); show(""); });
  input.addEventListener("input", () => show(input.value));
  input.addEventListener("blur", () => {
    // 延后关闭，让下拉项的 click 先触发
    setTimeout(() => {
      hide();
      const q = input.value.trim();
      const n = resolveFrom(q);
      if (n) {
        if (n !== state.from || input.value !== n) pick(n);
        return;
      }
      if (q) { genError(`没有找到「${q}」，已保留出发地为「${state.from}」，请从下拉列表中选择`, "from-city"); }
      input.value = state.from;
    }, 150);
  });
  input.addEventListener("keydown", e => {
    if (e.isComposing) return;
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) { show(input.value === state.from ? "" : input.value); if (e.key === "Enter") e.preventDefault(); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (list.length) { active = (active + (e.key === "ArrowDown" ? 1 : list.length - 1)) % list.length; markActive(); }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && list[active]) pick(list[active]);
      else if (fromRow(input.value.trim())) pick(input.value.trim());
    } else if (e.key === "Escape") { hide(); input.value = state.from; }
  });
  // 用 mousedown，在输入框失焦之前拿到点击
  drop.addEventListener("mousedown", e => {
    const el = e.target.closest("[data-city]");
    if (!el) return;
    e.preventDefault();
    pick(el.dataset.city);
  });
  document.addEventListener("touchstart", e => { if (open && !$("from-box").contains(e.target)) hide(); }, { passive: true });
}
/* 校验出发城市；返回 true 表示有效 */
function fromValid() {
  const input = $("from-city");
  const n = resolveFrom(input.value.trim());
  if (!n) {
    genError("请从下拉列表中选择出发城市", "from-city");
    return false;
  }
  if (n !== state.from || input.value !== n) setFrom(n);
  return true;
}

/* ---------- 初始化 ---------- */
function init() {
  $("stat-city").textContent = CITY_DB.length;
  $("city-count").textContent = CITY_DB.length + " 座城市";
  setupDates();
  setupFrom();
  bindSeg("group-row", "group", false);
  bindSeg("interest-row", "interests", true);
  bindSeg("budget-row", "budget", false);
  renderChosen(); renderHot();
  renderRoute(); renderSpots(); setupGuides();
  if (typeof AI !== "undefined") AI.checkService();
}
init();
