const projects = [
  {
    id: 1,
    name: "Путепровод на Щёлковском ш.",
    address: "г. Москва, Щёлковское ш. 7к2",
    completion: 68,
    dueDays: 42,
    status: "yellow",
    contractor: "ООО «ДиМ-Строй»",
    cost: "4.8 млрд ₽",
    customer: "Дептранс Москвы",
    coords: [55.8024, 37.7523],
  },
  {
    id: 2,
    name: "Мост через р. Сходня",
    address: "г. Химки, Ленинградское ш.",
    completion: 84,
    dueDays: 20,
    status: "green",
    contractor: "АО «ГеоДиМ»",
    cost: "3.2 млрд ₽",
    customer: "Минтранс МО",
    coords: [55.8945, 37.3874],
  },
  {
    id: 3,
    name: "Эстакада М-12",
    address: "г. Балашиха, трасса М-12",
    completion: 47,
    dueDays: 63,
    status: "red",
    contractor: "ПИК Инфра",
    cost: "5.5 млрд ₽",
    customer: "Росавтодор",
    coords: [55.796, 38.0042],
  },
];

const pockets = [
  {
    name: "Парковка ТСЦ-24",
    area: "1.2 га",
    status: "Свободен",
    tariff: "56 000 ₽/сутки",
    booked: "—",
    coords: [55.8115, 37.7302],
    footprint: 0.0024,
  },
  {
    name: "Парк «Северный»",
    area: "0.8 га",
    status: "Занят",
    tariff: "47 000 ₽/сутки",
    booked: "до 22:00",
    coords: [55.8231, 37.7156],
    footprint: 0.002,
  },
  {
    name: "Промзона «Восток»",
    area: "1.5 га",
    status: "Свободен",
    tariff: "60 000 ₽/сутки",
    booked: "—",
    coords: [55.7904, 37.7907],
    footprint: 0.003,
  },
  {
    name: "Парковка у парка «Лосиный остров»",
    area: "0.6 га",
    status: "Занят",
    tariff: "35 000 ₽/сутки",
    booked: "до 04:30",
    coords: [55.8279, 37.8042],
    footprint: 0.0018,
  },
];

const parkingSpots = [
  {
    name: "МКАД 84 км",
    status: "Свободен",
    polygon: [
      [55.8466, 37.464],
      [55.8483, 37.4676],
      [55.8427, 37.4743],
      [55.8411, 37.4707],
    ],
  },
  {
    name: "Алтуфьевское ш.",
    status: "Занят",
    polygon: [
      [55.9121, 37.5697],
      [55.914, 37.5741],
      [55.9079, 37.5813],
      [55.9061, 37.577],
    ],
  },
];

const ganttDeliveries = [
  { name: "А. Серов", progress: 0.75, status: "ontrack" },
  { name: "И. Петров", progress: 0.5, status: "risk" },
  { name: "Н. Власов", progress: 0.32, status: "delay" },
];

const ganttProduction = [
  { name: "Завод ДиМ №3", progress: 0.6, status: "ontrack" },
  { name: "ООО «СМУ-7»", progress: 0.42, status: "risk" },
  { name: "ПСМ Балашиха", progress: 0.88, status: "ontrack" },
];

const deliveries = [
  {
    progress: 92,
    status: "green",
    driver: "С. Лапшин",
    car: "КАМАЗ 7741",
    cargo: "Балка №4",
    note: "В срок",
  },
  {
    progress: 58,
    status: "red",
    driver: "Е. Осипов",
    car: "SCANIA 302",
    cargo: "Секции пролёта",
    note: "Опаздывает на 2ч 30м",
  },
  {
    progress: 74,
    status: "blue",
    driver: "Д. Рудаков",
    car: "VOLVO FH16",
    cargo: "Ригели подпорные",
    note: "Прибудет раньше на 40м",
  },
];

const issue = {
  driver: "Егор Осипов",
  experience: "12 лет",
  phone: "+7 916 555-21-22",
  cargo: "Секции пролёта №12-14",
  reason: "Плотный трафик и ДТП на МКАД",
  action: "Направить через дублёр МКАД + уведомить принимающую сторону",
  eta: "Опоздание 2ч 30м",
  destination: "Щёлковское ш., 7к2",
  route: [
    [55.8902, 37.5722],
    [55.8741, 37.6031],
    [55.8512, 37.6422],
    [55.8273, 37.6987],
    [55.806, 37.744],
  ],
  bypass: [
    [55.8902, 37.5722],
    [55.8785, 37.605],
    [55.8571, 37.651],
    [55.8365, 37.705],
    [55.806, 37.744],
  ],
};

