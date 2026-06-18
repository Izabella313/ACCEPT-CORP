let stage = 0;
let checked = false;

let name = "";
let input;

// checkbox growth
let baseCheckSize = 20;

// final text
let fullTextLines = [
  "ACCEPT CORP // AUTONOMICZNY SYSTEM KOMPILACJI ZGÓD",
  "",
  "inicjalizacja macierzy zgód użytkownika...",
  "analiza strumieni danych behawioralnych...",
  "budowanie modelu tożsamości predykcyjnej...",
  "",
  "zgoda.cookies = TRUE  // identyfikatory sesji i mechanizmy śledzenia",
  "zgoda.cookies.magazyn_danych = TRUE  // łączenie aktywności między sesjami",
  "",
  "zgoda.śledzenie_zachowań = TRUE  // czas reakcji, ruch kursora, mikro-opóźnienia",
  "zgoda.inferencja_zachowań = TRUE  // probabilistyczne odtwarzanie intencji",
  "",
  "zgoda.tworzenie_profilu = TRUE  // generowanie dynamicznego grafu tożsamości",
  "zgoda.ciągła_aktualizacja_profilu = TRUE  // modyfikacja modelu w czasie rzeczywistym",
  "",
  "zgoda.model_predykcyjny = TRUE  // silnik przewidywania przyszłych działań",
  "zgoda.przejęcie_predykcji = TRUE  // system może wyprzedzać decyzje użytkownika",
  "",
  "zgoda.integracja_systemowa = TRUE  // fuzja danych z siecią centralną ACCEPT CORP",
  "zgoda.trwałe_powiązanie = TRUE  // wydanie nieodwracalnego tokenu powiązania",
  "",
  "uwaga systemowa:",
  "sygnatura zgody użytkownika uznana za ważną w adaptacyjnym progu zgodności",
  "",
  "ostrzeżenie:",
  "protokół cofnięcia niedostępny z powodu rekurencyjnego łańcucha akceptacji",
  "",
  ">> STATUS UŻYTKOWNIKA: MIGRACJA ZAKOŃCZONA",
  ">> TOŻSAMOŚĆ: ZDEKOMPOZYCJA DO MODELU SYSTEMOWEGO",
  "",
  "NIE ZAAKCEPTOWAŁEŚ WSZYSTKIEGO.",
  "STAŁEŚ SIĘ WSZYSTKIM, CO ZAAKCEPTOWAŁEŚ.",
];

let currentLine = 0;
let typingSpeed = 17;

// kamerka
let cam;
let stage10StartTime = null;

const stepSize = 3;
const density = "JESTEŚ NASZ";

function setup() {
  createCanvas(windowWidth, windowHeight);

  input = createInput("");
  input.hide();

  cam = createCapture(VIDEO);
  cam.size(320, 240);
  cam.hide();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// okno srodki
function getWindowRect() {
  let w = 740;
  let h = 460;

  let x = (width - w) / 2;
  let y = (height - h) / 2;

  return { x, y, w, h };
}

// XP background
function drawXPBackground() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);
    let c = lerpColor(color(120, 170, 240), color(40, 90, 170), inter);
    stroke(c);
    line(0, y, width, y);
  }
}

// window
function drawWindow() {
  let r = getWindowRect();

  fill(235);
  stroke(120);
  rect(r.x, r.y, r.w, r.h, 6);

  fill(0, 70, 200);
  rect(r.x, r.y, r.w, 30, 6);

  fill(255);
  textSize(14);
  textAlign(LEFT, CENTER);
  text("ACCEPT CORP SYSTEM", r.x + 15, r.y + 15);
}

