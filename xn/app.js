const STATUS = {
  healthy: { label: "健康", className: "healthy" },
  warning: { label: "亚健康", className: "warning" },
  abnormal: { label: "异常", className: "abnormal" },
};

const CALENDAR_COLUMNS = 31;
const CALENDAR_DATA_MAX_KEY = formatDateKey(addDays(new Date(), -1));

const state = {
  view: "region",
  dataDate: {
    overview: CALENDAR_DATA_MAX_KEY,
    region: CALENDAR_DATA_MAX_KEY,
    station: CALENDAR_DATA_MAX_KEY,
  },
  selectedDay: {
    overview: CALENDAR_DATA_MAX_KEY,
    region: CALENDAR_DATA_MAX_KEY,
    station: CALENDAR_DATA_MAX_KEY,
  },
  drawerOpen: false,
  activeOrderId: null,
  thresholdOpen: false,
  datePickerOpen: null,
  datePickerMonth: {
    overview: getDatePickerMonthKey(CALENDAR_DATA_MAX_KEY),
    region: getDatePickerMonthKey(CALENDAR_DATA_MAX_KEY),
    station: getDatePickerMonthKey(CALENDAR_DATA_MAX_KEY),
  },
  rcdBatchMode: false,
  selectedInverterIds: [],
  expandedInverterId: "INV-05",
  workOrders: [
    {
      id: "WO-20260704-001",
      title: "1#逆变器组串4电流离散率过高",
      type: "发电偏低",
      device: "NB-A255-01",
      createdAt: "2026-07-04 10:30",
      status: "待处理",
    },
    {
      id: "WO-20260704-002",
      title: "2#逆变器通信中断",
      type: "设备离线",
      device: "NB-A255-02",
      createdAt: "2026-07-04 09:15",
      status: "消缺中",
    },
    {
      id: "WO-20260703-005",
      title: "3#逆变器组串1电压异常",
      type: "组串异常",
      device: "NB-A255-03",
      createdAt: "2026-07-03 14:20",
      status: "已闭环",
    },
  ],
};

const heatmaps = {
  overview: [
    { month: "2026年07月", statuses: days({ 3: "warning", 5: "abnormal", 6: "abnormal" }) },
    {
      month: "2026年06月",
      statuses: days({
        2: "warning",
        4: "abnormal",
        5: "warning",
        7: "warning",
        9: "abnormal",
        10: "warning",
        12: "warning",
        14: "warning",
        16: "abnormal",
        17: "warning",
        19: "warning",
        22: "abnormal",
        23: "abnormal",
        24: "warning",
        27: "warning",
        30: "warning",
      }),
    },
    {
      month: "2026年05月",
      statuses: days({
        2: "warning",
        4: "warning",
        6: "abnormal",
        7: "abnormal",
        10: "abnormal",
        12: "abnormal",
        14: "abnormal",
        16: "warning",
        19: "abnormal",
        21: "abnormal",
        23: "warning",
        25: "warning",
        28: "abnormal",
        29: "abnormal",
      }),
    },
  ],
  region: [
    {
      month: "2026年07月",
      statuses: days({ 1: "warning", 8: "warning", 10: "abnormal", 12: "warning", 17: "abnormal" }),
    },
    { month: "2026年06月", statuses: days({ 11: "warning" }) },
    { month: "2026年05月", statuses: days({ 8: "warning", 15: "warning", 22: "warning", 27: "warning", 28: "abnormal" }) },
  ],
  station: [
    { month: "2026年07月", statuses: days({ 3: "warning", 5: "abnormal", 6: "abnormal" }) },
    { month: "2026年06月", statuses: days({ 4: "warning", 5: "abnormal", 18: "warning", 21: "warning", 23: "abnormal" }) },
    { month: "2026年05月", statuses: days({ 6: "warning", 7: "warning", 28: "warning", 29: "warning" }) },
  ],
};

const overviewMetrics = [
  { label: "累计并网容量", value: "850", unit: "MWp" },
  { label: "亚健康/异常场站数", value: "86", unit: "座", tone: "red" },
  { label: "全网综合系统效率(PR)", value: "85.2%", unit: "" },
  { label: "当月累计发电量", value: "5.2", unit: "GWh", tone: "blue" },
];

const regionMetrics = [
  { label: "管辖并网容量", value: "320", unit: "MWp" },
  { label: "区域综合系统效率(PR)", value: "86.1%", unit: "" },
  { label: "当月预计损失电量", value: "1.8", unit: "MWh", tone: "red" },
];

const stationInverterConfig = {
  brand: "华为",
  capacity: "33kW",
  total: 14,
  totalStrings: 84,
  stringsPerInverter: 6,
};

const stationMetrics = [
  { label: "场站并网容量", value: "0.49", unit: "MWp" },
  { label: "总逆变器数", value: String(stationInverterConfig.total), unit: "台" },
  { label: "亚健康/异常设备数", value: "1", unit: "台", tone: "red" },
  { label: "场站系统效率(PR)", value: "88.5%", unit: "" },
  { label: "场站今日发电量", value: "1,245", unit: "kWh", tone: "blue" },
];

const areas = [
  { name: "浙江大区", capacity: "320 MWp", pr: "86.1%", todos: 12, actionable: true },
  { name: "江苏大区", capacity: "150 MWp", pr: "85.4%", todos: 5, actionable: false },
];

const stations = [
  { name: "海宁铭孚金属", capacity: "0.49 MWp", rate: "88.5%", tag: "存在异常设备", tagTone: "orange", abnormal: 1, actionable: true },
  { name: "杭州湾新区场站", capacity: "1.2 MWp", rate: "92.1%", tag: "运行健康", tagTone: "green", abnormal: 0, actionable: false },
  { name: "嘉兴平湖场站", capacity: "0.8 MWp", rate: "85.4%", tag: "存在异常设备", tagTone: "red", abnormal: 3, actionable: false },
];

const stringRcdLevels = [
  { key: "healthy", label: "健康", range: "RCD≤10%" },
  { key: "warning", label: "亚健康", range: "RCD 10%-20%" },
  { key: "abnormal", label: "异常", range: "RCD≥20%" },
];

const stationStringRcdCounts = {
  healthy: 67,
  warning: 13,
  abnormal: 4,
};

const generationTargetLevels = [
  { key: "qualified", tone: "healthy", label: "达标", range: "发电量偏差≤10%" },
  { key: "alarm", tone: "warning", label: "告警", range: "发电量偏差10%-20%" },
  { key: "severe", tone: "abnormal", label: "严重", range: "发电量偏差≥20%" },
];