const projectList = document.getElementById("projectList");
const objectFilter = document.getElementById("objectFilter");
const radiusFilter = document.getElementById("radiusFilter");

let selectedProjectId = projects[0].id;
let selectedRadius = 3;

function getProjectById(id) {
  return projects.find((p) => p.id === id) ?? projects[0];
}

function renderProjects(activeId = selectedProjectId) {
  projectList.innerHTML = "";
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = `project-card ${project.status}${project.id === activeId ? " active" : ""
      }`;

    card.innerHTML = `
      <div class="project-info">
        <h4>${project.name}</h4>
        <p>${project.address}</p>
        <div class="status-line">
          <span>Сдача через ${project.dueDays} дн</span>
          <span>${project.completion}%</span>
        </div>
        <div class="progress-bar">
          <span style="width:${project.completion}%; background:${project.status === "green"
        ? "var(--green)"
        : project.status === "yellow"
          ? "var(--amber)"
          : "var(--red)"
      }"></span>
        </div>
      </div>
      <span class="status-pill ${project.status}">
        ${project.status === "green"
        ? "В срок"
        : project.status === "yellow"
          ? "Внимание"
          : "Просрочка"
      }
      </span>
    `;

    card.addEventListener("click", () => setActiveProject(project.id));

    projectList.appendChild(card);
  });
}

function populateObjectFilter() {
  objectFilter.innerHTML = projects
    .map((project) => `<option value="${project.id}">${project.name}</option>`)
    .join("");
  objectFilter.value = String(selectedProjectId);
}

function getPocketsWithinRadius() {
  const project = getProjectById(selectedProjectId);
  return pockets.filter(
    (pocket) => getDistanceKm(project.coords, pocket.coords) <= selectedRadius
  );
}

function renderPocketsList() {
  const filtered = getPocketsWithinRadius();

  const list = document.getElementById("pocketList");
  if (!filtered.length) {
    list.innerHTML =
      '<p class="empty-state">Нет карманов в выбранном радиусе.</p>';
    updatePocketStats([]);
    return;
  }

  list.innerHTML = filtered
    .map(
      (pocket) => `
      <article class="pocket-card">
        <h4>${pocket.name}</h4>
        <div class="pocket-meta">
          <span>${pocket.area}</span>
          <strong>${pocket.status}</strong>
        </div>
        <div class="pocket-meta">
          <span>Тариф</span>
          <span>${pocket.tariff}</span>
        </div>
        <div class="pocket-meta">
          <span>Время брони</span>
          <span>${pocket.booked}</span>
        </div>
        <div class="pocket-actions">
          <button class="ghost">Освободить</button>
          <button class="primary">${pocket.status === "Свободен" ? "Забронировать" : "В очередь"
        }</button>
        </div>
      </article>
    `
    )
    .join("");
  
  updatePocketStats(filtered);
}

function updatePocketStats(pockets) {
  const total = pockets.length;
  const free = pockets.filter(p => p.status === "Свободен").length;
  const occupied = total - free;
  
  const tariffs = pockets
    .map(p => parseInt(p.tariff.replace(/[^\d]/g, '')))
    .filter(t => !isNaN(t));
  const avgTariff = tariffs.length > 0 
    ? Math.round(tariffs.reduce((a, b) => a + b, 0) / tariffs.length).toLocaleString('ru-RU') + ' ₽/сут'
    : '—';
  
  const totalEl = document.getElementById("totalPockets");
  const freeEl = document.getElementById("freePockets");
  const occupiedEl = document.getElementById("occupiedPockets");
  const avgTariffEl = document.getElementById("avgTariff");
  
  if (totalEl) totalEl.textContent = total;
  if (freeEl) freeEl.textContent = free;
  if (occupiedEl) occupiedEl.textContent = occupied;
  if (avgTariffEl) avgTariffEl.textContent = avgTariff;
}

function renderGantt(data, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = data
    .map(
      (row) => `
      <div class="gantt-row">
        <div class="gantt-row-left">
          <div class="avatar">${row.name
            .split(" ")
            .map((n) => n[0])
            .join("")}</div>
          <span class="gantt-name">${row.name}</span>
        </div>
        <div class="gantt-bar ${row.status}">
          <span style="width:${row.progress * 100}%"></span>
        </div>
        <strong>${Math.round(row.progress * 100)}%</strong>
      </div>
    `
    )
    .join("");
}

