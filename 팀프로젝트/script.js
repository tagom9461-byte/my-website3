const mockData = [
  {
    id: 1,
    type: "travel",
    badge: "AI PICK",
    title: "광안리 야경 + 해운대 감성 코스",
    regions: ["수영구", "해운대구"],
    detail: "광안리, 해운대",
    duration: "1박 2일",
    budget: 180000,
    transport: "대중교통",
    styles: ["야경", "카페", "바다"],
    desc: "광안리 해변과 해운대를 중심으로 야경과 카페를 즐기기 좋은 코스입니다. 이동 동선을 줄이고 바다 감성을 살린 일정으로 구성했습니다.",
    info: [
      "1일차: 광안리 카페 → 해변 산책 → 야경",
      "2일차: 해운대 브런치 → 블루라인파크 → 해변",
      "추천 이유: 예산 내에서 식사·카페·이동이 균형 잡힌 코스"
    ],
    route: {
      text: "광안리 → 해운대",
      time: "약 45분",
      cost: "약 6,000원",
      transport: "대중교통 기준"
    }
  },
  {
    id: 2,
    type: "living",
    badge: "LIVING MATCH",
    title: "남천동 생활 추천",
    regions: ["수영구", "남구"],
    detail: "남천동",
    duration: "장기 체류",
    budget: 700000,
    transport: "대중교통",
    styles: ["생활 편의성", "교통 편리", "조용한 동네", "바다"],
    desc: "광안리 접근성이 좋고 생활 편의시설이 잘 갖춰져 있어 부산에 처음 정착하는 사람에게 안정적인 선택지입니다.",
    info: [
      "월세 기준: 60만~80만원대",
      "추천 대상: 1인 거주 / 워케이션 / 부산 초보 정착",
      "추천 이유: 주거, 교통, 산책 동선의 밸런스가 좋음"
    ],
    route: {
      text: "남천동 → 광안리 → 경성대 인근",
      time: "약 30분",
      cost: "약 4,000원",
      transport: "도보 + 대중교통 기준"
    }
  },
  {
    id: 3,
    type: "travel",
    badge: "BEST ROUTE",
    title: "영도 로컬 감성 + 카페 투어",
    regions: ["영도구", "중구"],
    detail: "영도, 흰여울문화마을",
    duration: "당일",
    budget: 90000,
    transport: "택시 포함",
    styles: ["로컬", "카페", "바다"],
    desc: "흰여울문화마을과 영도 해안 풍경을 중심으로 부산의 로컬 감성을 천천히 느낄 수 있는 당일 코스입니다.",
    info: [
      "코스: 흰여울문화마을 → 전망 포인트 → 오션뷰 카페",
      "추천 이유: 짧은 일정에도 만족도가 높음",
      "택시 이동을 함께 쓰면 동선이 훨씬 편리함"
    ],
    route: {
      text: "중구 → 영도 → 흰여울문화마을",
      time: "약 35분",
      cost: "약 10,000원",
      transport: "택시 포함 기준"
    }
  },
  {
    id: 4,
    type: "living",
    badge: "AI PICK",
    title: "서면 중심 생활 추천",
    regions: ["부산진구"],
    detail: "서면",
    duration: "장기 체류",
    budget: 650000,
    transport: "대중교통",
    styles: ["생활 편의성", "교통 편리"],
    desc: "대중교통 접근성과 상권이 강한 지역을 선호한다면 서면 중심 거주가 효율적입니다. 생활 편의시설과 이동 편의성이 뛰어납니다.",
    info: [
      "월세 기준: 55만~75만원대",
      "추천 대상: 출퇴근 / 장기 체류 / 생활 중심형",
      "추천 이유: 교통 허브 역할이 커서 이동이 편리함"
    ],
    route: {
      text: "서면 → 전포 → 부산역",
      time: "약 25분",
      cost: "약 3,000원",
      transport: "대중교통 기준"
    }
  }
];

const cardList = document.getElementById("cardList");
const summaryText = document.getElementById("summaryText");
const summaryTags = document.getElementById("summaryTags");
const routeInfo = document.getElementById("routeInfo");

const searchInput = document.getElementById("aiSearch");
const searchBtn = document.getElementById("searchBtn");
const applyBtn = document.getElementById("applyBtn");
const resetBtn = document.getElementById("resetBtn");

const tabs = document.querySelectorAll(".tab");
const chips = document.querySelectorAll(".chip");