const generationTargetCounts = {
  qualified: 60,
  alarm: 18,
  severe: 6,
};

const TIMELINE_INTERVAL_MINUTES = 10;
const TIMELINE_POINT_COUNT = (24 * 60) / TIMELINE_INTERVAL_MINUTES;
const timelineLabels = Array.from({ length: 13 }, (_, index) => `${padDay(index * 2)}:00`);

const strings = [
  { name: "组串 1", status: "healthy", voltage: "650V", current: "12.4A", rcd: "2.1%", activeStart: pointAt(6, 20), activeEnd: pointAt(18, 50) },
  { name: "组串 2", status: "healthy", voltage: "648V", current: "12.3A", rcd: "2.5%", activeStart: pointAt(6, 20), activeEnd: pointAt(18, 50) },
  { name: "组串 3", status: "healthy", voltage: "644V", current: "11.8A", rcd: "5.8%", activeStart: pointAt(6, 20), activeEnd: pointAt(17, 30) },
  {
    name: "组串 4",
    status: "warning",
    voltage: "640V",
    current: "9.7A",
    rcd: "15.6%",
    activeStart: pointAt(6, 20),
    activeEnd: pointAt(17, 0),
    warningFrom: pointAt(14, 30),
    warningTo: pointAt(16, 30),
  },
  {
    name: "组串 5",
    status: "abnormal",
    voltage: "638V",
    current: "8.9A",
    rcd: "22.4%",
    activeStart: pointAt(6, 20),
    activeEnd: pointAt(16, 30),
    abnormalFrom: pointAt(13, 0),
    abnormalTo: pointAt(15, 0),
  },
  { name: "组串 6", status: "healthy", voltage: "649V", current: "12.2A", rcd: "2.4%", activeStart: pointAt(6, 20), activeEnd: pointAt(18, 50) },
];

const inverterDevices = Array.from({ length: stationInverterConfig.total }, (_, index) => {
  const number = index + 1;
  const id = `INV-${padDay(number)}`;
  const base = {
    id,
    name: `NB${padDay(number)}`,
    model: `NB-A255-${padDay(Math.ceil(number / 5))}`,
    status: "healthy",
    statusText: "健康",
    activeStart: pointAt(5, 30),
    activeEnd: pointAt(16, 30),
  };
  if (number === 4 || number === 11) {
    return {
      ...base,
      status: "warning",
      statusText: "亚健康",
      activeStart: pointAt(6, 0),
      activeEnd: pointAt(17, 20),
      warningFrom: pointAt(11, 20),
      warningTo: pointAt(13, 0),
    };
  }
  if (number === 5 || number === 13) {
    return {
      ...base,
      status: "abnormal",
      statusText: "异常",
      activeStart: pointAt(5, 20),
      activeEnd: pointAt(15, 50),
      abnormalFrom: pointAt(11, 20),
      abnormalTo: pointAt(13, 0),
    };
  }
  return base;
});

function days(overrides = {}, fallback = "healthy") {
  return Array.from({ length: CALENDAR_COLUMNS }, (_, index) => overrides[index + 1] || fallback);
}

function pointAt(hour, minute = 0) {
  return Math.floor((hour * 60 + minute) / TIMELINE_INTERVAL_MINUTES);
}

function addDays(date, dayCount) {
  const next = new Date(date);
  next.setDate(next.getDate() + dayCount);
  return next;
}

function formatDateKey(date) {
  const parts = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = (type) => parts.find((part) => part.type === type)?.value || "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

function parseDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return { year, month, day };
}

function formatDateDisplay(key) {
  const { year, month, day } = parseDateKey(key);
  return `${year}年${padDay(month)}月${padDay(day)}日`;
}

function getDatePickerMonthKey(dateKey) {
  const { year, month } = parseDateKey(dateKey);
  return `${year}-${padDay(month)}`;
}

function parseDatePickerMonthKey(key) {
  const [year, month] = key.split("-").map(Number);
  return { year, month };
}

function shiftDatePickerMonth(monthKey, offset) {
  const { year, month } = parseDatePickerMonthKey(monthKey);
  const date = new Date(year, month - 1 + offset, 1);
  return `${date.getFullYear()}-${padDay(date.getMonth() + 1)}`;
}

function formatDatePickerMonth(monthKey) {
  const { year, month } = parseDatePickerMonthKey(monthKey);
  return `${year}年${padDay(month)}月`;
}

function getDatePickerCells(monthKey) {
  const { year, month } = parseDatePickerMonthKey(monthKey);
  const firstDay = new Date(year, month - 1, 1).getDay();
  const totalDays = new Date(year, month, 0).getDate();
  return Array.from({ length: 42 }, (_, index) => {
    const day = index - firstDay + 1;
    if (day < 1 || day > totalDays) return null;
    return `${year}-${padDay(month)}-${padDay(day)}`;
  });
}

function parseMonth(month) {
  const match = month.match(/^(\d{4})年(\d{2})月$/);
  return {
    year: Number(match?.[1] || 0),
    month: Number(match?.[2] || 0),
  };
}

function daysInMonth(month) {
  const { year, month: monthNumber } = parseMonth(month);
  return new Date(year, monthNumber, 0).getDate();
}

function getHeatmapRows(view) {
  const anchorDate = state.dataDate[view] || CALENDAR_DATA_MAX_KEY;
  return [0, -1, -2].map((offset) => {
    const month = shiftMonth(anchorDate, offset);
    const preset = heatmaps[view]?.find((item) => item.month === month);
    return preset || { month, statuses: generateStatuses(view, month) };
  });
}

function shiftMonth(dateKey, offset) {
  const { year, month } = parseDateKey(dateKey);
  const date = new Date(year, month - 1 + offset, 1);
  return `${date.getFullYear()}年${padDay(date.getMonth() + 1)}月`;
}

function generateStatuses(view, month) {
  const { year, month: monthNumber } = parseMonth(month);
  const viewSeed = { overview: 3, region: 9, station: 15 }[view] || 0;
  return Array.from({ length: CALENDAR_COLUMNS }, (_, index) => {
    const day = index + 1;
    const seed = (year * 11 + monthNumber * 17 + day * 7 + viewSeed) % 31;
    if (seed === 0 || seed === 6) return "abnormal";
    if (seed === 3 || seed === 12 || seed === 21) return "warning";
    return "healthy";
  });
}

