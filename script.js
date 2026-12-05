const carList = [
  { id: "egea", brand: "Fiat", model: "Egea Sedan", engine: "1.3 Multijet", year: 2023, power: 95, fuel: "Dizel", gear: "Manuel", drive: "Önden çekiş", seats: 5, luggage: 520, doors: 4, climate: "Manuel klima", media: "Bluetooth / USB", body: "Sedan", price: 900, image: "photos/fiat_egea.jpg", desc: "Ekonomik yakıt tüketimi ve geniş bagajıyla günlük kullanım için ideal." },
  { id: "egea-fire", brand: "Fiat", model: "Egea Sedan", engine: "1.4 Fire", year: 2023, power: 95, fuel: "Benzin", gear: "Manuel", drive: "Önden çekiş", seats: 5, luggage: 520, doors: 4, climate: "Manuel klima", media: "Bluetooth / USB", body: "Sedan", price: 850, image: "photos/fiat_egea.jpg", desc: "Bütçe dostu benzinli motoruyla şehir içi kullanım için pratik bir sedan." },
  { id: "doblo", brand: "Fiat", model: "Doblo", engine: "1.5 BlueHDi", year: 2023, power: 130, fuel: "Dizel", gear: "Manuel", drive: "Önden çekiş", seats: 7, luggage: 850, doors: 5, climate: "Manuel klima", media: "Dokunmatik ekran", body: "MPV", price: 1400, image: "photos/fiat_doblo.jpg", desc: "7 kişilik geniş kabini ve büyük bagajıyla kalabalık aileler için ideal." },
  { id: "clio", brand: "Renault", model: "Clio", engine: "1.0 TCe X-Tronic", year: 2024, power: 90, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 391, doors: 5, climate: "Otomatik klima", media: "Dokunmatik ekran", body: "Hatchback", price: 1000, image: "photos/renault_clio.jpg", desc: "Kompakt boyutları sayesinde şehir içinde rahat ve pratik bir sürüş sunar." },
  { id: "clio-dci", brand: "Renault", model: "Clio", engine: "1.5 Blue dCi", year: 2023, power: 100, fuel: "Dizel", gear: "Manuel", drive: "Önden çekiş", seats: 5, luggage: 391, doors: 5, climate: "Manuel klima", media: "Bluetooth / USB", body: "Hatchback", price: 950, image: "photos/renault_clio.jpg", desc: "Düşük yakıt tüketimli dizel motoruyla uzun yolda da ekonomik." },
  { id: "megane", brand: "Renault", model: "Megane Sedan", engine: "1.3 TCe EDC", year: 2023, power: 140, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 503, doors: 4, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "Sedan", price: 1300, image: "photos/renault_megane.jpg", desc: "Geniş iç hacmi ve konforlu süspansiyonuyla dengeli bir aile sedanı." },
  { id: "3008", brand: "Peugeot", model: "3008", engine: "1.5 BlueHDi EAT8", year: 2023, power: 130, fuel: "Dizel", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 520, doors: 5, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "SUV", price: 1800, image: "photos/peugeot_3008.jpg", desc: "Geniş iç hacmi ve yüksek sürüş pozisyonuyla aile yolculuklarına uygundur." },
  { id: "3008-puretech", brand: "Peugeot", model: "3008", engine: "1.2 PureTech EAT8", year: 2024, power: 130, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 520, doors: 5, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "SUV", price: 1700, image: "photos/peugeot_3008.jpg", desc: "Sessiz benzinli motoru ve modern kokpit tasarımıyla şık bir SUV." },
  { id: "5008", brand: "Peugeot", model: "5008", engine: "1.5 BlueHDi EAT8", year: 2023, power: 130, fuel: "Dizel", gear: "Otomatik", drive: "Önden çekiş", seats: 7, luggage: 780, doors: 5, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "SUV", price: 2100, image: "photos/peugeot_5008.jpg", desc: "7 koltuklu yapısıyla kalabalık gruplar için konforlu bir SUV." },
  { id: "golf", brand: "Volkswagen", model: "Golf", engine: "1.0 eTSI DSG", year: 2024, power: 110, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 381, doors: 5, climate: "Çift bölgeli klima", media: "Apple CarPlay / Android Auto", body: "Hatchback", price: 1250, image: "photos/volkswagen_golf.jpg", desc: "Dengeli sürüşü ve konforlu kabiniyle şehir içi ve uzun yola uygundur." },
  { id: "golf-15", brand: "Volkswagen", model: "Golf", engine: "1.5 eTSI DSG", year: 2024, power: 150, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 381, doors: 5, climate: "Çift bölgeli klima", media: "Apple CarPlay / Android Auto", body: "Hatchback", price: 1450, image: "photos/volkswagen_golf.jpg", desc: "Güçlü 150 HP motoru ile dinamik sürüş sevenler için Golf." },
  { id: "passat", brand: "Volkswagen", model: "Passat", engine: "1.5 TSI DSG", year: 2023, power: 150, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 586, doors: 4, climate: "Üç bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "Sedan", price: 1900, image: "photos/volkswagen_passat.jpg", desc: "Geniş arka yaşam alanı ve sessiz kabiniyle iş seyahatleri için ideal." },
  { id: "bmw", brand: "BMW", model: "3 Serisi", engine: "320i 1.6 Turbo", year: 2023, power: 170, fuel: "Benzin", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 480, doors: 4, climate: "Çift bölgeli otomatik", media: "iDrive / Bluetooth", body: "Premium", price: 2200, image: "photos/bmw_320i.jpg", desc: "Sportif sürüş karakteri ve konforlu donanımıyla premium bir sedan." },
  { id: "bmw-320d", brand: "BMW", model: "3 Serisi", engine: "320d 2.0 Dizel", year: 2023, power: 190, fuel: "Dizel", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 480, doors: 4, climate: "Çift bölgeli otomatik", media: "iDrive / Bluetooth", body: "Premium", price: 2350, image: "photos/bmw_320i.jpg", desc: "Yüksek tork ve düşük tüketimi bir arada sunan sportif dizel sedan." },
  { id: "bmw-520i", brand: "BMW", model: "5 Serisi", engine: "520i 1.6 Turbo", year: 2023, power: 170, fuel: "Benzin", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 530, doors: 4, climate: "Dört bölgeli otomatik", media: "iDrive / Harman Kardon", body: "Premium", price: 2900, image: "photos/bmw_520i.jpg", desc: "Üst segment konforu ve teknolojisiyle prestijli bir yolculuk." },
  { id: "mercedes", brand: "Mercedes", model: "C Serisi", engine: "C 200 1.5 Turbo", year: 2023, power: 204, fuel: "Benzin", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 455, doors: 4, climate: "Çift bölgeli otomatik", media: "MBUX / Bluetooth", body: "Premium", price: 2400, image: "photos/mercedes_c200.jpg", desc: "Konfor odaklı iç tasarımı ve sessiz sürüşüyle uzun yolculuklar için uygun." },
  { id: "mercedes-c220d", brand: "Mercedes", model: "C Serisi", engine: "C 220 d 2.0 Dizel", year: 2023, power: 200, fuel: "Dizel", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 455, doors: 4, climate: "Çift bölgeli otomatik", media: "MBUX / Bluetooth", body: "Premium", price: 2550, image: "photos/mercedes_c200.jpg", desc: "Uzun yolda yüksek menzil sunan verimli dizel premium sedan." },
  { id: "mercedes-e200", brand: "Mercedes", model: "E Serisi", engine: "E 200 2.0 Turbo", year: 2024, power: 204, fuel: "Benzin", gear: "Otomatik", drive: "Arkadan itiş", seats: 5, luggage: 540, doors: 4, climate: "Dört bölgeli otomatik", media: "MBUX Ekran", body: "Premium", price: 3200, image: "photos/mercedes_e200.jpg", desc: "Lüks iç mekânı ve üst düzey sürüş konforuyla özel günler için." },
  { id: "corolla", brand: "Toyota", model: "Corolla Sedan", engine: "1.8 Hybrid", year: 2024, power: 140, fuel: "Hibrit", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 471, doors: 4, climate: "Otomatik klima", media: "Apple CarPlay / Android Auto", body: "Sedan", price: 1350, image: "photos/toyota_corolla.jpg", desc: "Konforlu sürüşü ve verimli hibrit motoruyla dengeli bir sedan." },
  { id: "corolla-15", brand: "Toyota", model: "Corolla Sedan", engine: "1.5 Benzin", year: 2023, power: 125, fuel: "Benzin", gear: "Manuel", drive: "Önden çekiş", seats: 5, luggage: 471, doors: 4, climate: "Manuel klima", media: "Dokunmatik ekran", body: "Sedan", price: 1150, image: "photos/toyota_corolla.jpg", desc: "Güvenilir benzinli motoru ve manuel vitesiyle ekonomik Corolla." },
  { id: "chr", brand: "Toyota", model: "C-HR", engine: "1.8 Hybrid", year: 2024, power: 140, fuel: "Hibrit", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 388, doors: 5, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "SUV", price: 1600, image: "photos/toyota_chr.jpg", desc: "Modern tasarımı ve düşük tüketimli hibrit sistemiyle şehir SUV'u." },
  { id: "octavia", brand: "Skoda", model: "Octavia", engine: "1.5 TSI DSG", year: 2024, power: 150, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 600, doors: 5, climate: "Çift bölgeli otomatik", media: "Dokunmatik ekran", body: "Sedan", price: 1500, image: "photos/skoda_octavia.jpg", desc: "Geniş bagaj hacmi ve ferah iç mekânıyla aile kullanımı için uygun." },
  { id: "octavia-tdi", brand: "Skoda", model: "Octavia", engine: "2.0 TDI DSG", year: 2023, power: 150, fuel: "Dizel", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 600, doors: 5, climate: "Çift bölgeli otomatik", media: "Dokunmatik ekran", body: "Sedan", price: 1600, image: "photos/skoda_octavia.jpg", desc: "Güçlü ve ekonomik dizel motoruyla uzun yolların vazgeçilmezi." },
  { id: "tucson", brand: "Hyundai", model: "Tucson", engine: "1.6 T-GDI DCT", year: 2024, power: 180, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 577, doors: 5, climate: "Çift bölgeli otomatik", media: "Apple CarPlay / Android Auto", body: "SUV", price: 1900, image: "photos/hyundai_tucson.jpg", desc: "Yüksek sürüş pozisyonu ve geniş kabiniyle konforlu bir SUV." },
  { id: "i20", brand: "Hyundai", model: "i20", engine: "1.4 MPI", year: 2023, power: 100, fuel: "Benzin", gear: "Otomatik", drive: "Önden çekiş", seats: 5, luggage: 352, doors: 5, climate: "Otomatik klima", media: "Dokunmatik ekran", body: "Hatchback", price: 1050, image: "photos/hyundai_i20.jpg", desc: "Kompakt, çevik ve donanımlı; şehir içi kullanım için ideal hatchback." }
];

function formatPrice(n) { return "₺" + n.toLocaleString("tr-TR"); }
function weeklyPrice(n) { return Math.round((n * 6.4) / 100) * 100; }
function getRentalStatuses() {
  try {
    const saved = JSON.parse(localStorage.getItem("yolcuCarStatuses") || "{}");
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch (error) {
    console.warn("Araç durumları okunamadı; boş durum listesi kullanılıyor.", error);
    return {};
  }
}
function findCar(id) {
  for (let i = 0; i < carList.length; i++) {
    if (carList[i].id === id) return carList[i];
  }
  return null;
}

function createCarCard(car) {
  const fullName = car.brand + " " + car.model;
  return '<article class="car-card" data-id="' + car.id + '">' +
    '<div class="car-media"><div class="car-thumb"><img src="' + car.image + '" alt="' + fullName + '"><span class="car-badge">' + car.body + '</span></div></div>' +
    '<div class="car-body"><div class="car-head"><div><h2>' + fullName + '</h2><p class="car-version">' + car.engine + ' · ' + car.year + '</p></div>' +
      '<p class="availability" data-car-status="' + car.id + '">Durum: <strong>Müsait</strong></p></div>' +
      '<ul class="car-specs"><li>' + car.gear + '</li><li>' + car.fuel + '</li><li>' + car.seats + ' Kişi</li><li>' + car.luggage + ' L</li><li>' + car.power + ' HP</li></ul>' +
      '<p class="car-desc">' + car.desc + '</p></div>' +
    '<div class="car-price-box"><div><span class="price-label">Günlük</span><strong class="price">' + formatPrice(car.price) + '</strong>' +
      '<small>Haftalık ' + formatPrice(weeklyPrice(car.price)) + '</small></div>' +
      '<div class="price-actions"><a class="button" data-rent-car="' + car.id + '" href="kiralama.html?car=' + car.id + '">Hemen Kirala</a>' +
      '<a class="button button-outline" href="arac-detay.html?car=' + car.id + '">Detayları Gör</a></div></div></article>';
}

const carListEl = document.getElementById("car-list");
if (carListEl) carListEl.innerHTML = carList.map(createCarCard).join("");

const priceTableBody = document.getElementById("price-table-body");
if (priceTableBody) {
  priceTableBody.innerHTML = carList.map(function (c) {
    return "<tr><td><strong>" + c.brand + " " + c.model + "</strong><br><small>" + c.engine + "</small></td>" +
      "<td>" + formatPrice(c.price) + "</td><td>" + formatPrice(weeklyPrice(c.price)) + "</td><td>" + c.gear + "</td><td>" + c.fuel + "</td><td>" + c.seats + " kişi</td>" +
      '<td><span data-car-status="' + c.id + '">Müsait</span></td><td><button type="button" class="button button-light return-car" data-return-car="' + c.id + '" hidden>Teslim Et</button></td></tr>';
  }).join("");
}

const selectedCar = findCar(new URLSearchParams(window.location.search).get("car"));

const chooseCar = document.getElementById("choose-car");
const carDetail = document.getElementById("car-detail");
if (chooseCar && carDetail && selectedCar) {
  const title = selectedCar.brand + " " + selectedCar.model + " " + selectedCar.engine;
  chooseCar.hidden = true;
  carDetail.hidden = false;
  document.getElementById("detail-heading").textContent = title;
  document.getElementById("detail-intro").textContent = "Seçtiğiniz aracın teknik ve donanım özellikleri.";
  document.getElementById("car-name").textContent = title;
  document.getElementById("car-description").textContent = selectedCar.desc;
  document.getElementById("detail-image").src = selectedCar.image;
  document.getElementById("detail-image").alt = title;

  const specs = [
    ["Marka", selectedCar.brand], ["Model", selectedCar.model], ["Model yılı", selectedCar.year],
    ["Motor", selectedCar.engine], ["Güç", selectedCar.power + " HP"], ["Yakıt", selectedCar.fuel],
    ["Vites", selectedCar.gear], ["Çekiş", selectedCar.drive], ["Koltuk", selectedCar.seats + " kişi"],
    ["Bagaj", selectedCar.luggage + " litre"], ["Klima", selectedCar.climate],
    ["Multimedya", selectedCar.media], ["Kapı", selectedCar.doors + " kapı"], ["Günlük fiyat", formatPrice(selectedCar.price)]
  ];
  const specGrid = document.getElementById("spec-grid");
  specs.forEach(function (s) { specGrid.innerHTML += "<div><span>" + s[0] + "</span><strong>" + s[1] + "</strong></div>"; });
}

const carSelect = document.getElementById("car-select");
const carDropdown = document.getElementById("car-dropdown");
const carDropdownBtn = document.getElementById("car-dropdown-btn");
const carDropdownList = document.getElementById("car-dropdown-list");

function selectCarOption(id) {
  if (!carSelect || !carDropdownBtn) return;
  const statuses = getRentalStatuses();
  const car = id && statuses[id] !== "in-use" ? findCar(id) : null;
  if (!car) {
    carSelect.value = "";
    carDropdownBtn.innerHTML = "Müsait bir araç seçiniz...";
  } else {
    carSelect.value = car.id;
    carDropdownBtn.innerHTML =
      '<img src="' + car.image + '" alt="' + car.brand + " " + car.model + '">' +
      '<span class="car-option-info"><strong>' + car.brand + " " + car.model + " · " + car.engine + '</strong>' +
        '<span>' + car.gear + " · " + car.fuel + " · " + car.seats + ' Kişi</span></span>' +
      '<span class="car-option-price">' + formatPrice(car.price) + '/gün</span>';
  }
  if (carDropdownList) carDropdownList.hidden = true;
}

function updateCarSelect() {
  if (!carSelect || !carDropdownList) return;
  const statuses = getRentalStatuses();
  carDropdownList.innerHTML = "";

  carList.forEach(function (c) {
    if (statuses[c.id] !== "in-use") {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "car-option";
      item.innerHTML =
        '<img src="' + c.image + '" alt="' + c.brand + " " + c.model + '">' +
        '<span class="car-option-info"><strong>' + c.brand + " " + c.model + " · " + c.engine + '</strong>' +
          '<span>' + c.gear + " · " + c.fuel + " · " + c.seats + ' Kişi</span></span>' +
        '<span class="car-option-price">' + formatPrice(c.price) + '/gün</span>';
      item.addEventListener("click", function () { selectCarOption(c.id); });
      carDropdownList.appendChild(item);
    }
  });
  selectCarOption(carSelect.value);
}

if (carDropdownBtn && carDropdownList) {
  carDropdownBtn.addEventListener("click", function () {
    carDropdownList.hidden = !carDropdownList.hidden;
  });
  document.addEventListener("click", function (event) {
    if (!carDropdown.contains(event.target)) carDropdownList.hidden = true;
  });
}

function updateCarStatuses() {
  const statuses = getRentalStatuses();

  document.querySelectorAll("[data-car-status]").forEach(function (el) {
    const inUse = statuses[el.getAttribute("data-car-status")] === "in-use";
    const text = inUse ? "Şu an kullanımda" : "Müsait";
    el.classList.toggle("in-use", inUse);
    el.innerHTML = el.tagName === "SPAN" ? text : "Durum: <strong>" + text + "</strong>";
  });

  document.querySelectorAll("[data-rent-car]").forEach(function (btn) {
    const id = btn.getAttribute("data-rent-car");
    const inUse = statuses[id] === "in-use";
    btn.textContent = inUse ? "Kullanımda" : "Hemen Kirala";
    btn.classList.toggle("button-disabled", inUse);
    if (inUse) btn.removeAttribute("href"); else btn.href = "kiralama.html?car=" + id;
  });

  if (selectedCar) {
    const inUse = statuses[selectedCar.id] === "in-use";
    const detailStatus = document.getElementById("detail-status");
    const rentLink = document.getElementById("rent-link");
    if (detailStatus) {
      detailStatus.innerHTML = "Durum: <strong>" + (inUse ? "Şu an kullanımda" : "Müsait") + "</strong>";
      detailStatus.classList.toggle("in-use", inUse);
    }
    if (rentLink) {
      rentLink.textContent = inUse ? "Şu An Kullanımda" : "Bu Aracı Kirala";
      rentLink.classList.toggle("button-disabled", inUse);
      if (inUse) rentLink.removeAttribute("href"); else rentLink.href = "kiralama.html?car=" + selectedCar.id;
    }
  }

  document.querySelectorAll("[data-return-car]").forEach(function (btn) {
    btn.hidden = statuses[btn.getAttribute("data-return-car")] !== "in-use";
  });
  updateCarSelect();
}

document.querySelectorAll("[data-return-car]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const statuses = getRentalStatuses();
    delete statuses[btn.getAttribute("data-return-car")];
    localStorage.setItem("yolcuCarStatuses", JSON.stringify(statuses));
    updateCarStatuses();
  });
});

