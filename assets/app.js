const places = {
  home: {
    name: "용마산로 인근",
    type: "출발",
    day: "1",
    lat: 37.5773,
    lng: 127.0912,
    note: "공유용 지도라 정확한 집 주소는 표시하지 않았다.",
    url: "https://map.naver.com/p/search/%EC%83%81%EB%B4%89%EC%97%AD",
  },
  sangbong: {
    name: "상봉역",
    type: "KTX",
    day: "1",
    lat: 37.5970913,
    lng: 127.0858735,
    note: "강릉선 KTX 탑승. 예매일별 시간은 코레일에서 재확인.",
    url: "https://map.naver.com/p/entry/place/21598336",
  },
  gangneungStation: {
    name: "강릉역",
    type: "KTX",
    day: "1",
    lat: 37.7645688,
    lng: 128.8995705,
    note: "도착 후 점심, 장보기, 택시 이동의 중심.",
    url: "https://map.naver.com/p/entry/place/1657248154",
  },
  bulgogi: {
    name: "강릉불고기 초당점",
    type: "점심",
    day: "1",
    lat: 37.788235,
    lng: 128.9089017,
    note: "첫 끼로 좋은 고기 메뉴. 해산물 걱정이 적다.",
    url: "https://map.naver.com/p/entry/place/1057046007",
  },
  market: {
    name: "강릉중앙시장",
    type: "장보기",
    day: "1",
    lat: 37.753562,
    lng: 128.8983903,
    note: "바베큐 재료와 디저트 구입. 해산물 코너는 빠르게 통과.",
    url: "https://map.naver.com/p/entry/place/13345873",
  },
  nekostay: {
    name: "네코스테이",
    type: "1박차 숙소",
    day: "1",
    lat: 37.7438444,
    lng: 128.8372429,
    note: "고양이 집사체험, 캣카페, 자쿠지, 개별 바베큐.",
    url: "https://nekostay.kr/",
  },
  ojukheon: {
    name: "오죽헌",
    type: "산책",
    day: "2",
    lat: 37.77922,
    lng: 128.87753,
    note: "둘째 날 체크아웃 후 가볍게 보기 좋은 코스.",
    url: "https://map.naver.com/p/entry/place/13553344",
  },
  gyeongpo: {
    name: "경포호",
    type: "산책",
    day: "2",
    lat: 37.797933,
    lng: 128.9048623,
    note: "루헤 풀빌라 체크인 전후로 산책하기 좋은 위치.",
    url: "https://map.naver.com/p/entry/place/13491109",
  },
  gamjabau: {
    name: "감자바우 장칼국수",
    type: "점심",
    day: "2",
    lat: 37.753082,
    lng: 128.8970482,
    note: "감자전, 옹심이, 장칼국수. 해물 포함 메뉴는 주문 전 확인.",
    url: "https://map.naver.com/p/entry/place/15299914",
  },
  ruhe: {
    name: "루헤 풀빌라",
    type: "2박차 숙소",
    day: "2",
    lat: 37.8021831,
    lng: 128.9019467,
    note: "경포호 근처 객실 실내풀/제트스파 후보. 객실 타입 확인 필수.",
    url: "https://www.agoda.com/ko-kr/ruhe-pool-villa/hotel/gangneung-si-kr.html",
  },
  lacocina: {
    name: "라꼬시나바이이성용",
    type: "저녁",
    day: "2",
    lat: 37.7914337,
    lng: 128.9146017,
    note: "고급진 저녁 후보. 예약 때 해산물 제외 요청.",
    url: "https://map.naver.com/p/entry/place/38526591",
  },
  toetmaru: {
    name: "카페 툇마루",
    type: "카페",
    day: "3",
    lat: 37.7928911,
    lng: 128.9144756,
    note: "웨이팅이 길면 안목해변 카페로 바로 대체.",
    url: "https://map.naver.com/p/entry/place/998885728",
  },
  anmok: {
    name: "안목해변",
    type: "바다",
    day: "3",
    lat: 37.7725747,
    lng: 128.9477906,
    note: "마지막 날 카페와 산책을 한 번에 처리하기 좋다.",
    url: "https://map.naver.com/p/entry/place/13491906",
  },
};