function getCalendarDay(row, day, maxDateKey, selectedDateKey) {
  const keyPrefix = monthKey(row.month);
  const key = `${keyPrefix}-${padDay(day)}`;

  if (day > daysInMonth(row.month)) {
    return {
      key,
      blank: true,
    };
  }

  if (key > maxDateKey) {
    return {
      key,
      label: "未到数据日",
      className: "empty",
      disabled: true,
      modifier: "is-disabled is-future",
    };
  }

  const status = row.statuses[day - 1] || "healthy";
  const statusInfo = STATUS[status] || { label: "暂无数据", className: "empty" };
  return {
    key,
    label: statusInfo.label,
    className: statusInfo.className,
    disabled: false,
    modifier: key === selectedDateKey ? "selected" : "",
  };
}

function monthKey(month) {
  return month.replace("年", "-").replace("月", "");
}

function padDay(day) {
  return String(day).padStart(2, "0");
}

function formatMonthLabel(month) {
  return month.replace("年", " - ").replace("月", "");
}

function icon(name) {
  const icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 21h18"/><path d="M5 21V8l5 4V8l5 4V6"/><path d="M15 6h4v15"/><path d="M8 18h1"/><path d="M12 18h1"/><path d="M16 18h1"/></svg>',
    enter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><path d="M12 17h.01"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 8a1.65 1.65 0 0 0-.33-1.82l-.06-.06A2 2 0 1 1 7.04 3.3l.06.06A1.65 1.65 0 0 0 8.92 3a1.65 1.65 0 0 0 1-1.51V1a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 8a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="4"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="m4.93 4.93 2.12 2.12"/><path d="m16.95 16.95 2.12 2.12"/><path d="M2 12h3"/><path d="M19 12h3"/><path d="m4.93 19.07 2.12-2.12"/><path d="m16.95 7.05 2.12-2.12"/></svg>',
  };
  return icons[name] || "";
}

function render() {
  const root = document.getElementById("app");
  root.innerHTML = `
    <div class="app-shell">
      ${renderLeftRail()}
      <div class="workspace-column">
        ${renderHeader()}
        ${state.view === "region" ? renderRegion() : ""}
        ${state.view === "station" ? renderStation() : ""}
      </div>
      ${renderAssistantPanel()}
      ${state.drawerOpen ? renderWorkOrderDrawer() : ""}
      ${state.activeOrderId ? renderWorkOrderModal() : ""}
      ${state.thresholdOpen ? renderThresholdModal() : ""}
    </div>
  `;
}

function renderLeftRail() {
  return `
    <aside class="left-rail" aria-label="系统左侧导航">
      <div class="left-rail-dark" aria-hidden="true"></div>
      <div class="left-rail-tools">
        <div class="rail-profile">
          <button class="rail-operator" type="button" onclick="toast('运维账号：运行中')" aria-label="运维账号">
            <span class="operator-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8.4" r="3.5" fill="currentColor"/>
                <path d="M5.4 19.2c.8-3.3 3.1-5 6.6-5s5.8 1.7 6.6 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="operator-status" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </aside>
  `;
}

function renderHeader() {
  return `
    <header class="topbar">
      <button class="board-title" type="button" onclick="go('region')" aria-label="返回全部场站">
        分布式光伏场站健康度看板
      </button>
      <nav class="selector-group" aria-label="筛选路径">
        <button class="selector-item" type="button" onclick="go('region')">全部场站 <span class="chevron"></span></button>
        <button class="selector-item wide" type="button" onclick="go('station')">海宁铭孚金属 <span class="chevron"></span></button>
      </nav>
    </header>
  `;
}

function renderAssistantPanel() {
  return `
    <aside class="assistant-panel" aria-label="智能运维助手">
      <section class="assistant-suggestion">
        <div class="assistant-title-row">
          <span class="assistant-orb">AI</span>
          <strong>我可以帮你做这些...</strong>
          <button class="assistant-close" type="button" onclick="toast('智能助手已固定展示')" aria-label="关闭智能助手">×</button>
        </div>
        <div class="assistant-prompts">
          <h2>你可能想问这些问题</h2>
          <button type="button" onclick="toast('正在分析场站今日发电量')">海宁铭孚金属今日发电量是多少?</button>
          <button type="button" onclick="toast('正在分析组串离散率异常')">当前组串离散率异常有几路?</button>
          <button type="button" onclick="toast('正在分析发电达标统计')">发电达标统计中告警和严重各多少路?</button>
        </div>
      </section>

      <div class="assistant-spacer" aria-hidden="true"></div>

      <div class="assistant-input">
        <textarea rows="3" placeholder="请直接提问，或者输入 / 唤起指令" aria-label="向智能助手提问"></textarea>
        <div class="assistant-tools">
          <button type="button" onclick="toast('已开启深度思考模式')">深度思考</button>
          <button type="button" onclick="toast('已开启联网搜索')">联网搜索</button>
          <button class="assistant-send" type="button" onclick="toast('问题已发送')">↗</button>
        </div>
      </div>
    </aside>
  `;
}