window.addEventListener("storage", updateCarStatuses);
updateCarStatuses();

const rentalForm = document.getElementById("rental-form");
if (rentalForm) {
  const startDate = document.getElementById("start-date");
  const endDate = document.getElementById("end-date");
  const phoneInput = document.getElementById("phone");
  const message = document.getElementById("form-message");

  function showMessage(text, isError) {
    message.hidden = !text;
    message.textContent = text;
    message.classList.toggle("is-error", Boolean(isError));
  }

  if (selectedCar) {
    if (getRentalStatuses()[selectedCar.id] === "in-use") {
      showMessage("Seçtiğiniz araç şu an kullanımda olduğu için tekrar kiralanamaz. Lütfen müsait bir araç seçiniz.", true);
    } else {
      selectCarOption(selectedCar.id);
    }
  }

  phoneInput.addEventListener("input", function () {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 11);
  });

  const noteInput = document.getElementById("note");
  let noteTimer;
  noteInput.addEventListener("scroll", function () {
    noteInput.classList.add("is-scrolling");
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { noteInput.classList.remove("is-scrolling"); }, 700);
  });

  function formatDate(d) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function addDays(str, n) {
    const d = new Date(str + "T12:00:00");
    d.setDate(d.getDate() + n);
    return formatDate(d);
  }
  function updateDateLimits() {
    const today = formatDate(new Date());
    startDate.min = today;
    if (startDate.value && startDate.value < today) startDate.value = today;
    if (startDate.value) {
      endDate.min = addDays(startDate.value, 1);
      endDate.max = addDays(startDate.value, 30);
      if (endDate.value && endDate.value < endDate.min) endDate.value = endDate.min;
      if (endDate.value && endDate.value > endDate.max) endDate.value = endDate.max;
    } else {
      endDate.min = today;
      endDate.removeAttribute("max");
    }
  }
  updateDateLimits();
  startDate.addEventListener("change", updateDateLimits);
  endDate.addEventListener("change", updateDateLimits);

  rentalForm.addEventListener("submit", function (event) {
    event.preventDefault();
    updateDateLimits();
    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const chosen = findCar(carSelect.value);
    const statuses = getRentalStatuses();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (name.length < 3) return showMessage("Lütfen adınızı ve soyadınızı giriniz.", true);
    if (!emailPattern.test(email)) return showMessage("Lütfen geçerli bir e-posta adresi giriniz.", true);
    if (!/^0[0-9]{10}$/.test(phoneInput.value)) return showMessage("Telefon numarası 0 ile başlamalı ve 11 rakam olmalıdır.", true);
    if (!chosen || statuses[chosen.id] === "in-use") {
      updateCarSelect();
      return showMessage("Lütfen müsait bir araç seçiniz.", true);
    }
    const startValue = startDate.value;
    const endValue = endDate.value;
    const startDay = startValue ? new Date(startValue + "T12:00:00") : null;
    const endDay = endValue ? new Date(endValue + "T12:00:00") : null;
    const days = startDay && endDay ? Math.round((endDay - startDay) / 86400000) : 0;
    const todayValue = formatDate(new Date());
    if (!startValue || !endValue || startValue < todayValue || days < 1 || days > 30) {
      return showMessage("Lütfen 1 ile 30 gün arasında geçerli tarihler seçiniz.", true);
    }

    statuses[chosen.id] = "in-use";
    localStorage.setItem("yolcuCarStatuses", JSON.stringify(statuses));
    rentalForm.reset();
    updateDateLimits();
    updateCarStatuses();
    showMessage("Teşekkürler " + name + "! " + chosen.brand + " " + chosen.model + " için " + days + " günlük kiralama kaydı oluşturuldu.", false);
  });
}