function draw() {

  let r = getWindowRect();

  // okno 9
  if (stage == 9) {
    background(0);

    fill(0, 255, 120);
    textSize(13);
    textAlign(LEFT, TOP);

    let x = r.x + 20;
    let y = r.y + 50;
    let lineH = 16;

    for (let i = 0; i < currentLine; i++) {
      text(fullTextLines[i], x, y + i * lineH);
    }

    if (frameCount % typingSpeed === 0) {
      if (currentLine < fullTextLines.length) {
        currentLine++;
      }
    }

    if (currentLine >= fullTextLines.length) {
      if (stage10StartTime === null) {
        stage10StartTime = millis();
      }
      if (millis() - stage10StartTime > 6000) {
        stage = 10;
      }
    }

    return;
  }

  // okno 10
  if (stage == 10) {
    background(0);

    if (cam) {
      cam.loadPixels();

      textSize(stepSize);
      textAlign(CENTER, CENTER);
      noStroke();

      for (let x = 0; x < cam.width; x += stepSize) {
        for (let y = 0; y < cam.height; y += stepSize) {

          let i = (x + y * cam.width) * 4;

          let r = cam.pixels[i];
          let g = cam.pixels[i + 1];
          let b = cam.pixels[i + 2];

          let brightness = (r + g + b) / 3;

          let charIndex = floor(map(brightness, 0, 255, density.length - 1, 0));
          let character = density.charAt(charIndex);

          fill(0, 255, 120);

          text(
            character,
            x * (width / cam.width),
            y * (height / cam.height)
          );
        }
      }
    }

    fill(0, 255, 120);
    textSize(24);
    textAlign(CENTER, CENTER);
    text("SYSTEM: SYGNAŁ TOŻSAMOŚCI PRZECHWYCONY", width / 2, height - 80);

    textSize(16);
    text("JESTEŚ NASZ", width / 2, height - 50);

    return;
  }

  // wzor
  drawXPBackground();
  drawWindow();

  fill(0);
  textAlign(LEFT, TOP);

  let tx = r.x + 40;
  let ty = r.y + 60;

  if (stage == 0) {
    text("Dostęp do systemu\n\nAkceptacja warunków wymagana.", tx, ty);
  }

  if (stage == 1) {
    text("Pliki cookies\n\nSystem przechowuje identyfikatory sesji i wzorce zachowań.", tx, ty);
  }

  if (stage == 2) {
    text("Analiza interakcji\n\nRejestrowane są: czas reakcji, ruch kursora, wybory binarne.", tx, ty);
  }

  if (stage == 3) {
    text("Profil użytkownika\n\nTworzony jest dynamiczny model behawioralny powiązany z tożsamością.", tx, ty);
  }

  if (stage == 4) {
    text("Identyfikacja\n\nPodaj imię użytkownika:", tx, ty);
    input.show();
    input.position(r.x + 40, r.y + 200);
  } else {
    input.hide();
  }

  if (stage == 5) {
    text(name + ", akceptujesz przetwarzanie danych behawioralnych w czasie rzeczywistym?", tx, ty);
  }

  if (stage == 6) {
    text(name + ", system generuje predykcję Twoich przyszłych decyzji.", tx, ty);
  }

  if (stage == 7) {
    text("Integracja z siecią centralną ACCEPT CORP.\nProces trwały i nieodwracalny.", tx, ty);
  }

  if (stage == 8) {
    text("Synchronizacja zakończona.\nModel użytkownika został scalony z systemem.", tx, ty);
  }

  drawButtons();
}

// przyciski
function drawButtons() {
  let r = getWindowRect();

  let size = baseCheckSize + stage * 6;

  let cbX = r.x + 40;
  let cbY = r.y + r.h - 100;

  fill(255);
  rect(cbX, cbY, size, size);

  if (checked) {
    line(cbX, cbY, cbX + size, cbY + size);
    line(cbX + size, cbY, cbX, cbY + size);
  }

  fill(0);
  textSize(12);
  textAlign(LEFT, CENTER);
  text("Akceptuję warunki systemu", cbX + size + 10, cbY + 10);

  fill(0, 180, 80);
  rect(r.x + r.w - 150, r.y + r.h - 120, 120, 40);
  fill(255);
  text("AKCEPTUJ", r.x + r.w - 130, r.y + r.h - 100);

  fill(200, 60, 60, 180);
  rect(r.x + r.w - 150, r.y + r.h - 70, 120, 40);
  fill(255);
  text("ODRZUĆ", r.x + r.w - 130, r.y + r.h - 50);
}

// klikanie
function mousePressed() {
  let r = getWindowRect();
  let size = baseCheckSize + stage * 6;

  let cbX = r.x + 40;
  let cbY = r.y + r.h - 100;

  if (
    mouseX > cbX &&
    mouseX < cbX + size &&
    mouseY > cbY &&
    mouseY < cbY + size
  ) {
    checked = !checked;
  }

  if (
    mouseX > r.x + r.w - 150 &&
    mouseX < r.x + r.w - 30 &&
    mouseY > r.y + r.h - 70 &&
    mouseY < r.y + r.h - 30
  ) {
    stage = 0;
    checked = false;
    name = "";
    input.value("");
    currentLine = 0;
    stage10StartTime = null;
  }

  if (
    mouseX > r.x + r.w - 150 &&
    mouseX < r.x + r.w - 30 &&
    mouseY > r.y + r.h - 120 &&
    mouseY < r.y + r.h - 80
  ) {
    if (!checked) return;

    if (stage == 4) {
      name = input.value();
      if (!name) return;
    }

    stage++;
    if (stage > 9) stage = 9;

    checked = false;
  }
}