const dayRoutes = {
  1: [
    ["gangneungStation", "bulgogi", "taxi"],
    ["bulgogi", "market", "taxi"],
    ["market", "nekostay", "taxi"],
  ],
  2: [
    ["nekostay", "ojukheon", "taxi"],
    ["ojukheon", "gyeongpo", "taxi"],
    ["gyeongpo", "gamjabau", "taxi"],
    ["gamjabau", "ruhe", "taxi"],
    ["ruhe", "lacocina", "taxi"],
    ["lacocina", "ruhe", "taxi"],
  ],
  3: [
    ["ruhe", "toetmaru", "taxi"],
    ["toetmaru", "anmok", "taxi"],
    ["anmok", "gangneungStation", "taxi"],
  ],
  ktx: [
    ["home", "sangbong", "taxi"],
    ["sangbong", "gangneungStation", "rail"],
  ],
};

const routeStyles = {
  rail: { color: "#3c6f9f", weight: 4, opacity: 0.85 },
  taxi: { color: "#ad5a54", weight: 3, opacity: 0.8, dashArray: "8 8" },
  walk: { color: "#b8872e", weight: 3, opacity: 0.8, dashArray: "3 8" },
};

const markerColors = {
  "1": "#ad5a54",
  "2": "#3c6f9f",
  "3": "#2f6f5e",
};

const map = L.map("trip-map", {
  scrollWheelZoom: true,
}).setView([37.77, 128.89], 11);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const markerLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);
const markerRefs = [];
const routeRefs = [];

function markerIcon(day) {
  const color = markerColors[day] || "#2f6f5e";
  return L.divIcon({
    className: "trip-marker",
    html: `<span style="background:${color}"></span>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -12],
  });
}

function popup(place) {
  return `
    <h3>${place.name}</h3>
    <p><strong>${place.type}</strong><br>${place.note}</p>
    <a href="${place.url}" target="_blank" rel="noreferrer">지도/예약 열기</a>
  `;
}

Object.entries(places).forEach(([key, place]) => {
  const marker = L.marker([place.lat, place.lng], {
    icon: markerIcon(place.day),
  }).bindPopup(popup(place));
  markerRefs.push({ key, day: place.day, marker });
  marker.addTo(markerLayer);
});

Object.entries(dayRoutes).forEach(([day, segments]) => {
  segments.forEach(([from, to, mode]) => {
    const a = places[from];
    const b = places[to];
    const line = L.polyline(
      [
        [a.lat, a.lng],
        [b.lat, b.lng],
      ],
      routeStyles[mode]
    );
    routeRefs.push({ day, line });
    line.addTo(routeLayer);
  });
});

const gangneungKeys = Object.keys(places).filter((key) => !["home", "sangbong"].includes(key));
const gangneungBounds = L.latLngBounds(gangneungKeys.map((key) => [places[key].lat, places[key].lng]));
const allBounds = L.latLngBounds(Object.values(places).map((p) => [p.lat, p.lng]));
renderDay("all");

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    renderDay(button.dataset.day);
  });
});

function renderDay(day) {
  markerLayer.clearLayers();
  routeLayer.clearLayers();

  const routePlaceKeys = new Set();
  if (day !== "all" && dayRoutes[day]) {
    dayRoutes[day].forEach(([from, to]) => {
      routePlaceKeys.add(from);
      routePlaceKeys.add(to);
    });
  }

  const visibleMarkers = [];
  markerRefs.forEach(({ key, day: markerDay, marker }) => {
    if ((day === "all" && gangneungKeys.includes(key)) || day === markerDay || routePlaceKeys.has(key)) {
      marker.addTo(markerLayer);
      visibleMarkers.push(marker.getLatLng());
    }
  });

  routeRefs.forEach(({ day: routeDay, line }) => {
    if ((day === "all" && routeDay !== "ktx") || day === routeDay) {
      line.addTo(routeLayer);
    }
  });

  if (day === "all") {
    map.fitBounds(gangneungBounds, { padding: [36, 36] });
  } else if (day === "ktx") {
    map.fitBounds(allBounds, { padding: [36, 36] });
  } else if (visibleMarkers.length > 0) {
    map.fitBounds(L.latLngBounds(visibleMarkers), { padding: [48, 48] });
  }
}