let currentTab = "all";

function getCheckedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function getSelectedPurpose() {
  const checked = document.querySelector('input[name="purpose"]:checked');
  return checked ? checked.value : "all";
}

function readFilters() {
  return {
    keyword: searchInput.value.trim(),
    purpose: getSelectedPurpose(),
    regions: getCheckedValues("region"),
    detailRegion: document.getElementById("detailRegion").value.trim(),
    minBudget: Number(document.getElementById("minBudget").value) || null,
    maxBudget: Number(document.getElementById("maxBudget").value) || null,
    duration: document.getElementById("duration").value,
    transport: document.getElementById("transport").value,
    styles: getCheckedValues("style")
  };
}

function createCard(item) {
  return `
    <article class="result-card" data-type="${item.type}">
      <span class="result-card__badge">${item.badge}</span>
      <h3 class="result-card__title">${item.title}</h3>
      <div class="result-card__meta">
        <span>지역: ${item.detail}</span>
        <span>예상 예산: ${item.budget.toLocaleString()}원</span>
        <span>기간: ${item.duration}</span>
      </div>
      <p class="result-card__desc">${item.desc}</p>
      <ul class="result-card__info">
        ${item.info.map((text) => `<li>${text}</li>`).join("")}
      </ul>
      <div class="result-card__actions">
        <button type="button" class="small-btn">상세보기</button>
        <button type="button" class="small-btn route-btn" data-id="${item.id}">지도에서 보기</button>
      </div>
    </article>
  `;
}

function setSummary(filters, results) {
  const regionText = filters.regions.length ? filters.regions.join(", ") : (filters.detailRegion || "전체");
  const budgetText = filters.minBudget || filters.maxBudget
    ? `${filters.minBudget ? filters.minBudget.toLocaleString() : 0} ~ ${filters.maxBudget ? filters.maxBudget.toLocaleString() : "무제한"}원`
    : "미설정";

  const purposeMap = {
    all: "전체",
    travel: "여행",
    living: "생활"
  };

  let text = "부산에서의 여행과 생활을 함께 고려한 추천 결과를 준비했습니다.";

  if (results.length) {
    text = `"${results[0].title}"를 포함해 현재 조건에 맞는 추천 결과 ${results.length}건을 확인했습니다. `;
    text += "지역, 예산, 기간, 이동 동선을 기준으로 가장 효율적인 선택지를 우선 정리했습니다.";
  } else {
    text = "현재 조건과 정확히 일치하는 결과가 없어 일부 조건을 완화해보는 것을 추천합니다.";
  }

  if (filters.keyword) {
    text += ` 검색어 "${filters.keyword}"를 반영했습니다.`;
  }

  summaryText.textContent = text;

  summaryTags.innerHTML = `
    <li>목적: ${purposeMap[filters.purpose]}</li>
    <li>지역: ${regionText}</li>
    <li>예산: ${budgetText}</li>
    <li>기간: ${filters.duration}</li>
  `;
}

function setRouteInfo(item) {
  routeInfo.innerHTML = `
    <h3 class="route-info__title">추천 동선</h3>
    <p class="route-info__text">${item.route.text}</p>
    <ul class="route-meta">
      <li>예상 이동 시간: ${item.route.time}</li>
      <li>예상 교통비: ${item.route.cost}</li>
      <li>이동 방식: ${item.route.transport}</li>
    </ul>
  `;
}

function keywordMatches(item, keyword) {
  if (!keyword) return true;

  const haystack = [
    item.title,
    item.detail,
    item.desc,
    ...item.regions,
    ...item.styles,
    ...item.info
  ].join(" ").toLowerCase();

  return haystack.includes(keyword.toLowerCase());
}