function renderDeliveries() {
  const container = document.getElementById("deliveryCapsules");
  container.innerHTML = deliveries
    .map(
      (delivery) => {
        const radius = 40;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (delivery.progress / 100) * circumference;
        const color = delivery.status === "green" ? "#00A86B" : delivery.status === "red" ? "#FF3B30" : "#1e6fe3";
        
        return `
          <article class="capsule">
            <div class="progress" data-progress="${delivery.progress}">
              <svg width="90" height="90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="${radius}"
                  fill="none"
                  stroke="rgba(0, 48, 135, 0.12)"
                  stroke-width="6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="${radius}"
                  fill="none"
                  stroke="${color}"
                  stroke-width="6"
                  stroke-dasharray="${circumference}"
                  stroke-dashoffset="${offset}"
                  stroke-linecap="round"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span>${delivery.progress}%</span>
            </div>
            <h4>${delivery.driver}</h4>
            <p>${delivery.car}</p>
            <p>${delivery.cargo}</p>
            <p class="status ${delivery.status}">${delivery.note}</p>
          </article>
        `;
      }
    )
    .join("");
  
  // Показываем/скрываем карточку проблемной доставки
  const hasLateDeliveries = deliveries.some(d => d.status === "red");
  const issueCard = document.querySelector(".issue-card");
  if (issueCard) {
    issueCard.style.display = hasLateDeliveries ? "flex" : "none";
  }
}

function renderIssueDetails() {
  const container = document.getElementById("issueDetails");
  container.innerHTML = `
    <div>
      <h4>${issue.driver}</h4>
      <p>Стаж: ${issue.experience}</p>
      <p>Телефон: ${issue.phone}</p>
    </div>
    <div>
      <h4>Конструкция</h4>
      <p>${issue.cargo}</p>
      <p>Адрес: ${issue.destination}</p>
    </div>
    <div>
      <h4>Причина</h4>
      <p>${issue.reason}</p>
    </div>
    <div>
      <h4>Действия</h4>
      <p>${issue.action}</p>
    </div>
  `;
}

function updateReport(project) {
  document.getElementById("reportTitle").textContent = project.name;
  const info = [
    { label: "Адрес", value: project.address },
    { label: "Стоимость контракта", value: project.cost },
    { label: "Заказчик", value: project.customer },
    { label: "Генподрядчик", value: project.contractor },
    { label: "Готовность", value: `${project.completion}%` },
    { label: "Срок сдачи", value: `Через ${project.dueDays} дн` },
    { label: "Координаты", value: project.coords.join(", ") },
  ];
  document.getElementById("reportDetails").innerHTML = info
    .map(
      (item) => `
      <div class="detail-item">
        <span>${item.label}</span>
        <p>${item.value}</p>
      </div>
    `
    )
    .join("");
}

function updateDateTime() {
  const date = new Date();
  document.getElementById("date").textContent = date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
  document.getElementById("time").textContent = date.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function setActiveProject(id) {
  selectedProjectId = id;
  renderProjects(id);
  populateObjectFilter();
  updateReport(getProjectById(id));
  renderPocketsList();
}

function updateRadius(value) {
  selectedRadius = Number(value);
  document
    .querySelectorAll("#radiusFilter button")
    .forEach((btn) => btn.classList.toggle("active", btn.dataset.value === value));
  renderPocketsList();
}

function getDistanceKm([lat1, lon1], [lat2, lon2]) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}


function initUI() {
  renderProjects();
  populateObjectFilter();
  renderPocketsList();
  renderGantt(ganttDeliveries, "deliveryGantt");
  renderGantt(ganttProduction, "productionGantt");
  renderDeliveries();
  renderIssueDetails();
  updateReport(getProjectById(selectedProjectId));
  updateDateTime();
  setInterval(updateDateTime, 30_000);

  objectFilter.addEventListener("change", (event) => {
    setActiveProject(Number(event.target.value));
  });

  radiusFilter.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-value]");
    if (!button) return;
    updateRadius(button.dataset.value);
  });
}

function initApp() {
  initUI();
}

document.addEventListener("DOMContentLoaded", initApp);