function renderOverview() {
  return `
    <main class="page">
      ${renderHeatmap("overview")}
      ${renderMetrics(overviewMetrics)}
      <section>
        <div class="list">
          ${areas
            .map(
              (area, index) => `
                <article class="area-row card">
                  <div class="asset-sequence" aria-hidden="true">${padDay(index + 1)}</div>
                  <div>
                    <h2 class="row-title">${area.name}</h2>
                    <div class="row-meta">
                      <span>管辖并网容量: <strong>${area.capacity}</strong></span>
                      <span>区域综合系统效率(PR): <strong>${area.pr}</strong></span>
                    </div>
                  </div>
                  <button class="row-enter-action" type="button" aria-label="进入${area.name}场站管理" title="进入" onclick="${area.actionable ? "go('region')" : "toast('截图未包含江苏大区下钻页，已保留当前识别信息')"}">
                    ${icon("enter")}
                  </button>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function renderRegion() {
  return `
    <main class="page">
      ${renderHeatmap("region")}
      ${renderMetrics(regionMetrics)}
      <section>
        <div class="list">
          ${stations
            .map(
              (station, index) => `
                <article class="station-row card">
                  <div class="asset-sequence" aria-hidden="true">${padDay(index + 1)}</div>
                  <div>
                    <h2 class="row-title">${station.name}</h2>
                    <div class="row-meta">
                      <span>场站并网容量: <strong>${station.capacity}</strong></span>
                    </div>
                  </div>
                  <button class="row-enter-action" type="button" aria-label="进入${station.name}监控" title="进入" onclick="${station.actionable ? "go('station')" : "toast('该截图只展示了海宁铭孚金属监控页')"}">
                    ${icon("enter")}
                  </button>
                </article>
              `
            )
            .join("")}
        </div>
      </section>
    </main>
  `;
}

function renderStation() {
  return `
    <main class="page station-page">
      ${renderHeatmap("station")}
      ${renderMetrics(stationMetrics)}
      ${renderStationStringRcdCard()}
      <section>
        <div class="diagnostic-action-row">
          <div class="station-actions">
            <button class="neutral-action station-export-action ${state.rcdBatchMode ? "active" : ""}" type="button" onclick="handleBatchRcdExport()">${icon("download")} 批量导出日离散率</button>
            <button class="neutral-action station-export-action" type="button" onclick="exportGenerationPowerData()">${icon("download")} 导出发电量</button>
          </div>
        </div>
        ${state.rcdBatchMode ? renderBatchExportToolbar() : ""}
        ${renderDeviceDiagnostic()}
      </section>
    </main>
  `;
}

function renderHeatmap(view) {
  const rows = getHeatmapRows(view);
  const dataDate = state.dataDate[view] || CALENDAR_DATA_MAX_KEY;
  const isLatestData = dataDate === CALENDAR_DATA_MAX_KEY;
  const pickerOpen = state.datePickerOpen === view;
  return `
    <section class="status-board card" aria-label="场站健康日历">
      <div class="status-board-head">
        <div class="status-board-title">场站健康日历</div>
        <div class="status-board-tools">
          <div class="data-date-control ${pickerOpen ? "open" : ""}" data-current="${isLatestData ? "true" : "false"}">
            <button
              class="data-date-trigger"
              type="button"
              onclick="toggleDatePicker('${view}', event)"
              aria-expanded="${pickerOpen}"
              aria-haspopup="dialog"
              aria-label="选择日期，当前${formatDateDisplay(dataDate)}"
            >
              <span class="data-date-field">
                <span class="data-date-value">${formatDateDisplay(dataDate)}</span>
                <svg class="date-control-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 2v2M11 2v2M3.25 6.25h9.5M4.2 3.25h7.6c.8 0 1.45.65 1.45 1.45v7.1c0 .8-.65 1.45-1.45 1.45H4.2c-.8 0-1.45-.65-1.45-1.45V4.7c0-.8.65-1.45 1.45-1.45Z" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="data-date-note">${isLatestData ? "T-1" : "历史日期"}</span>
            </button>
            ${pickerOpen ? renderDatePicker(view, dataDate) : ""}
          </div>
          <div class="legend">
            ${Object.values(STATUS)
              .map((item) => `<span class="legend-item"><span class="legend-dot status-${item.className}"></span>${item.label}</span>`)
              .join("")}
          </div>
        </div>
      </div>
      <div class="calendar-grid">
        <div class="month-axis">月份</div>
        ${Array.from({ length: CALENDAR_COLUMNS }, (_, index) => `<div class="day-header">${index + 1}</div>`).join("")}
        ${rows
          .map((row) => {
            return `
              <div class="month-label">${formatMonthLabel(row.month)}</div>
              ${Array.from({ length: CALENDAR_COLUMNS }, (_, index) => {
                  const day = index + 1;
                  const dayInfo = getCalendarDay(row, day, dataDate, state.selectedDay[view]);
                  if (dayInfo.blank) {
                    return `<span class="day-cell day-cell-blank" aria-hidden="true"></span>`;
                  }
                  const disabledAttr = dayInfo.disabled ? " disabled" : "";
                  const clickAttr = dayInfo.disabled ? "" : ` onclick="selectDay('${view}', '${dayInfo.key}')"`;
                  return `
                    <button
                      class="day-cell status-${dayInfo.className} ${dayInfo.modifier}"
                      type="button"
                      title="${row.month}${day}日 ${dayInfo.label}"
                      aria-label="${row.month}${day}日 ${dayInfo.label}"
                      ${disabledAttr}${clickAttr}
                    ></button>
                  `;
                })
                .join("")}
            `;
          })
          .join("")}
      </div>
    </section>
  `;
}

function renderDatePicker(view, selectedDateKey) {
  const monthKey = state.datePickerMonth[view] || getDatePickerMonthKey(selectedDateKey);
  const maxMonthKey = getDatePickerMonthKey(CALENDAR_DATA_MAX_KEY);
  const previousMonth = shiftDatePickerMonth(monthKey, -1);
  const nextMonth = shiftDatePickerMonth(monthKey, 1);
  const nextDisabled = nextMonth > maxMonthKey;
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  return `
    <div class="date-picker-popover" role="dialog" aria-label="选择数据日期" onclick="event.stopPropagation()">
      <div class="date-picker-head">
        <button class="date-picker-nav" type="button" onclick="changeDatePickerMonth('${view}', -1, event)" aria-label="上个月">‹</button>
        <strong>${formatDatePickerMonth(monthKey)}</strong>
        <button class="date-picker-nav" type="button" onclick="changeDatePickerMonth('${view}', 1, event)" aria-label="下个月"${nextDisabled ? " disabled" : ""}>›</button>
      </div>
      <div class="date-picker-weekdays">
        ${weekdays.map((weekday) => `<span>${weekday}</span>`).join("")}
      </div>
      <div class="date-picker-days">
        ${getDatePickerCells(monthKey)
          .map((key) => {
            if (!key) return `<span class="date-picker-day blank" aria-hidden="true"></span>`;
            const { day } = parseDateKey(key);
            const disabled = key > CALENDAR_DATA_MAX_KEY;
            const selected = key === selectedDateKey;
            return `
              <button
                class="date-picker-day ${selected ? "selected" : ""}"
                type="button"
                onclick="selectDatePickerDate('${view}', '${key}', event)"
                aria-label="${formatDateDisplay(key)}"
                ${disabled ? "disabled" : ""}
              >${day}</button>
            `;
          })
          .join("")}
      </div>
      <div class="date-picker-foot">
        <span>最大可选 ${formatDateDisplay(CALENDAR_DATA_MAX_KEY)}</span>
        <button type="button" onclick="selectDatePickerDate('${view}', '${CALENDAR_DATA_MAX_KEY}', event)">回到T-1</button>
      </div>
    </div>
  `;
}

function renderMetrics(metrics) {
  return `
    <section class="metrics" aria-label="关键指标">
      ${metrics
        .map(
          (metric) => `
            <article class="metric-card card">
              <div class="metric-label">${metric.label}</div>
              <div class="metric-value ${metric.tone || ""}">
                <span>${metric.value}</span>
                ${metric.unit ? `<span class="unit">${metric.unit}</span>` : ""}
              </div>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderDeviceDiagnostic() {
  return `
    <div class="diagnostic-stack">
      <div class="inverter-list" aria-label="逆变器运行列表">
        ${inverterDevices.map((device, index) => renderInverterCard(device, index)).join("")}
      </div>
      ${renderInverterPagination()}
    </div>
  `;
}

function renderBatchExportToolbar() {
  return `
    <div class="batch-export-toolbar" aria-label="批量导出选择状态">
      <span class="batch-export-count">已选 ${state.selectedInverterIds.length} 台逆变器</span>
      <button class="batch-cancel-action" type="button" onclick="cancelBatchRcdExport()">取消选择</button>
    </div>
  `;
}

function renderStationStringRcdCard() {
  const stats = getStationStringRcdStats();
  const total = stationInverterConfig.totalStrings;
  const healthyEnd = stats[0]?.percent || 0;
  const warningEnd = healthyEnd + (stats[1]?.percent || 0);
  return `
    <div class="station-summary-grid" aria-label="场站统计图表">
      <article class="station-rcd-card card" aria-label="组串离散率统计">
        <div class="station-rcd-head">
          <div>
            <h2>组串离散率统计</h2>
          </div>
        </div>
        <div class="station-rcd-body">
          <div class="station-rcd-donut" style="--healthy-end: ${healthyEnd}%; --warning-end: ${warningEnd}%;">
            <div class="station-rcd-total">
              <strong>${total}</strong>
              <span>总组串(路)</span>
            </div>
          </div>
          <div class="station-rcd-list">
            ${stats.map(renderStationStringRcdRow).join("")}
          </div>
        </div>
      </article>
      <article class="target-stat-card card" aria-label="发电达标统计">
        ${renderGenerationTargetChart()}
      </article>
    </div>
  `;
}

function renderGenerationTargetChart() {
  const stats = getGenerationTargetStats();
  const qualifiedEnd = stats[0]?.percent || 0;
  const alarmEnd = qualifiedEnd + (stats[1]?.percent || 0);
  return `
    <div class="target-stat-head">
      <div>
        <h2>发电达标统计</h2>
      </div>
    </div>
    <div class="target-stat-body">
      <div class="target-stat-donut" style="--qualified-end: ${qualifiedEnd}%; --alarm-end: ${alarmEnd}%;">
        <div class="target-stat-total">
          <strong>${stationInverterConfig.total}<span>台</span></strong>
          <em>总逆变器</em>
        </div>
      </div>
      <div class="target-stat-list">
        ${stats.map(renderGenerationTargetRow).join("")}
      </div>
    </div>
  `;
}

function getGenerationTargetStats() {
  const total = stationInverterConfig.totalStrings;
  return generationTargetLevels.map((level) => {
    const count = generationTargetCounts[level.key] || 0;
    const percent = total ? (count / total) * 100 : 0;
    return {
      ...level,
      count,
      percent,
      percentText: formatWholeRatio(percent),
    };
  });
}

function renderGenerationTargetRow(item) {
  return `
    <div class="target-stat-row ${item.tone}">
      <div class="station-rcd-label">
        <i aria-hidden="true"></i>
        <span>${item.label}</span>
        <em>(${item.range})</em>
      </div>
      <strong>${item.count}</strong>
    </div>
  `;
}

function getStationStringRcdStats() {
  const total = stationInverterConfig.totalStrings;
  return stringRcdLevels.map((level) => {
    const count = stationStringRcdCounts[level.key] || 0;
    const percent = total ? (count / total) * 100 : 0;
    return {
      ...level,
      count,
      percent,
      percentText: formatWholeRatio(percent),
    };
  });
}

function renderStationStringRcdRow(item) {
  return `
    <div class="station-rcd-row ${item.key}">
      <div class="station-rcd-label">
        <i aria-hidden="true"></i>
        <span>${item.label}</span>
        <em>(${item.range})</em>
      </div>
      <strong>${item.count}<span>路</span></strong>
      <b>${item.percentText}</b>
    </div>
  `;
}

function renderInverterCard(device, index) {
  const expanded = state.expandedInverterId === device.id;
  const rowNumber = index + 1;
  const selected = state.selectedInverterIds.includes(device.id);
  return `
    <article class="inverter-card ${expanded ? "expanded" : ""}" data-inverter-id="${device.id}" aria-label="第${rowNumber}条逆变器数据 ${device.name}">
      <div class="inverter-card-head">
        <div class="inverter-main">
          ${
            state.rcdBatchMode
              ? `<label class="inverter-select" aria-label="选择${device.name}导出日离散率">
                  <input type="checkbox" ${selected ? "checked" : ""} onchange="toggleBatchInverter('${device.id}', this.checked, event)" />
                  <span aria-hidden="true"></span>
                </label>`
              : ""
          }
          <div class="inverter-sequence" aria-hidden="true">
            <span>${String(rowNumber).padStart(2, "0")}</span>
          </div>
          <div class="inverter-copy">
            <div class="inverter-title-line">
              <h2 class="inverter-title">${device.name}</h2>
              <span class="mini-tag ${device.status}">${device.statusText}</span>
            </div>
            <div class="inverter-specs" aria-label="逆变器配置">${device.model} | ${stationInverterConfig.brand} ${stationInverterConfig.capacity} | 本机 ${stationInverterConfig.stringsPerInverter}路组串</div>
          </div>
        </div>
        <div class="inverter-metrics">
          ${deviceMetric("今日发电", "1245", "kWh")}
          ${deviceMetric("损失电量", "12.5", "kWh", "red")}
          ${deviceMetric("综合效率 (PR)", "82.4", "%")}
          ${deviceMetric("等效利用小时", "4.2", "h")}
          ${deviceMetric("逆变器CD", "5.2", "%")}
        </div>
        <div class="inverter-actions">
          <button class="inverter-diagnose-button" type="button" onclick="toast('${device.name} 诊断已加入队列')">诊断</button>
          <button
            class="analysis-button ${expanded ? "expanded" : ""}"
            type="button"
            data-action="toggle-inverter-strings"
            onclick="toggleInverterStrings('${device.id}')"
            aria-expanded="${expanded}"
            aria-label="${expanded ? "收起组串" : "展开组串"}"
            title="${expanded ? "收起组串" : "展开组串"}"
          >
            <span class="button-chevron" aria-hidden="true"></span>
          </button>
        </div>
      </div>
      <div class="inverter-timeline">
        ${renderTimeLabels(timelineLabels)}
        ${renderBars(device.activeStart, device.activeEnd, device)}
      </div>
      ${expanded ? renderInverterStringsPanel(device) : ""}
    </article>
  `;
}

function renderInverterStringsPanel(device) {
  return `
    <section class="strings-panel" aria-label="${device.name}下属组串运行热力图">
      <div class="strings-panel-head">
        <h3 class="strings-panel-title">下属组串运行热力图</h3>
        <div class="inline-legend compact">
          <span><i class="legend-dot status-healthy"></i>健康（≤10%）</span>
          <span><i class="legend-dot status-warning"></i>亚健康（10%-20%）</span>
          <span><i class="legend-dot status-abnormal"></i>异常（≥20%）</span>
        </div>
      </div>
      <div class="strings-panel-list">
        ${strings.map(renderStringRow).join("")}
      </div>
    </section>
  `;
}

function formatWholeRatio(value) {
  return `${Math.round(value)}%`;
}

function renderInverterPagination() {
  return `
    <div class="inverter-pagination" aria-label="逆变器分页">
      <span>共${stationInverterConfig.total}台</span>
      <button type="button" aria-label="上一页" disabled>‹</button>
      <button class="active" type="button" aria-current="page">1</button>
      <button type="button" aria-label="下一页" disabled>›</button>
      <button class="page-size" type="button">每页20条⌄</button>
    </div>
  `;
}

function deviceMetric(label, value, unit, tone = "") {
  return `
    <div class="device-metric">
      <div class="device-metric-label">${label}</div>
      <div class="device-metric-value ${tone}">
        ${value}${unit ? ` <span class="unit">${unit}</span>` : ""}
      </div>
    </div>
  `;
}

function renderTimeLabels(labels = timelineLabels) {
  return `
    <div class="time-labels" style="--time-columns: ${labels.length}">
      ${labels.map((label) => `<span>${label}</span>`).join("")}
    </div>
  `;
}

function renderBars(activeStart, activeEnd, options = {}) {
  const segments = Array.from({ length: TIMELINE_POINT_COUNT }, (_, index) => {
    let status = "";
    if (index >= activeStart && index <= activeEnd) status = "status-healthy";
    if (options.warningFrom !== undefined && index >= options.warningFrom && index <= options.warningTo) status = "status-warning";
    if (options.abnormalFrom !== undefined && index >= options.abnormalFrom && index <= options.abnormalTo) status = "status-abnormal";
    return `<span class="segment ${status}"></span>`;
  }).join("");
  return `<div class="bar-strip" style="--timeline-points: ${TIMELINE_POINT_COUNT}" aria-hidden="true">${segments}</div>`;
}

function renderStringRow(item) {
  return `
    <article class="string-row ${item.status === "healthy" ? "" : item.status}">
      <div class="string-meta">
        <span class="string-name">${item.name}</span>
        <button class="string-diagnose-button" type="button" onclick="toast('${item.name} 诊断已加入队列')">诊断</button>
      </div>
      <div class="string-bars">
        ${renderTimeLabels(timelineLabels)}
        ${renderBars(item.activeStart, item.activeEnd, item)}
      </div>
    </article>
  `;
}

function renderWorkOrderDrawer() {
  return `
    <aside class="drawer-layer" aria-label="消缺工单列表">
      <button class="drawer-scrim" type="button" onclick="closeDrawer()" aria-label="关闭消缺工单列表"></button>
      <div class="drawer">
        ${state.workOrders.map((order, index) => renderOrderCard(order, index + 1)).join("")}
      </div>
    </aside>
  `;
}

function renderOrderCard(order, index) {
  return `
    <button class="work-order-card" type="button" onclick="openOrder('${order.id}')">
      <div class="work-order-top">
        <div class="work-order-title">${index}#${order.title.replace(/^\d#/, "")}</div>
        <span class="order-badge ${badgeClass(order.status)}">${order.status}</span>
      </div>
      <div class="work-order-lines">
        <div>工单单号: ${order.id}</div>
        <div>异常类型: ${order.type}</div>
        <div>关联设备: ${order.device}</div>
        <div>创建时间: ${order.createdAt}</div>
      </div>
    </button>
  `;
}

function badgeClass(status) {
  if (status === "消缺中") return "progress";
  if (status === "已闭环") return "closed";
  return "pending";
}

function renderWorkOrderModal() {
  const order = state.workOrders.find((item) => item.id === state.activeOrderId);
  if (!order) return "";
  const isProgress = order.status === "消缺中";
  const isClosed = order.status === "已闭环";
  const actionText = isProgress ? "确认闭环" : isClosed ? "已闭环" : "接单处理";
  const actionClass = isProgress ? "green-fill" : isClosed ? "" : "blue-fill";
  return `
    <div class="modal-layer" role="dialog" aria-modal="true" aria-label="处理消缺工单">
      <article class="modal">
        <div class="modal-head">
          <h2 class="modal-title">处理消缺工单</h2>
          <button class="close-button" type="button" onclick="closeOrder()" aria-label="关闭">×</button>
        </div>
        <div class="modal-body">
          <div class="detail-grid">
            <div class="detail-label">单号:</div>
            <div class="detail-value">${order.id}</div>
            <div class="detail-label">标题:</div>
            <div class="detail-value"><strong>${order.title}</strong></div>
            <div class="detail-label">设备:</div>
            <div class="detail-value">${order.device}</div>
            <div class="detail-label">当前状态:</div>
            <div class="detail-value status-text ${badgeClass(order.status)}">${order.status}</div>
          </div>
          <div class="modal-actions">
            <button class="ghost-action" type="button" onclick="closeOrder()">稍后处理</button>
            <button class="primary-action ${actionClass}" type="button" onclick="advanceOrder('${order.id}')" ${isClosed ? "disabled" : ""}>${actionText}</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderThresholdModal() {
  return `
    <div class="modal-layer" role="dialog" aria-modal="true" aria-label="诊断阈值">
      <article class="modal">
        <div class="modal-head">
          <h2 class="modal-title">诊断阈值</h2>
          <button class="close-button" type="button" onclick="closeThresholds()" aria-label="关闭">×</button>
        </div>
        <div class="modal-body">
          <div class="threshold-grid">
            <label class="threshold-row">综合效率(PR)预警阈值 <input value="85%" aria-label="综合效率阈值" /></label>
            <label class="threshold-row">逆变器 CD 异常阈值 <input value="8%" aria-label="逆变器CD阈值" /></label>
            <label class="threshold-row">组串 RCD 健康上限 <input value="10%" aria-label="组串RCD健康上限" /></label>
            <label class="threshold-row">组串 RCD 异常下限 <input value="20%" aria-label="组串RCD异常下限" /></label>
          </div>
          <div class="modal-actions">
            <button class="ghost-action" type="button" onclick="closeThresholds()">取消</button>
            <button class="primary-action blue-fill" type="button" onclick="saveThresholds()">保存阈值</button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function go(view) {
  state.view = view === "overview" ? "region" : view;
  state.drawerOpen = false;
  state.activeOrderId = null;
  state.thresholdOpen = false;
  state.datePickerOpen = null;
  state.rcdBatchMode = false;
  state.selectedInverterIds = [];
  render();
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function selectDay(view, key) {
  state.selectedDay[view] = key;
  render();
}

function toggleDatePicker(view, event) {
  event?.stopPropagation();
  const nextOpen = state.datePickerOpen === view ? null : view;
  state.datePickerOpen = nextOpen;
  if (nextOpen) {
    state.datePickerMonth[view] = getDatePickerMonthKey(state.dataDate[view] || CALENDAR_DATA_MAX_KEY);
  }
  render();
}

function changeDatePickerMonth(view, offset, event) {
  event?.stopPropagation();
  const currentMonth = state.datePickerMonth[view] || getDatePickerMonthKey(state.dataDate[view] || CALENDAR_DATA_MAX_KEY);
  const nextMonth = shiftDatePickerMonth(currentMonth, offset);
  if (nextMonth > getDatePickerMonthKey(CALENDAR_DATA_MAX_KEY)) return;
  state.datePickerOpen = view;
  state.datePickerMonth[view] = nextMonth;
  render();
}

function selectDatePickerDate(view, value, event) {
  event?.stopPropagation();
  changeDataDate(view, value);
  state.datePickerOpen = null;
  render();
}

function changeDataDate(view, value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const nextDate = value > CALENDAR_DATA_MAX_KEY ? CALENDAR_DATA_MAX_KEY : value;
  if (value > CALENDAR_DATA_MAX_KEY) {
    toast("只能选择 T-1 及以前的数据日期");
  }
  state.dataDate[view] = nextDate;
  state.selectedDay[view] = nextDate;
  state.datePickerMonth[view] = getDatePickerMonthKey(nextDate);
  render();
}

function toggleInverterStrings(id) {
  state.expandedInverterId = state.expandedInverterId === id ? null : id;
  render();
}

function handleBatchRcdExport() {
  if (!state.rcdBatchMode) {
    state.rcdBatchMode = true;
    state.selectedInverterIds = inverterDevices.map((device) => device.id);
    toast("已进入批量导出模式");
    render();
    return;
  }
  const selectedDevices = inverterDevices.filter((device) => state.selectedInverterIds.includes(device.id));
  if (!selectedDevices.length) {
    toast("请至少选择一台逆变器");
    return;
  }
  exportDailyRcdData(selectedDevices);
  state.rcdBatchMode = false;
  state.selectedInverterIds = [];
  render();
}

function cancelBatchRcdExport() {
  state.rcdBatchMode = false;
  state.selectedInverterIds = [];
  render();
}

function toggleBatchInverter(id, checked, event) {
  event?.stopPropagation();
  const selected = new Set(state.selectedInverterIds);
  if (checked) {
    selected.add(id);
  } else {
    selected.delete(id);
  }
  state.selectedInverterIds = inverterDevices.filter((device) => selected.has(device.id)).map((device) => device.id);
  render();
}

function openDrawer() {
  state.drawerOpen = true;
  render();
}

function closeDrawer() {
  state.drawerOpen = false;
  state.activeOrderId = null;
  render();
}

function openOrder(id) {
  state.activeOrderId = id;
  render();
}

function closeOrder() {
  state.activeOrderId = null;
  render();
}

function advanceOrder(id) {
  const order = state.workOrders.find((item) => item.id === id);
  if (!order) return;
  if (order.status === "待处理") {
    order.status = "消缺中";
    toast("已接单，工单进入消缺中");
  } else if (order.status === "消缺中") {
    order.status = "已闭环";
    toast("工单已确认闭环");
  }
  state.activeOrderId = null;
  render();
}

function openThresholds() {
  state.thresholdOpen = true;
  render();
}

function closeThresholds() {
  state.thresholdOpen = false;
  render();
}

function saveThresholds() {
  state.thresholdOpen = false;
  toast("诊断阈值已保存");
  render();
}

function exportLedger() {
  const rows = [
    ["场站名称", "场站并网容量", "发电达标率", "运行状态", "异常设备"],
    ...stations.map((item) => [item.name, item.capacity, item.rate, item.tag, item.abnormal]),
  ];
  downloadCsv(rows, "浙江大区-下属场站台账.csv");
  toast("台账已导出");
}

function exportGenerationPowerData() {
  const dataDate = state.dataDate.station || CALENDAR_DATA_MAX_KEY;
  const rows = [
    ["数据日期", "场站名称", "逆变器名称", "逆变器型号", "发电量(kWh)", "等效利用小时(h)", "综合效率(PR)"],
    ...getGenerationPowerRows(dataDate),
  ];
  downloadCsv(rows, `海宁铭孚金属-${dataDate}-发电量.csv`);
  toast("发电量数据已导出");
}

function getGenerationPowerRows(dataDate) {
  const stationTotal = ["海宁铭孚金属", "整站", "-", "1245", "4.2", "88.5%"];
  const inverterRows = inverterDevices.map((device, index) => {
    const power = 88 + ((index % 5) - 2) * 3 + (device.status === "abnormal" ? -9 : device.status === "warning" ? -4 : 0);
    const hours = (4.15 + (index % 4) * 0.04).toFixed(2);
    const pr = device.status === "abnormal" ? "82.4%" : device.status === "warning" ? "85.6%" : "88.5%";
    return ["海宁铭孚金属", device.name, device.model, String(power), hours, pr];
  });
  return [stationTotal, ...inverterRows].map((row) => [dataDate, ...row]);
}

function exportGenerationTargetData(period) {
  const dataDate = state.dataDate.station || CALENDAR_DATA_MAX_KEY;
  const periodName = { day: "日", month: "月", year: "年" }[period] || "日";
  const filenamePart = getGenerationExportFilenamePart(period, dataDate);
  const rows = [
    ["统计周期", "场站名称", "总组串", "达标数", "告警数", "严重数", "达标率", "告警占比", "严重占比"],
    ...getGenerationTargetExportRows(period, dataDate),
  ];
  downloadCsv(rows, `海宁铭孚金属-${filenamePart}-发电达标${periodName}数据.csv`);
  toast(`已导出发电达标${periodName}数据`);
}

function getGenerationExportFilenamePart(period, dataDate) {
  const { year, month } = parseDateKey(dataDate);
  if (period === "year") return String(year);
  if (period === "month") return `${year}-${padDay(month)}`;
  return dataDate;
}

function getGenerationTargetExportRows(period, dataDate) {
  const { year, month, day } = parseDateKey(dataDate);
  if (period === "year") {
    return Array.from({ length: month }, (_, index) => {
      const monthNumber = index + 1;
      const key = `${year}-${padDay(monthNumber)}`;
      return formatGenerationTargetExportRow(`${year}年${padDay(monthNumber)}月`, getGenerationTargetSummary(key));
    });
  }

  if (period === "month") {
    return Array.from({ length: day }, (_, index) => {
      const dayNumber = index + 1;
      const key = `${year}-${padDay(month)}-${padDay(dayNumber)}`;
      const forceBase = key === dataDate;
      return formatGenerationTargetExportRow(`${year}年${padDay(month)}月${padDay(dayNumber)}日`, getGenerationTargetSummary(key, forceBase));
    });
  }

  return [formatGenerationTargetExportRow(formatDateDisplay(dataDate), getGenerationTargetSummary(dataDate, true))];
}

function getGenerationTargetSummary(key, forceBase = false) {
  const total = stationInverterConfig.totalStrings;
  if (forceBase) {
    return {
      total,
      qualified: generationTargetCounts.qualified,
      alarm: generationTargetCounts.alarm,
      severe: generationTargetCounts.severe,
    };
  }

  const seed = Array.from(key).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const severe = Math.min(8, Math.max(3, generationTargetCounts.severe + (seed % 5) - 2));
  const alarm = Math.min(22, Math.max(14, generationTargetCounts.alarm + (seed % 7) - 3));
  return {
    total,
    qualified: total - alarm - severe,
    alarm,
    severe,
  };
}

function formatGenerationTargetExportRow(periodLabel, summary) {
  const alarmPercent = summary.total ? (summary.alarm / summary.total) * 100 : 0;
  const severePercent = summary.total ? (summary.severe / summary.total) * 100 : 0;
  return [
    periodLabel,
    "海宁铭孚金属",
    summary.total,
    summary.qualified,
    summary.alarm,
    summary.severe,
    formatWholeRatio((summary.qualified / summary.total) * 100),
    formatWholeRatio(alarmPercent),
    formatWholeRatio(severePercent),
  ];
}

function exportDailyRcdData(devices = inverterDevices) {
  const dataDate = state.dataDate.station || CALENDAR_DATA_MAX_KEY;
  const rows = [
    ["数据日期", "场站名称", "逆变器名称", "逆变器型号", "组串编号", "实时电压", "实时电流", "离散率(RCD)", "健康状态"],
    ...getDailyRcdExportRows(dataDate, devices),
  ];
  const suffix = devices.length === inverterDevices.length ? "全量" : `${devices.length}台逆变器`;
  downloadCsv(rows, `海宁铭孚金属-${dataDate}-日离散率数据-${suffix}.csv`);
  toast(`已导出${devices.length}台逆变器日离散率`);
}

function getDailyRcdExportRows(dataDate, devices = inverterDevices) {
  const levels = getStationStringRcdStats().flatMap((item) => Array.from({ length: item.count }, () => item));
  return devices.flatMap((device) => {
    const deviceIndex = inverterDevices.findIndex((item) => item.id === device.id);
    return Array.from({ length: stationInverterConfig.stringsPerInverter }, (_, stringIndex) => {
      const rowIndex = deviceIndex * stationInverterConfig.stringsPerInverter + stringIndex;
      const level = levels[rowIndex] || stringRcdLevels[0];
      const sample = getStringExportSample(level.key, stringIndex);
      return [
        dataDate,
        "海宁铭孚金属",
        device.name,
        device.model,
        `组串${stringIndex + 1}`,
        sample.voltage,
        sample.current,
        sample.rcd,
        level.label,
      ];
    });
  });
}

function getStringExportSample(levelKey, index) {
  const healthySamples = [
    { voltage: "650V", current: "12.4A", rcd: "2.1%" },
    { voltage: "648V", current: "12.3A", rcd: "2.5%" },
    { voltage: "644V", current: "11.8A", rcd: "5.8%" },
    { voltage: "649V", current: "12.2A", rcd: "2.4%" },
  ];
  const warningSamples = [
    { voltage: "640V", current: "9.7A", rcd: "15.6%" },
    { voltage: "642V", current: "10.1A", rcd: "12.8%" },
  ];
  const abnormalSamples = [
    { voltage: "638V", current: "8.9A", rcd: "22.4%" },
    { voltage: "635V", current: "8.4A", rcd: "24.1%" },
  ];
  const samples = levelKey === "warning" ? warningSamples : levelKey === "abnormal" ? abnormalSamples : healthySamples;
  return samples[index % samples.length];
}

function downloadCsv(rows, filename) {
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([`\ufeff${csv}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toast(message) {
  const root = document.getElementById("toast-root");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = message;
  root.appendChild(item);
  setTimeout(() => item.remove(), 2400);
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    state.activeOrderId = null;
    state.thresholdOpen = false;
    state.drawerOpen = false;
    state.datePickerOpen = null;
    render();
  }
});

document.addEventListener("click", (event) => {
  if (state.datePickerOpen && !event.target.closest(".data-date-control")) {
    state.datePickerOpen = null;
    render();
  }
});

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

render();
window.scrollTo({ top: 0, left: 0, behavior: "auto" });