function filterData() {
  const filters = readFilters();

  let filtered = mockData.filter((item) => {
    if (filters.purpose !== "all" && item.type !== filters.purpose) return false;
    if (currentTab !== "all" && item.type !== currentTab) return false;

    if (filters.regions.length > 0) {
      const hasRegion = filters.regions.some((region) => item.regions.includes(region));
      if (!hasRegion) return false;
    }

    if (filters.detailRegion) {
      const detailLower = filters.detailRegion.toLowerCase();
      const hasDetail =
        item.detail.toLowerCase().includes(detailLower) ||
        item.title.toLowerCase().includes(detailLower) ||
        item.desc.toLowerCase().includes(detailLower);
      if (!hasDetail) return false;
    }

    if (filters.minBudget !== null && item.budget < filters.minBudget) return false;
    if (filters.maxBudget !== null && item.budget > filters.maxBudget) return false;

    if (filters.duration !== "전체" && item.duration !== filters.duration) return false;

    if (filters.transport !== "상관없음" && item.transport !== filters.transport) return false;

    if (filters.styles.length > 0) {
      const hasStyle = filters.styles.some((style) => item.styles.includes(style));
      if (!hasStyle) return false;
    }

    if (!keywordMatches(item, filters.keyword)) return false;

    return true;
  });

  cardList.innerHTML = filtered.length
    ? filtered.map(createCard).join("")
    : `
      <div class="result-card">
        <span class="result-card__badge">NO RESULT</span>
        <h3 class="result-card__title">조건에 맞는 추천이 없습니다</h3>
        <p class="result-card__desc">
          예산 범위를 넓히거나 지역/스타일 조건을 줄여 다시 시도해보세요.
        </p>
      </div>
    `;

  setSummary(filters, filtered);

  if (filtered.length) {
    setRouteInfo(filtered[0]);
  } else {
    routeInfo.innerHTML = `
      <h3 class="route-info__title">추천 동선</h3>
      <p class="route-info__text">조건에 맞는 동선 정보가 없습니다.</p>
      <ul class="route-meta">
        <li>필터를 완화한 뒤 다시 시도해보세요.</li>
      </ul>
    `;
  }

  bindRouteButtons();
}

function bindRouteButtons() {
  const routeButtons = document.querySelectorAll(".route-btn");

  routeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      const selected = mockData.find((item) => item.id === id);
      if (selected) {
        setRouteInfo(selected);
      }
    });
  });
}

function resetFilters() {
  searchInput.value = "";
  document.getElementById("detailRegion").value = "";
  document.getElementById("minBudget").value = "";
  document.getElementById("maxBudget").value = "";
  document.getElementById("duration").value = "전체";
  document.getElementById("transport").value = "상관없음";

  document.querySelector('input[name="purpose"][value="all"]').checked = true;
  document.querySelectorAll('input[name="region"]').forEach((input) => (input.checked = false));
  document.querySelectorAll('input[name="style"]').forEach((input) => (input.checked = false));

  currentTab = "all";
  tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.tab === "all");
  });

  filterData();
}

searchBtn.addEventListener("click", filterData);
applyBtn.addEventListener("click", filterData);
resetBtn.addEventListener("click", resetFilters);

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    filterData();
  }
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentTab = tab.dataset.tab;
    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    filterData();
  });
});

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    searchInput.value = chip.dataset.chip || "";
    filterData();
  });
});

filterData();

const heroTitle = document.getElementById("heroTitle");

if (heroTitle) {
  const enText = heroTitle.dataset.en || heroTitle.textContent.trim();
  const koText = heroTitle.dataset.ko || "AI 기반 여행 · 생활 추천";

  const glitchChars = "!<>-_\\/[]{}—=+*^?#________";
  let heroTitleInterval = null;
  let heroTitleTimeout = null;
  let isKoreanState = false;

  function setHeroGlitchText(text) {
    heroTitle.textContent = text;
    heroTitle.setAttribute("data-text", text);
  }

  function scrambleToTarget(targetText, makeKorean) {
    clearInterval(heroTitleInterval);
    clearTimeout(heroTitleTimeout);

    heroTitle.classList.add("is-glitch");

    let iteration = 0;

    heroTitleInterval = setInterval(() => {
      const output = targetText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (iteration > index) return targetText[index];
          return glitchChars[Math.floor(Math.random() * glitchChars.length)];
        })
        .join("");

      setHeroGlitchText(output);

      iteration += 0.5;

      if (iteration >= targetText.length) {
        clearInterval(heroTitleInterval);
        heroTitle.classList.remove("is-glitch");
        setHeroGlitchText(targetText);

        if (makeKorean) {
          heroTitle.classList.add("is-korean");
        } else {
          heroTitle.classList.remove("is-korean");
        }

        isKoreanState = makeKorean;
      }
    }, 40);
  }

  heroTitle.addEventListener("mouseenter", () => {
    if (!isKoreanState) {
      scrambleToTarget(koText, true);
    }
  });

  heroTitle.addEventListener("mouseleave", () => {
    if (isKoreanState) {
      scrambleToTarget(enText, false);
    }
  });
}