const filterPanel = document.getElementById("filter-panel");
if (filterPanel && carListEl) {
  const minPriceInput = document.getElementById("filter-min-price");
  const priceInput = document.getElementById("filter-price");
  const rangeTrack = document.getElementById("range-track");
  const sortSelect = document.getElementById("sort-select");

  function addCheckboxList(containerId, prop, suffix) {
    const values = [];
    const counts = {};
    const modelBrand = {};
    carList.forEach(function (c) {
      const val = String(c[prop]);
      if (!values.includes(val)) values.push(val);
      counts[val] = (counts[val] || 0) + 1;
      if (prop === "model") modelBrand[val] = c.brand;
    });
    values.sort();

    const box = document.getElementById(containerId);
    values.forEach(function (val) {
      const brandInfo = prop === "model" ? ' <small>' + modelBrand[val] + '</small>' : "";
      const brandAttr = prop === "model" ? ' data-brand="' + modelBrand[val] + '"' : "";
      box.innerHTML += '<label class="check-item"' + brandAttr + '>' +
        '<input type="checkbox" name="' + prop + '" value="' + val + '">' +
        '<span class="check-label">' + val + (suffix || "") + brandInfo + '</span>' +
        '<span class="check-count">' + counts[val] + '</span></label>';
    });
  }

  addCheckboxList("filter-gear", "gear");
  addCheckboxList("filter-fuel", "fuel");
  addCheckboxList("filter-seats", "seats", " Kişilik");
  addCheckboxList("filter-brand", "brand");
  addCheckboxList("filter-model", "model");

  let minP = carList[0].price, maxP = carList[0].price;
  carList.forEach(function (c) {
    if (c.price < minP) minP = c.price;
    if (c.price > maxP) maxP = c.price;
  });
  minPriceInput.min = minP;
  minPriceInput.max = maxP;
  minPriceInput.step = 50;
  minPriceInput.value = minP;

  priceInput.min = minP;
  priceInput.max = maxP;
  priceInput.step = 50;
  priceInput.value = maxP;

  function getChecked(name) {
    const list = [];
    filterPanel.querySelectorAll('input[name="' + name + '"]:checked').forEach(function (el) { list.push(el.value); });
    return list;
  }

  function applyFilters() {
    const gears = getChecked("gear"), fuels = getChecked("fuel");
    const seats = getChecked("seats"), brands = getChecked("brand");

    filterPanel.querySelectorAll("#filter-model .check-item").forEach(function (item) {
      const show = brands.length === 0 || brands.includes(item.getAttribute("data-brand"));
      item.hidden = !show;
      if (!show) item.querySelector("input").checked = false;
    });

    const models = getChecked("model");
    let minPrice = Number(minPriceInput.value);
    let maxPrice = Number(priceInput.value);

    if (minPrice > maxPrice) {
      if (this === minPriceInput) {
        minPrice = maxPrice;
        minPriceInput.value = minPrice;
      } else {
        maxPrice = minPrice;
        priceInput.value = maxPrice;
      }
    }

    minPriceInput.style.zIndex = minPrice > maxP - 100 ? 4 : 3;
    priceInput.style.zIndex = 3;

    const leftPercent = ((minPrice - minP) / (maxP - minP)) * 100;
    const rightPercent = ((maxPrice - minP) / (maxP - minP)) * 100;
    rangeTrack.style.background =
      "linear-gradient(to right, #e3e7eb " + leftPercent + "%, #d8872d " + leftPercent + "%, #d8872d " + rightPercent + "%, #e3e7eb " + rightPercent + "%)";

    document.getElementById("price-min-label").textContent = formatPrice(minPrice);
    document.getElementById("price-max-label").textContent = formatPrice(maxPrice);

    const filtered = carList.filter(function (c) {
      return (gears.length === 0 || gears.includes(c.gear)) &&
        (fuels.length === 0 || fuels.includes(c.fuel)) &&
        (seats.length === 0 || seats.includes(String(c.seats))) &&
        (brands.length === 0 || brands.includes(c.brand)) &&
        (models.length === 0 || models.includes(c.model)) &&
        c.price >= minPrice && c.price <= maxPrice;
    });

    if (sortSelect.value === "price-asc") filtered.sort(function (a, b) { return a.price - b.price; });
    if (sortSelect.value === "price-desc") filtered.sort(function (a, b) { return b.price - a.price; });

    carListEl.innerHTML = filtered.map(createCarCard).join("");
    updateCarStatuses();
    document.getElementById("result-count").textContent = filtered.length;
    document.getElementById("no-results").hidden = filtered.length > 0;
  }

  filterPanel.addEventListener("change", applyFilters);
  minPriceInput.addEventListener("input", applyFilters);
  priceInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

  let scrollTimer;
  filterPanel.addEventListener("scroll", function () {
    filterPanel.classList.add("is-scrolling");
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      filterPanel.classList.remove("is-scrolling");
    }, 700);
  });

  document.getElementById("reset-filters").addEventListener("click", function () {
    filterPanel.querySelectorAll('input[type="checkbox"]').forEach(function (el) { el.checked = false; });
    minPriceInput.value = minP;
    priceInput.value = maxP;
    applyFilters();
  });
  applyFilters();
}
