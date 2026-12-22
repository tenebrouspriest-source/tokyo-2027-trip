(() => {
  "use strict";

  const MAP_W = 430;
  const STORAGE_KEY = "tokyo2027_ro_visited_v1";
  const INTRO_KEY = "tokyo2027_ro_intro_seen_v1";

  const days = window.TRIP_DAYS || [];
  const spots = window.TRIP_SPOTS || [];
  const dayById = Object.fromEntries(days.map((d) => [d.day, d]));

  // DOM Elements
  const mapStage = document.getElementById("mapStage");
  const mapSvg = document.getElementById("mapSvg");
  const decoLayer = document.getElementById("decoLayer");
  const sparkleLayer = document.getElementById("sparkleLayer");
  const nodesLayer = document.getElementById("nodesLayer");
  const walker = document.getElementById("walker");
  const walkerBubble = document.getElementById("walkerBubble");
  const dayBar = document.getElementById("dayBar");
  const progressCount = document.getElementById("progressCount");
  const expBarFill = document.getElementById("expBarFill");

  // Modal & Controls
  const spotModal = document.getElementById("spotModal");
  const modalWindowTitle = document.getElementById("modalWindowTitle");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const mealChoiceView = document.getElementById("mealChoiceView");
  const mealDayChip = document.getElementById("mealDayChip");
  const mealTimeChip = document.getElementById("mealTimeChip");
  const mealVisitedBtn = document.getElementById("mealVisitedBtn");
  const mealNpcPrompt = document.getElementById("mealNpcPrompt");
  const mealTransitBox = document.getElementById("mealTransitBox");
  const mealTransitText = document.getElementById("mealTransitText");
  const npcChoiceList = document.getElementById("npcChoiceList");
  const spotDetailView = document.getElementById("spotDetailView");
  const mealBackBar = document.getElementById("mealBackBar");
  const mealBackBtn = document.getElementById("mealBackBtn");
  const mealPrevChoiceBtn = document.getElementById("mealPrevChoiceBtn");
  const mealNextChoiceBtn = document.getElementById("mealNextChoiceBtn");
  const mealChoiceIdxLabel = document.getElementById("mealChoiceIdxLabel");
  const modalPhotoBox = document.getElementById("modalPhotoBox");
  const modalPhoto = document.getElementById("modalPhoto");
  const modalPhotoBadges = document.getElementById("modalPhotoBadges");
  const photoPrevBtn = document.getElementById("photoPrevBtn");
  const photoNextBtn = document.getElementById("photoNextBtn");
  const photoDots = document.getElementById("photoDots");
  const photoCounter = document.getElementById("photoCounter");
  const visitedToggleBtn = document.getElementById("visitedToggleBtn");
  const modalDayChip = document.getElementById("modalDayChip");
  const modalTimeChip = document.getElementById("modalTimeChip");
  const modalScoreChip = document.getElementById("modalScoreChip");
  const modalTitle = document.getElementById("modalTitle");
  const modalTransitBox = document.getElementById("modalTransitBox");
  const modalTransitText = document.getElementById("modalTransitText");
  const modalSummary = document.getElementById("modalSummary");
  const modalTipsBox = document.getElementById("modalTipsBox");
  const modalTipsText = document.getElementById("modalTipsText");
  const modalCandidates = document.getElementById("modalCandidates");
  const modalExtraLinks = document.getElementById("modalExtraLinks");
  const modalMapBtn = document.getElementById("modalMapBtn");
  const modalTabelogBtn = document.getElementById("modalTabelogBtn");
  const prevSpotBtn = document.getElementById("prevSpotBtn");
  const nextSpotBtn = document.getElementById("nextSpotBtn");
  const spotIndexLabel = document.getElementById("spotIndexLabel");

  // HP Studio Tour Dedicated Deep-Blue Magical Guide Overlay
  const hpGuideModal = document.getElementById("hpGuideModal");
  const hpScrollBody = document.getElementById("hpScrollBody");
  const hpCloseBtn = document.getElementById("hpCloseBtn");
  const hpVisitedBtn = document.getElementById("hpVisitedBtn");
  const hpPrevSpotBtn = document.getElementById("hpPrevSpotBtn");
  const hpNextSpotBtn = document.getElementById("hpNextSpotBtn");
  const hpSpotIndexLabel = document.getElementById("hpSpotIndexLabel");
  const hpSlot1000 = document.getElementById("hpSlot1000");
  const hpSlot0900 = document.getElementById("hpSlot0900");

  // Welcome & Drawer
  const welcomeModal = document.getElementById("welcomeModal");
  const startJourneyBtn = document.getElementById("startJourneyBtn");
  const coupleBtn = document.getElementById("coupleBtn");
  const listToggleBtn = document.getElementById("listToggleBtn");
  const listDrawer = document.getElementById("listDrawer");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const drawerList = document.getElementById("drawerList");
  const locateBtn = document.getElementById("locateBtn");
  const topBtn = document.getElementById("topBtn");

  // State
  let visitedSet = loadVisited();
  let currentSpotIndex = 0;
  let activeModalIndex = 0;
  let activeMealChoiceIdx = null; // null = showing choice menu (for meal-choice spots), number = showing chosen restaurant
  let activePhotos = [];
  let activePhotoIdx = 0;
  let photoLoadToken = 0;
  const preloadedUrls = new Set();
  let totalMapHeight = 1000;
  let roadPathEl = null;
  let progressPathEl = null;
  let totalRoadLen = 0;
  let currentRoadLen = 0;
  let nodeLayout = [];
  let dayZones = [];
  let walkRafId = null;
  let isWalking = false;
  let bubbleTimer = null;

  function loadVisited() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch (_) {}
    return new Set();
  }

  function saveVisited() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...visitedSet]));
    } catch (_) {}
    updateProgressUI();
  }

  function updateProgressUI() {
    progressCount.textContent = `${visitedSet.size}/${spots.length}`;
    const pct = spots.length ? Math.max(3, Math.round((visitedSet.size / spots.length) * 100)) : 0;
    if (expBarFill) expBarFill.style.width = `${pct}%`;
  }

  // ==================== 1. COMPUTE RO MAP GEOMETRY ====================
  function computeLayout() {
    const xPattern = [125, 295, 310, 150, 118, 275, 305, 145];
    let y = 84;
    let patternCursor = 0;

    nodeLayout = [];
    dayZones = [];

    days.forEach((dayObj, dIdx) => {
      const daySpots = spots
        .map((s, idx) => ({ s, idx }))
        .filter((item) => item.s.day === dayObj.day);

      const zoneStartY = dIdx === 0 ? 0 : y - 28;
      const signY = y + 20;
      y += 172; // extra breathing room below 2-line RO signboard so sprite + flapping wings never overlap!

      const firstSpotIndex = daySpots.length ? daySpots[0].idx : 0;

      daySpots.forEach(({ s, idx }) => {
        const x = xPattern[patternCursor % xPattern.length];
        patternCursor++;
        nodeLayout.push({
          spot: s,
          index: idx,
          x,
          y,
          roadLen: 0
        });
        y += 126;
      });

      const zoneEndY = y + 14;
      dayZones.push({
        dayObj,
        startY: zoneStartY,
        endY: zoneEndY,
        signY,
        firstSpotIndex
      });

      y += 44;
    });

    totalMapHeight = y + 40;
    if (dayZones.length) {
      dayZones[dayZones.length - 1].endY = totalMapHeight;
    }
  }

  function buildSmoothPath(points) {
    if (points.length < 2) return "";
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // ==================== 2. RENDER RO FIELD & TOWN SVG MAP ====================
  function renderMap() {
    mapSvg.setAttribute("viewBox", `0 0 ${MAP_W} ${totalMapHeight}`);
    mapStage.style.aspectRatio = `${MAP_W} / ${totalMapHeight}`;
    mapSvg.innerHTML = "";
    decoLayer.innerHTML = "";
    nodesLayer.innerHTML = "";

    const defs = svgEl("defs");

    // Classic RO Warp Portal radial glow
    const warpGrad = svgEl("radialGradient", { id: "ro-warp-glow" });
    warpGrad.appendChild(svgEl("stop", { offset: "0%", "stop-color": "#FFFFFF", "stop-opacity": "0.95" }));
    warpGrad.appendChild(svgEl("stop", { offset: "45%", "stop-color": "#64D2FF", "stop-opacity": "0.75" }));
    warpGrad.appendChild(svgEl("stop", { offset: "100%", "stop-color": "#267CE6", "stop-opacity": "0" }));
    defs.appendChild(warpGrad);

    dayZones.forEach(({ dayObj }) => {
      const grad = svgEl("linearGradient", {
        id: `grad-day-${dayObj.day}`,
        x1: "0",
        y1: "0",
        x2: "0",
        y2: "1"
      });
      grad.appendChild(svgEl("stop", { offset: "0%", "stop-color": dayObj.bgFrom }));
      grad.appendChild(svgEl("stop", { offset: "100%", "stop-color": dayObj.bgTo }));
      defs.appendChild(grad);
    });
    mapSvg.appendChild(defs);

    // 2a. Illustrated Scenic Storybook Backgrounds for Each Day (No flat grid!)
    const bgGroup = svgEl("g");
    dayZones.forEach(({ dayObj, startY, endY }, idx) => {
      const h = endY - startY;
      bgGroup.appendChild(
        svgEl("rect", {
          x: 0,
          y: startY,
          width: MAP_W,
          height: h + 4,
          fill: `url(#grad-day-${dayObj.day})`
        })
      );

      // Soft curved biome hill transition at top of each day
      if (idx > 0) {
        const wavePath = `M 0 ${startY + 18} Q 110 ${startY - 18}, 215 ${startY + 10} T 430 ${startY + 8} L 430 ${startY + 42} L 0 ${startY + 42} Z`;
        bgGroup.appendChild(svgEl("path", { d: wavePath, fill: dayObj.bgFrom, opacity: "0.96" }));
      }

      // Paint rich custom scenic illustration layers unique to each day's Tokyo itinerary!
      drawDayScenicBackdrop(bgGroup, dayObj.biome, startY, endY);
    });
    mapSvg.appendChild(bgGroup);

    // 2b. Classic RO Field Scenery (trees, wooden fences, tiny clovers, snow pines) safely away from nodes
    const sceneryGroup = svgEl("g");
    const isNearNodeOrSign = (tx, ty) => {
      for (const n of nodeLayout) {
        if (Math.hypot(n.x - tx, n.y - ty) < 88) return true;
      }
      for (const z of dayZones) {
        if (Math.abs(z.signY - ty) < 62 && Math.abs(215 - tx) < 185) return true;
      }
      return false;
    };

    let seed = 20270120;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const getBiomeAtY = (ty) => {
      for (const z of dayZones) {
        if (ty >= z.startY && ty <= z.endY) return z.dayObj.biome;
      }
      return "field";
    };

    for (let ty = 140; ty < totalMapHeight - 60; ty += 66) {
      const biome = getBiomeAtY(ty);
      const candidates = [34 + rand() * 34, MAP_W - 34 - rand() * 34];
      candidates.forEach((tx) => {
        if (isNearNodeOrSign(tx, ty)) return;
        const roll = rand();
        if (roll < 0.48) {
          drawRoTree(sceneryGroup, tx, ty, 0.78 + rand() * 0.32, biome);
        } else if (roll < 0.72) {
          drawRoFence(sceneryGroup, tx, ty);
        } else if (roll < 0.88) {
          drawRoBush(sceneryGroup, tx, ty, biome === "fuji");
        } else {
          drawMiniPoring(sceneryGroup, tx, ty);
        }
      });
    }
    mapSvg.appendChild(sceneryGroup);

    // 2c. Classic RO Cobblestone / Dirt Adventure Road
    const roadPoints = [];
    if (nodeLayout.length) {
      roadPoints.push({ x: 215, y: 26 });
      nodeLayout.forEach((n) => roadPoints.push({ x: n.x, y: n.y }));
      const last = nodeLayout[nodeLayout.length - 1];
      roadPoints.push({ x: 215, y: Math.min(totalMapHeight - 10, last.y + 84) });
    }
    const roadD = buildSmoothPath(roadPoints);

    // Road drop shadow
    mapSvg.appendChild(
      svgEl("path", {
        d: roadD,
        fill: "none",
        stroke: "rgba(38, 60, 42, 0.2)",
        "stroke-width": "46",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        transform: "translate(0, 5)"
      })
    );
    // Warm cobblestone edge
    mapSvg.appendChild(
      svgEl("path", {
        d: roadD,
        fill: "none",
        stroke: "#B38E68",
        "stroke-width": "40",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })
    );
    // Classic RO Prontera / Field sandy-cream road
    roadPathEl = svgEl("path", {
      id: "roadPath",
      d: roadD,
      fill: "none",
      stroke: "#F8EED8",
      "stroke-width": "32",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    });
    mapSvg.appendChild(roadPathEl);

    // Subtle stone pavers dash
    mapSvg.appendChild(
      svgEl("path", {
        d: roadD,
        fill: "none",
        stroke: "#DEC59D",
        "stroke-width": "3",
        "stroke-dasharray": "6 12",
        "stroke-linecap": "round"
      })
    );

    // Blue glowing RO Warp Trail up to current spot
    progressPathEl = svgEl("path", {
      d: roadD,
      fill: "none",
      stroke: "#5FB4F7",
      "stroke-width": "7",
      "stroke-linecap": "round",
      opacity: "0.62"
    });
    mapSvg.appendChild(progressPathEl);

    // Classic RO glowing Warp Portal swirls right beneath each Day transition!
    dayZones.forEach(({ signY }, idx) => {
      if (idx > 0) {
        const portalY = signY - 36;
        const pg = svgEl("g", { transform: `translate(215, ${portalY})` });
        pg.appendChild(svgEl("ellipse", { cx: 0, cy: 0, rx: 32, ry: 13, fill: "url(#ro-warp-glow)" }));
        pg.appendChild(svgEl("ellipse", { cx: 0, cy: 0, rx: 20, ry: 7.5, fill: "none", stroke: "#FFFFFF", "stroke-width": "2", opacity: "0.85" }));
        mapSvg.appendChild(pg);
      }
    });

    totalRoadLen = roadPathEl.getTotalLength();
    progressPathEl.setAttribute("stroke-dasharray", `${totalRoadLen} ${totalRoadLen}`);
    mapNodesToRoadLengths();

    // 2d. RO Map Signboards & Isometric RO Stickers
    dayZones.forEach(({ dayObj, startY, endY, signY }) => {
      const sign = document.createElement("div");
      sign.className = "day-signboard";
      sign.id = `day-sign-${dayObj.day}`;
      sign.style.top = `${(signY / totalMapHeight) * 100}%`;
      sign.innerHTML = `
        <div class="day-signboard-top">
          <span class="day-signboard-badge" style="background:${dayObj.accent}">Day ${dayObj.day} · ${dayObj.date} (${dayObj.weekday})</span>
          <span class="day-signboard-romap">${dayObj.shortZone}</span>
        </div>
        <span class="day-signboard-title">${dayObj.emoji} ${dayObj.theme}</span>
      `;
      decoLayer.appendChild(sign);

      (dayObj.deco || []).forEach((d) => {
        const img = document.createElement("img");
        img.src = d.src;
        img.alt = "";
        img.className = "deco-sticker";
        if (d.src.includes("poring")) img.classList.add("is-poring");
        if (d.src.includes("airship")) img.classList.add("is-airship");
        const decoY = startY + (endY - startY) * d.offsetRatio;
        const decoX = d.side === "left" ? 68 : MAP_W - 68;
        img.style.left = `${(decoX / MAP_W) * 100}%`;
        img.style.top = `${(decoY / totalMapHeight) * 100}%`;
        img.style.width = `${Math.round(104 * (d.scale || 1))}px`;
        decoLayer.appendChild(img);
      });
    });

    // 2e. Clickable RO Spot Nodes
    nodeLayout.forEach((item) => {
      const { spot, index, x, y } = item;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spot-node";
      btn.dataset.index = String(index);
      btn.style.left = `${(x / MAP_W) * 100}%`;
      btn.style.top = `${(y / totalMapHeight) * 100}%`;
      btn.setAttribute("aria-label", `Day ${spot.day} ${spot.name}`);

      btn.innerHTML = `
        <span class="node-disc">
          <span class="node-emoji">${spot.icon}</span>
        </span>
        <span class="node-label">
          <span class="node-time">${spot.time}</span>
          <span class="node-name">${spot.shortName}</span>
        </span>
      `;

      btn.addEventListener("click", () => handleNodeTap(index));
      nodesLayer.appendChild(btn);
    });

    refreshNodeStates();
  }

  // Rich Illustrated Storybook Scenic Backdrops tailored for each Tokyo Day
  function drawDayScenicBackdrop(parent, biome, startY, endY) {
    const h = endY - startY;
    const g = svgEl("g");

    const addCloud = (cx, cy, sc = 1, op = 0.72) => {
      const cg = svgEl("g", { transform: `translate(${cx}, ${cy}) scale(${sc})`, opacity: String(op) });
      cg.appendChild(svgEl("ellipse", { cx: 0, cy: 4, rx: 32, ry: 12, fill: "#FFFFFF" }));
      cg.appendChild(svgEl("circle", { cx: -14, cy: -2, r: 12, fill: "#FFFFFF" }));
      cg.appendChild(svgEl("circle", { cx: 4, cy: -6, r: 15, fill: "#FFFFFF" }));
      cg.appendChild(svgEl("circle", { cx: 18, cy: 0, r: 10, fill: "#FFFFFF" }));
      g.appendChild(cg);
    };

    const addRollingHill = (y, fill, op = 0.45, flip = false) => {
      const d = flip
        ? `M 0 ${y + 38} Q 130 ${y - 26}, 260 ${y + 18} T 430 ${y - 6} L 430 ${y + 120} L 0 ${y + 120} Z`
        : `M 0 ${y + 8} Q 120 ${y - 28}, 235 ${y + 14} T 430 ${y + 16} L 430 ${y + 120} L 0 ${y + 120} Z`;
      g.appendChild(svgEl("path", { d, fill, opacity: String(op) }));
    };

    const addCitySilhouette = (baseY, fill, op = 0.22) => {
      const bldgs = [
        [8, 46, 36], [42, 74, 30], [70, 56, 34], [108, 92, 28], [140, 62, 40],
        [248, 86, 32], [282, 54, 38], [322, 98, 30], [356, 68, 36], [392, 52, 34]
      ];
      const cg = svgEl("g", { opacity: String(op) });
      bldgs.forEach(([bx, bh, bw]) => {
        cg.appendChild(svgEl("rect", { x: bx, y: baseY - bh, width: bw, height: bh + 20, rx: 3, fill }));
        // Tiny warm glowing windows
        for (let wy = baseY - bh + 9; wy < baseY - 10; wy += 14) {
          for (let wx = bx + 6; wx < bx + bw - 8; wx += 10) {
            cg.appendChild(svgEl("rect", { x: wx, y: wy, width: 4, height: 6, rx: 1, fill: "#FFF8D6", opacity: "0.75" }));
          }
        }
      });
      g.appendChild(cg);
    };

    const addBokehLights = (y0, y1, count, color) => {
      for (let i = 0; i < count; i++) {
        const bx = 24 + ((i * 89) % (MAP_W - 48));
        const by = y0 + ((i * 113) % Math.max(40, y1 - y0));
        const r = 4 + (i % 4) * 3.5;
        g.appendChild(svgEl("circle", { cx: bx, cy: by, r, fill: color, opacity: String(0.2 + (i % 3) * 0.14) }));
      }
    };

    if (biome === "akiba") {
      // Sunset Arrival & Akihabara Skyline + Meadow Hills
      g.appendChild(svgEl("circle", { cx: 342, cy: startY + 130, r: 44, fill: "#FFF5D6", opacity: "0.72" }));
      addCloud(82, startY + 110, 1.05, 0.78);
      addCloud(330, startY + 210, 0.85, 0.65);
      addCitySilhouette(startY + 340, "#C48A69", 0.24);
      addRollingHill(startY + 355, "#CBE0A6", 0.65, false);
      addRollingHill(startY + 540, "#B8D68F", 0.58, true);
      addBokehLights(startY + 280, endY - 40, 12, "#FFF2B2");
    } else if (biome === "asakusa") {
      // Asakusa Sakura Hills + Winding Shimmering Sumida River + Skytree Sky
      addCloud(335, startY + 130, 1.0, 0.75);
      addCloud(90, startY + 320, 0.9, 0.68);
      addRollingHill(startY + 220, "#F9CAD5", 0.55, false);
      // Winding pastel Sumida River ribbon flowing diagonally across the Asakusa/Skytree zone
      const riverY = startY + h * 0.48;
      g.appendChild(svgEl("path", {
        d: `M -20 ${riverY - 35} C 110 ${riverY - 95}, 270 ${riverY + 45}, 450 ${riverY - 25} L 450 ${riverY + 95} C 270 ${riverY + 165}, 110 ${riverY + 25}, -20 ${riverY + 85} Z`,
        fill: "#A3D5F5",
        opacity: "0.52"
      }));
      // Soft water shimmer lines
      for (let i = 0; i < 6; i++) {
        const rx = 38 + i * 68;
        const ry = riverY + (i % 2 === 0 ? 15 : 42);
        g.appendChild(svgEl("path", { d: `M ${rx} ${ry} Q ${rx + 18} ${ry - 5}, ${rx + 36} ${ry}`, fill: "none", stroke: "#FFFFFF", "stroke-width": "2.4", "stroke-linecap": "round", opacity: "0.65" }));
      }
      addRollingHill(startY + h * 0.72, "#BCE0F7", 0.55, true);
      addCitySilhouette(endY - 90, "#6E92BC", 0.2);
      addBokehLights(startY + 120, startY + h * 0.45, 16, "#FFAEBF");
      addBokehLights(startY + h * 0.65, endY - 40, 14, "#FFF6C4");
    } else if (biome === "kawagoe") {
      // Koedo Kawagoe Edo Rooftops -> Ikebukuro Twilight
      addCloud(95, startY + 135, 0.95, 0.72);
      addRollingHill(startY + 220, "#C7DFA3", 0.55, false);
      // Traditional Edo curved tile roof silhouettes
      const edoY = startY + 360;
      const edoG = svgEl("g", { opacity: "0.24", fill: "#6D5B4B" });
      edoG.appendChild(svgEl("path", { d: `M 16 ${edoY} L 42 ${edoY - 24} L 116 ${edoY - 24} L 142 ${edoY} Z` }));
      edoG.appendChild(svgEl("rect", { x: 30, y: edoY, width: 98, height: 48 }));
      edoG.appendChild(svgEl("path", { d: `M 290 ${edoY + 34} L 312 ${edoY + 12} L 392 ${edoY + 12} L 414 ${edoY + 34} Z` }));
      edoG.appendChild(svgEl("rect", { x: 302, y: edoY + 34, width: 100, height: 46 }));
      g.appendChild(edoG);
      addRollingHill(startY + h * 0.55, "#CEC8EB", 0.52, true);
      addCitySilhouette(endY - 120, "#7E73AB", 0.22);
      addBokehLights(startY + h * 0.58, endY - 30, 18, "#FFE9A6");
    } else if (biome === "harajuku") {
      // Meiji Jingu Sunlit Forest Rays -> Harajuku & Shibuya Pastel Skyline
      // Soft golden sunbeams slanting across forest canopy
      for (let i = 0; i < 4; i++) {
        const sx = 30 + i * 115;
        g.appendChild(svgEl("polygon", {
          points: `${sx},${startY} ${sx + 48},${startY} ${sx - 25},${startY + 420} ${sx - 75},${startY + 420}`,
          fill: "#FFFCE6",
          opacity: "0.24"
        }));
      }
      addRollingHill(startY + 210, "#A9D2A4", 0.55, false);
      addRollingHill(startY + 420, "#B8D9B5", 0.48, true);
      addCloud(330, startY + h * 0.55, 0.95, 0.7);
      addRollingHill(startY + h * 0.65, "#F5C6DF", 0.52, false);
      addCitySilhouette(endY - 90, "#BA7E9E", 0.2);
      addBokehLights(startY + h * 0.62, endY - 40, 14, "#FFFFFF");
    } else if (biome === "ginza") {
      // Sunny Kasukabe Meadow -> Nihonbashi Golden Illumination & Ginza Strawberries
      g.appendChild(svgEl("circle", { cx: 88, cy: startY + 120, r: 34, fill: "#FFFCE0", opacity: "0.8" }));
      addCloud(295, startY + 125, 1.0, 0.78);
      addCloud(105, startY + 280, 0.85, 0.68);
      addRollingHill(startY + 290, "#EFE1A8", 0.52, false);
      // Warm golden COREDO illumination arch garlands
      const litY = startY + h * 0.56;
      g.appendChild(svgEl("path", { d: `M 0 ${litY} Q 215 ${litY + 46}, 430 ${litY}`, fill: "none", stroke: "#F5C45E", "stroke-width": "3", "stroke-dasharray": "4 10", opacity: "0.7" }));
      g.appendChild(svgEl("path", { d: `M 0 ${litY + 120} Q 215 ${litY + 168}, 430 ${litY + 120}`, fill: "none", stroke: "#F5C45E", "stroke-width": "3", "stroke-dasharray": "4 10", opacity: "0.65" }));
      addRollingHill(startY + h * 0.66, "#F8C8D6", 0.55, true);
      addBokehLights(startY + h * 0.52, endY - 30, 22, "#FFF0B3");
    } else if (biome === "fuji") {
      // Majestic Panoramic Snow-Capped Mt. Fuji + Shimmering Lake Kawaguchi!
      addCloud(90, startY + 115, 1.05, 0.84);
      addCloud(345, startY + 150, 0.9, 0.78);
      const fujiBase = startY + 350;
      // Big majestic pastel Mt. Fuji mountain silhouette
      g.appendChild(svgEl("path", {
        d: `M -10 ${fujiBase} Q 130 ${fujiBase - 70}, 192 ${fujiBase - 165} L 238 ${fujiBase - 165} Q 300 ${fujiBase - 70}, 440 ${fujiBase} Z`,
        fill: "#8EBCE3",
        opacity: "0.42"
      }));
      // Snow cap on Mt. Fuji summit
      g.appendChild(svgEl("path", {
        d: `M 192 ${fujiBase - 165} L 238 ${fujiBase - 165} Q 258 ${fujiBase - 128}, 272 ${fujiBase - 110} L 248 ${fujiBase - 122} L 228 ${fujiBase - 104} L 210 ${fujiBase - 120} L 188 ${fujiBase - 104} L 160 ${fujiBase - 114} Q 174 ${fujiBase - 130}, 192 ${fujiBase - 165} Z`,
        fill: "#FFFFFF",
        opacity: "0.88"
      }));
      // Shimmering Lake Kawaguchi water band
      const lakeY = startY + h * 0.56;
      g.appendChild(svgEl("path", {
        d: `M 0 ${lakeY} Q 140 ${lakeY - 18}, 280 ${lakeY + 8} T 430 ${lakeY - 6} L 430 ${lakeY + 125} Q 260 ${lakeY + 148}, 0 ${lakeY + 118} Z`,
        fill: "#9FD1F5",
        opacity: "0.45"
      }));
      // Crisp white snowdrifts
      addRollingHill(startY + h * 0.75, "#FFFFFF", 0.78, false);
      addBokehLights(startY + 90, endY - 40, 18, "#FFFFFF");
    } else if (biome === "tower") {
      // Tokyo Bay Twilight Lavender-Amber Sunset + Twinkling City Lights
      addCloud(330, startY + 135, 1.0, 0.55);
      addCloud(95, startY + 240, 0.85, 0.5);
      // Twinkling evening stars in upper lavender sky
      const stars = [[52, 120], [128, 165], [312, 110], [380, 185], [75, 290], [358, 260]];
      stars.forEach(([sx, sy]) => {
        g.appendChild(svgEl("circle", { cx: sx, cy: startY + sy, r: 2.3, fill: "#FFFBE0", opacity: "0.85" }));
      });
      addCitySilhouette(startY + h * 0.58, "#7D689E", 0.25);
      addRollingHill(startY + h * 0.64, "#F5CBA6", 0.52, true);
      addBokehLights(startY + h * 0.45, endY - 30, 20, "#FFE0A3");
    } else {
      // Day 8: Tsukiji Morning Bay Waves -> Ueno Park & Sky Farewell
      // Gentle bay waves at top
      const waveY = startY + 225;
      g.appendChild(svgEl("path", {
        d: `M 0 ${waveY} Q 108 ${waveY - 22}, 215 ${waveY} T 430 ${waveY} L 430 ${waveY + 95} Q 320 ${waveY + 115}, 215 ${waveY + 95} T 0 ${waveY + 95} Z`,
        fill: "#A3D6F5",
        opacity: "0.42"
      }));
      addRollingHill(startY + h * 0.52, "#E3DBA4", 0.45, false);
      addCloud(92, startY + h * 0.72, 1.05, 0.8);
      addCloud(335, startY + h * 0.82, 0.92, 0.76);
      addBokehLights(startY + 120, endY - 50, 14, "#FFFFFF");
    }

    parent.appendChild(g);
  }

  function drawRoTree(parent, x, y, s, biome) {
    const g = svgEl("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${s.toFixed(2)})` });
    g.appendChild(svgEl("ellipse", { cx: 0, cy: 19, rx: 14, ry: 5, fill: "rgba(38,60,44,0.16)" }));
    g.appendChild(svgEl("rect", { x: -3.5, y: 8, width: 7, height: 11, rx: 1.5, fill: "#7C5234", stroke: "#4F311D", "stroke-width": "1.2" }));

    if (biome === "asakusa" || biome === "ginza") {
      // Sakura / winter plum blossom tree!
      g.appendChild(svgEl("circle", { cx: 0, cy: -4, r: 15, fill: "#F9B8C8", stroke: "#B8667B", "stroke-width": "1.5" }));
      g.appendChild(svgEl("circle", { cx: -9, cy: 2, r: 9, fill: "#FCCAD6" }));
      g.appendChild(svgEl("circle", { cx: 9, cy: 1, r: 9, fill: "#F7A7BC" }));
    } else {
      const leaf1 = biome === "fuji" ? "#689B8B" : "#64A362";
      const leaf2 = biome === "fuji" ? "#508275" : "#4E8A4E";
      g.appendChild(svgEl("path", { d: "M 0 -22 L 15 -1 L -15 -1 Z", fill: leaf1, stroke: "#35613B", "stroke-width": "1.5", "stroke-linejoin": "round" }));
      g.appendChild(svgEl("path", { d: "M 0 -10 L 18 11 L -18 11 Z", fill: leaf2, stroke: "#35613B", "stroke-width": "1.5", "stroke-linejoin": "round" }));
      if (biome === "fuji" || biome === "tower") {
        g.appendChild(svgEl("path", { d: "M 0 -22 L 8 -10 Q 2 -7 0 -10 Q -3 -7 -8 -10 Z", fill: "#FFFFFF" }));
      }
    }
    parent.appendChild(g);
  }

  function drawRoFence(parent, x, y) {
    const g = svgEl("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` });
    g.appendChild(svgEl("rect", { x: -16, y: -3, width: 32, height: 4, rx: 1, fill: "#C99A6B", stroke: "#6E492A", "stroke-width": "1.2" }));
    g.appendChild(svgEl("rect", { x: -12, y: -9, width: 5, height: 15, rx: 1, fill: "#B88454", stroke: "#6E492A", "stroke-width": "1.2" }));
    g.appendChild(svgEl("rect", { x: 7, y: -9, width: 5, height: 15, rx: 1, fill: "#B88454", stroke: "#6E492A", "stroke-width": "1.2" }));
    parent.appendChild(g);
  }

  function drawRoBush(parent, x, y, snowy) {
    const g = svgEl("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` });
    g.appendChild(svgEl("ellipse", { cx: 0, cy: 5, rx: 14, ry: 7.5, fill: "#75B367", stroke: "#3E6E3B", "stroke-width": "1.4" }));
    g.appendChild(svgEl("circle", { cx: -6, cy: 1, r: 6.5, fill: "#8AC878" }));
    g.appendChild(svgEl("circle", { cx: 6, cy: 2, r: 6, fill: "#8AC878" }));
    if (snowy) {
      g.appendChild(svgEl("ellipse", { cx: 0, cy: -2, rx: 8, ry: 3.5, fill: "#FFFFFF" }));
    }
    parent.appendChild(g);
  }

  function drawMiniPoring(parent, x, y) {
    const g = svgEl("g", { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` });
    g.appendChild(svgEl("ellipse", { cx: 0, cy: 7, rx: 10, ry: 3.5, fill: "rgba(50,40,60,0.16)" }));
    g.appendChild(svgEl("path", { d: "M 0 -10 C 6 -5, 11 0, 10 5 C 9 9, -9 9, -10 5 C -11 0, -6 -5, 0 -10 Z", fill: "#FFA4BC", stroke: "#B54E6E", "stroke-width": "1.4" }));
    g.appendChild(svgEl("ellipse", { cx: -3.5, cy: -3, rx: 2.2, ry: 1.3, fill: "#FFFFFF", opacity: "0.75" }));
    g.appendChild(svgEl("circle", { cx: -3.2, cy: 2.5, r: 1.2, fill: "#4A2130" }));
    g.appendChild(svgEl("circle", { cx: 3.2, cy: 2.5, r: 1.2, fill: "#4A2130" }));
    g.appendChild(svgEl("path", { d: "M -1.8 4.4 Q 0 6.2 1.8 4.4", fill: "none", stroke: "#4A2130", "stroke-width": "1.1", "stroke-linecap": "round" }));
    parent.appendChild(g);
  }

  function mapNodesToRoadLengths() {
    const step = 4;
    let searchStart = 0;
    nodeLayout.forEach((n) => {
      let bestLen = searchStart;
      let bestDist = Infinity;
      const searchEnd = Math.min(totalRoadLen, searchStart + 440);
      for (let len = searchStart; len <= searchEnd; len += step) {
        const pt = roadPathEl.getPointAtLength(len);
        const d = Math.hypot(pt.x - n.x, pt.y - n.y);
        if (d < bestDist) {
          bestDist = d;
          bestLen = len;
        }
      }
      n.roadLen = bestLen;
      searchStart = Math.max(0, bestLen - 10);
    });
  }

  function refreshNodeStates() {
    const btns = nodesLayer.querySelectorAll(".spot-node");
    btns.forEach((btn) => {
      const idx = Number(btn.dataset.index);
      const spot = spots[idx];
      const isVisited = visitedSet.has(spot.id);
      const isMeal = Array.isArray(spot.mealChoices) && spot.mealChoices.length > 0;
      btn.classList.toggle("is-current", idx === currentSpotIndex);
      btn.classList.toggle("is-booked", !!spot.booked && !isVisited);
      btn.classList.toggle("is-optional", !!spot.optional && !isVisited && !isMeal);
      btn.classList.toggle("is-meal", isMeal && !isVisited);
      btn.classList.toggle("is-visited", isVisited);

      const disc = btn.querySelector(".node-disc");
      const oldTag = disc.querySelector(".node-tag");
      if (oldTag) oldTag.remove();
      if (isVisited) {
        disc.insertAdjacentHTML("beforeend", `<span class="node-tag visited">✓</span>`);
      } else if (spot.booked) {
        disc.insertAdjacentHTML("beforeend", `<span class="node-tag booked">預約</span>`);
      } else if (isMeal) {
        disc.insertAdjacentHTML("beforeend", `<span class="node-tag meal">${spot.mealChoices.length}選1</span>`);
      } else if (spot.optional) {
        disc.insertAdjacentHTML("beforeend", `<span class="node-tag optional">選配</span>`);
      }
    });
  }

  // ==================== 3. WALKING ANIMATION ====================
  function placeWalkerAtLength(len, prevX = null) {
    const pt = roadPathEl.getPointAtLength(Math.max(0, Math.min(totalRoadLen, len)));
    walker.style.left = `${(pt.x / MAP_W) * 100}%`;
    walker.style.top = `${(pt.y / totalMapHeight) * 100}%`;

    if (prevX !== null && Math.abs(pt.x - prevX) > 0.35) {
      walker.classList.toggle("facing-left", pt.x < prevX);
    }

    const dashOffset = Math.max(0, totalRoadLen - len);
    progressPathEl.setAttribute("stroke-dashoffset", String(dashOffset));
    return pt;
  }

  function spawnTrailMark(len, movingForward, isLeftFoot, mode) {
    // Compute exact road tangent for realistic rotation & trailing offset
    const delta = movingForward ? 2.5 : -2.5;
    const pA = roadPathEl.getPointAtLength(Math.max(0, Math.min(totalRoadLen, len)));
    const pB = roadPathEl.getPointAtLength(Math.max(0, Math.min(totalRoadLen, len + delta)));
    const dx = pB.x - pA.x;
    const dy = pB.y - pA.y;
    const mag = Math.hypot(dx, dy) || 1;
    const ux = dx / mag;
    const uy = dy / mag;
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

    if (mode === "plane") {
      // Fluffy white contrail cloud puff behind airplane
      const cx = pA.x - ux * 16;
      const cy = pA.y - uy * 16 - 10;
      const cl = document.createElement("div");
      cl.className = "trail-cloud";
      cl.style.left = `${(cx / MAP_W) * 100}%`;
      cl.style.top = `${(cy / totalMapHeight) * 100}%`;
      sparkleLayer.appendChild(cl);
      setTimeout(() => cl.remove(), 3500);
      return;
    }

    if (mode === "train") {
      // Railway wooden tie / rail mark + soft white steam puff
      const rx = pA.x - ux * 14;
      const ry = pA.y - uy * 14;
      const tr = document.createElement("div");
      tr.className = "trail-rail";
      tr.style.left = `${(rx / MAP_W) * 100}%`;
      tr.style.top = `${(ry / totalMapHeight) * 100}%`;
      tr.style.setProperty("--fp-rot", `rotate(${angleDeg.toFixed(1)}deg)`);
      tr.innerHTML = `
        <svg viewBox="0 0 28 16" width="24" height="14" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="5.5" width="24" height="4.5" rx="2" fill="#8D6E53" opacity="0.72"/>
          <rect x="6.5" y="1" width="3" height="14" rx="1" fill="#6F869E" opacity="0.75"/>
          <rect x="18.5" y="1" width="3" height="14" rx="1" fill="#6F869E" opacity="0.75"/>
        </svg>`;
      sparkleLayer.appendChild(tr);
      setTimeout(() => tr.remove(), 3900);

      if (isLeftFoot) {
        const st = document.createElement("div");
        st.className = "trail-cloud";
        st.style.left = `${((rx - ux * 6) / MAP_W) * 100}%`;
        st.style.top = `${((ry - 18) / totalMapHeight) * 100}%`;
        sparkleLayer.appendChild(st);
        setTimeout(() => st.remove(), 3400);
      }
      return;
    }

    if (mode === "bus" || mode === "taxi") {
      // Dual tire tracks on the road!
      const tx = pA.x - ux * 14;
      const ty = pA.y - uy * 14;
      const ti = document.createElement("div");
      ti.className = "trail-tire";
      ti.style.left = `${(tx / MAP_W) * 100}%`;
      ti.style.top = `${(ty / totalMapHeight) * 100}%`;
      ti.style.setProperty("--fp-rot", `rotate(${angleDeg.toFixed(1)}deg)`);
      ti.innerHTML = `
        <svg viewBox="0 0 24 16" width="20" height="14" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="2" width="4.5" height="12" rx="2" fill="#8C6E54" opacity="0.62"/>
          <rect x="16.5" y="2" width="4.5" height="12" rx="2" fill="#8C6E54" opacity="0.62"/>
        </svg>`;
      sparkleLayer.appendChild(ti);
      setTimeout(() => ti.remove(), 3900);
      return;
    }

    // Default: "walk" -> Alternating left/right bunny pawprint tracks!
    const side = isLeftFoot ? -6.2 : 6.2;
    const fx = pA.x - ux * 8 + (-uy) * side;
    const fy = pA.y - uy * 8 + ux * side;

    const fp = document.createElement("div");
    fp.className = "bunny-footprint";
    fp.style.left = `${(fx / MAP_W) * 100}%`;
    fp.style.top = `${(fy / totalMapHeight) * 100}%`;
    fp.style.setProperty("--fp-rot", `rotate(${angleDeg.toFixed(1)}deg)`);
    fp.innerHTML = `
      <svg viewBox="0 0 24 28" width="15" height="17" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="12" cy="18.5" rx="6.2" ry="7" fill="#9E7652"/>
        <circle cx="6.2" cy="9.5" r="2.7" fill="#9E7652"/>
        <circle cx="12" cy="6.8" r="2.8" fill="#9E7652"/>
        <circle cx="17.8" cy="9.5" r="2.7" fill="#9E7652"/>
      </svg>`;
    sparkleLayer.appendChild(fp);
    setTimeout(() => fp.remove(), 4500);
  }

  function showWalkerBubble(text, ms = 1700) {
    walkerBubble.textContent = text;
    walkerBubble.classList.add("show");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => walkerBubble.classList.remove("show"), ms);
  }

  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function getDocYForSvgY(svgY) {
    const stageRect = mapStage.getBoundingClientRect();
    const scale = stageRect.height / totalMapHeight;
    return window.scrollY + stageRect.top + svgY * scale;
  }

  function scrollToMapY(svgY, instant = false) {
    const targetDocY = getDocYForSvgY(svgY) - window.innerHeight * 0.46;
    const clamped = Math.max(0, Math.min(getMaxScrollY(), targetDocY));
    if (instant) {
      window.scrollTo(0, Math.round(clamped));
    } else {
      window.scrollTo({ top: Math.round(clamped), behavior: "smooth" });
    }
  }

  function getSpotPhotos(spot) {
    if (!spot) return [];
    const list = [];
    if (Array.isArray(spot.photos) && spot.photos.length) {
      list.push(...spot.photos);
    } else if (spot.photo) {
      list.push(spot.photo);
    }
    if (Array.isArray(spot.mealChoices)) {
      spot.mealChoices.forEach((c) => {
        if (c.photo) list.push(c.photo);
      });
    }
    return list;
  }

  function preloadUrl(url) {
    if (!url || preloadedUrls.has(url)) return;
    preloadedUrls.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }

  function preloadAroundIndex(idx) {
    const offsets = [0, 1, -1, 2];
    offsets.forEach((off) => {
      const s = spots[idx + off];
      if (s) getSpotPhotos(s).forEach(preloadUrl);
    });
  }

  function handleNodeTap(targetIndex, openAfter = true) {
    if (walkRafId) {
      cancelAnimationFrame(walkRafId);
      walkRafId = null;
    }

    const targetNode = nodeLayout[targetIndex];
    if (!targetNode) return;

    // Preload target spot + neighbor photos IMMEDIATELY while the bunny travels!
    preloadAroundIndex(targetIndex);

    if (targetIndex === currentSpotIndex && !isWalking) {
      if (openAfter) openSpotModal(targetIndex);
      return;
    }

    const startLen = currentRoadLen;
    const endLen = targetNode.roadLen;
    const dist = Math.abs(endLen - startLen);
    const movingForward = endLen >= startLen;
    const mode = targetNode.spot.moveMode || "walk";

    // Mode-specific speech bubbles, trail spacing & natural travel pace!
    const modeConfig = {
      walk:  { verb: "🐾 散步去",     msPerPx: 9.2, minMs: 1400, maxMs: 4800, trailStep: 23 },
      train: { verb: "🚆 搭電車去",   msPerPx: 7.4, minMs: 1350, maxMs: 4200, trailStep: 24 },
      bus:   { verb: "🚌 搭專車去",   msPerPx: 8.0, minMs: 1400, maxMs: 4400, trailStep: 25 },
      taxi:  { verb: "🚕 搭計程車去", msPerPx: 7.2, minMs: 1350, maxMs: 4000, trailStep: 24 },
      plane: { verb: "✈️ 搭飛機去",   msPerPx: 6.4, minMs: 1400, maxMs: 3800, trailStep: 26 }
    };
    const cfg = modeConfig[mode] || modeConfig.walk;
    const duration = Math.max(cfg.minMs, Math.min(cfg.maxMs, 420 + dist * cfg.msPerPx));
    const startTime = performance.now();
    let lastX = roadPathEl.getPointAtLength(startLen).x;
    let lastTrailLen = startLen;
    let stepToggle = true;

    isWalking = true;
    walker.dataset.mode = mode;
    walker.classList.remove("is-arrived");
    walker.classList.add("is-walking");
    showWalkerBubble(`${cfg.verb} ${targetNode.spot.shortName}～`, duration + 400);
    setActiveDayPill(targetNode.spot.day);

    // Gentle sine easing so movement feels smooth and lifelike
    const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeInOutSine(progress);
      currentRoadLen = startLen + (endLen - startLen) * eased;

      const pt = placeWalkerAtLength(currentRoadLen, lastX);
      lastX = pt.x;

      if (Math.abs(currentRoadLen - lastTrailLen) >= cfg.trailStep) {
        spawnTrailMark(currentRoadLen, movingForward, stepToggle, mode);
        stepToggle = !stepToggle;
        lastTrailLen = currentRoadLen;
      }

      // Smooth 60fps RPG camera tracking using universal 2-arg window.scrollTo(0, y)
      const walkerDocY = getDocYForSvgY(pt.y);
      const desiredScrollY = Math.max(0, Math.min(getMaxScrollY(), walkerDocY - window.innerHeight * 0.46));
      const deltaY = desiredScrollY - window.scrollY;
      if (Math.abs(deltaY) > 1) {
        window.scrollTo(0, Math.round(window.scrollY + deltaY * 0.28));
      }

      if (progress < 1) {
        walkRafId = requestAnimationFrame(tick);
      } else {
        walkRafId = null;
        isWalking = false;
        currentSpotIndex = targetIndex;
        // Center camera directly on the arrived destination so bunny is guaranteed in view!
        scrollToMapY(targetNode.y, true);
        // Hop out of the vehicle back into our cute standing mochi bunny upon arrival!
        walker.dataset.mode = "walk";
        walker.classList.remove("is-walking");
        walker.classList.add("is-arrived");
        refreshNodeStates();
        showWalkerBubble(`/! ${targetNode.spot.icon} 抵達囉！`, 1500);

        if (openAfter) {
          setTimeout(() => {
            openSpotModal(targetIndex);
          }, 340);
        }
      }
    };

    walkRafId = requestAnimationFrame(tick);
  }

  // ==================== 4. RO NPC DIALOGUE INFO CARD MODAL ====================
  function renderModalPhoto(spot, photoIdx) {
    const url = activePhotos[photoIdx] || spot.photo;
    const token = ++photoLoadToken;

    // Fit & background styling (e.g. square Chiikawa posters use contain so nothing crops!)
    const useContain = spot.photoFit === "contain";
    modalPhoto.classList.toggle("fit-contain", useContain);
    modalPhotoBox.style.backgroundColor = useContain && spot.photoBg ? spot.photoBg : "";

    // Immediately hide stale image and show clean loading shimmer until new photo is ready
    modalPhoto.classList.add("is-fading");
    modalPhotoBox.classList.add("is-loading");

    const loader = new Image();
    loader.decoding = "async";
    loader.onload = () => {
      if (token !== photoLoadToken) return;
      modalPhoto.src = url;
      modalPhoto.alt = spot.name;
      modalPhotoBox.classList.remove("is-loading");
      modalPhoto.classList.remove("is-fading");
    };
    loader.onerror = () => {
      if (token !== photoLoadToken) return;
      modalPhoto.src = "assets/deco/ro-prontera.png";
      modalPhotoBox.classList.remove("is-loading");
      modalPhoto.classList.remove("is-fading");
    };
    loader.src = url;

    // Update carousel controls
    const multi = activePhotos.length > 1;
    photoPrevBtn.classList.toggle("hidden", !multi);
    photoNextBtn.classList.toggle("hidden", !multi);
    photoDots.classList.toggle("hidden", !multi);
    photoCounter.classList.toggle("hidden", !multi);

    if (multi) {
      photoCounter.textContent = `${photoIdx + 1} / ${activePhotos.length}`;
      photoDots.innerHTML = activePhotos
        .map(
          (_, i) =>
            `<button type="button" class="photo-dot ${i === photoIdx ? "active" : ""}" data-pidx="${i}" aria-label="第 ${i + 1} 張照片"></button>`
        )
        .join("");
      photoDots.querySelectorAll(".photo-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          activePhotoIdx = Number(dot.dataset.pidx);
          renderModalPhoto(spot, activePhotoIdx);
        });
      });
    }
  }

  function stepModalPhoto(delta) {
    if (activePhotos.length <= 1) return;
    const spot = spots[activeModalIndex];
    if (!spot) return;
    activePhotoIdx = (activePhotoIdx + delta + activePhotos.length) % activePhotos.length;
    renderModalPhoto(spot, activePhotoIdx);
  }

  function renderMealChoiceMenu(spot, dayObj) {
    activeMealChoiceIdx = null;
    mealChoiceView.classList.remove("hidden");
    spotDetailView.classList.add("hidden");

    if (modalWindowTitle) {
      modalWindowTitle.textContent = `[ 美食 NPC 對話 ] ${dayObj.shortZone} — ${spot.shortName}`;
    }

    mealDayChip.textContent = `Day ${dayObj.day} · ${dayObj.date} (${dayObj.weekday})`;
    mealDayChip.style.background = dayObj.accent;
    mealTimeChip.textContent = `🕒 ${spot.time}`;
    mealNpcPrompt.textContent =
      spot.npcPrompt || `這附近精選了 ${spot.mealChoices.length} 間人氣餐廳，冒險者想先看看哪一間？`;

    if (spot.transit) {
      mealTransitText.textContent = spot.transit;
      mealTransitBox.classList.remove("hidden");
    } else {
      mealTransitBox.classList.add("hidden");
    }

    npcChoiceList.innerHTML = spot.mealChoices
      .map(
        (c, cIdx) => `
        <button type="button" class="ro-choice-btn" data-cidx="${cIdx}">
          <span class="ro-choice-arrow">▶</span>
          <span class="ro-choice-icon">${c.icon || "🍽️"}</span>
          <span class="ro-choice-main">
            <div class="ro-choice-name">${c.name}</div>
            <div class="ro-choice-tags">
              ${c.cuisine ? `<span class="ro-cuisine-pill">${c.cuisine}</span>` : ""}
              ${c.score ? `<span class="ro-tb-pill">★ Tabelog ${c.score}</span>` : ""}
            </div>
          </span>
          <span class="ro-choice-chevron">›</span>
        </button>`
      )
      .join("");

    npcChoiceList.querySelectorAll(".ro-choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openMealChoiceDetail(spot, dayObj, Number(btn.dataset.cidx));
      });
    });

    updateModalVisitedBtn(spot.id);
    spotModal.querySelector(".ro-modal-scroll").scrollTop = 0;
  }

  function openMealChoiceDetail(spot, dayObj, choiceIdx) {
    const choice = spot.mealChoices[choiceIdx];
    if (!choice) return;
    activeMealChoiceIdx = choiceIdx;

    mealChoiceView.classList.add("hidden");
    spotDetailView.classList.remove("hidden");
    mealBackBar.classList.remove("hidden");
    mealChoiceIdxLabel.textContent = `${choiceIdx + 1} / ${spot.mealChoices.length}`;

    if (modalWindowTitle) {
      modalWindowTitle.textContent = `[ 餐廳資料卡 ] ${choice.name}`;
    }

    activePhotos = [choice.photo || spot.photo];
    activePhotoIdx = 0;
    renderModalPhoto({ photo: choice.photo || spot.photo, name: choice.name }, 0);

    const badges = [];
    if (choice.cuisine) badges.push(`<span class="photo-pill" style="background:#D97324;">${choice.icon || "🍽️"} ${choice.cuisine}</span>`);
    modalPhotoBadges.innerHTML = badges.join("");

    updateModalVisitedBtn(spot.id);

    modalDayChip.textContent = `Day ${dayObj.day} · ${dayObj.date} (${dayObj.weekday})`;
    modalDayChip.style.background = dayObj.accent;
    modalTimeChip.textContent = `🕒 ${spot.time}`;

    if (choice.score) {
      modalScoreChip.textContent = `★ Tabelog ${choice.score}`;
      modalScoreChip.classList.remove("hidden");
    } else {
      modalScoreChip.classList.add("hidden");
    }

    modalTitle.textContent = `${choice.icon || "🍽️"} ${choice.name}`;

    if (spot.transit) {
      modalTransitText.textContent = spot.transit;
      modalTransitBox.classList.remove("hidden");
    } else {
      modalTransitBox.classList.add("hidden");
    }

    modalSummary.textContent = choice.summary || "";

    if (choice.tips) {
      modalTipsText.textContent = choice.tips;
      modalTipsBox.classList.remove("hidden");
    } else {
      modalTipsBox.classList.add("hidden");
    }

    modalCandidates.classList.add("hidden");
    modalCandidates.innerHTML = "";
    modalExtraLinks.classList.add("hidden");
    modalExtraLinks.innerHTML = "";

    modalMapBtn.href = choice.mapUrl || spot.mapUrl || "#";
    if (choice.tabelogUrl) {
      modalTabelogBtn.href = choice.tabelogUrl;
      modalTabelogBtn.textContent = choice.score ? `🍽️ Tabelog ★${choice.score}` : "🍽️ Tabelog";
      modalTabelogBtn.classList.remove("hidden");
    } else {
      modalTabelogBtn.classList.add("hidden");
    }

    spotModal.querySelector(".ro-modal-scroll").scrollTop = 0;
  }

  function openSpotModal(index) {
    const spot = spots[index];
    if (!spot) return;
    activeModalIndex = index;
    const dayObj = dayById[spot.day];

    // Preload current + adjacent spots (and ALL meal choices' photos!) so switching is instant
    preloadAroundIndex(index);

    // Prev / Next map navigation buttons always available
    prevSpotBtn.disabled = index <= 0;
    nextSpotBtn.disabled = index >= spots.length - 1;
    spotIndexLabel.textContent = `${index + 1} / ${spots.length}`;

    // Dedicated Deep-Blue Magical Guide Overlay for Harry Potter Studio Tour Tokyo!
    if (spot.id === "hp-studio-tour" && hpGuideModal) {
      closeSpotModal();
      openHpGuideModal(index);
      return;
    }

    // If this spot is a multi-restaurant choice node -> open RO NPC Choice Dialogue first!
    if (Array.isArray(spot.mealChoices) && spot.mealChoices.length) {
      renderMealChoiceMenu(spot, dayObj);
      spotModal.classList.add("open");
      spotModal.setAttribute("aria-hidden", "false");
      return;
    }

    // Standard attraction card view
    activeMealChoiceIdx = null;
    mealChoiceView.classList.add("hidden");
    spotDetailView.classList.remove("hidden");
    mealBackBar.classList.add("hidden");

    if (modalWindowTitle) {
      modalWindowTitle.textContent = `[ NPC 導覽 ] ${dayObj.shortZone} — ${spot.shortName}`;
    }

    activePhotos = getSpotPhotos(spot);
    activePhotoIdx = 0;
    renderModalPhoto(spot, 0);

    const badges = [];
    if (spot.booked) badges.push(`<span class="photo-pill booked">★ 已預約</span>`);
    if (spot.optional) badges.push(`<span class="photo-pill optional">選配任務</span>`);
    modalPhotoBadges.innerHTML = badges.join("");

    updateModalVisitedBtn(spot.id);

    modalDayChip.textContent = `Day ${dayObj.day} · ${dayObj.date} (${dayObj.weekday})`;
    modalDayChip.style.background = dayObj.accent;
    modalTimeChip.textContent = `🕒 ${spot.time}`;

    if (spot.tabelogScore) {
      modalScoreChip.textContent = `★ Tabelog ${spot.tabelogScore}`;
      modalScoreChip.classList.remove("hidden");
    } else {
      modalScoreChip.classList.add("hidden");
    }

    modalTitle.textContent = `${spot.icon} ${spot.name}`;

    if (spot.transit) {
      modalTransitText.textContent = spot.transit;
      modalTransitBox.classList.remove("hidden");
    } else {
      modalTransitBox.classList.add("hidden");
    }

    modalSummary.textContent = spot.summary || "";

    if (spot.tips) {
      modalTipsText.textContent = spot.tips;
      modalTipsBox.classList.remove("hidden");
    } else {
      modalTipsBox.classList.add("hidden");
    }

    if (spot.candidates && spot.candidates.length) {
      modalCandidates.innerHTML = spot.candidates
        .map(
          (c) => `
          <div class="candidate-item${c.highlight ? " is-highlight" : ""}">
            <div class="candidate-head">
              <span class="candidate-name">${c.name}</span>
              ${c.badge ? `<span class="candidate-score${c.highlight ? " is-highlight" : ""}">${c.badge}</span>` : c.score ? `<span class="candidate-score">★ ${c.score}</span>` : ""}
            </div>
            <p class="candidate-desc">${c.desc}</p>
            <div class="candidate-links">
              ${c.mapUrl ? `<a href="${c.mapUrl}" target="_blank" rel="noopener noreferrer" class="mini-link-btn">📍 Google Maps</a>` : ""}
              ${c.tabelogUrl ? `<a href="${c.tabelogUrl}" target="_blank" rel="noopener noreferrer" class="mini-link-btn tb">🍽️ Tabelog</a>` : ""}
            </div>
          </div>`
        )
        .join("");
      modalCandidates.classList.remove("hidden");
    } else {
      modalCandidates.classList.add("hidden");
      modalCandidates.innerHTML = "";
    }

    if (spot.extraLinks && spot.extraLinks.length) {
      modalExtraLinks.innerHTML = spot.extraLinks
        .map(
          (lnk) =>
            `<a href="${lnk.url}" target="_blank" rel="noopener noreferrer" class="extra-link-chip">${lnk.label}</a>`
        )
        .join("");
      modalExtraLinks.classList.remove("hidden");
    } else {
      modalExtraLinks.classList.add("hidden");
      modalExtraLinks.innerHTML = "";
    }

    modalMapBtn.href = spot.mapUrl;
    if (spot.tabelogUrl) {
      modalTabelogBtn.href = spot.tabelogUrl;
      modalTabelogBtn.textContent = spot.tabelogScore ? `🍽️ Tabelog ★${spot.tabelogScore}` : "🍽️ Tabelog";
      modalTabelogBtn.classList.remove("hidden");
    } else {
      modalTabelogBtn.classList.add("hidden");
    }

    spotModal.classList.add("open");
    spotModal.setAttribute("aria-hidden", "false");
    spotModal.querySelector(".ro-modal-scroll").scrollTop = 0;
  }

  function closeSpotModal() {
    spotModal.classList.remove("open");
    spotModal.setAttribute("aria-hidden", "true");
  }

  function openHpGuideModal(index) {
    if (!hpGuideModal) return;
    const spot = spots[index];
    activeModalIndex = index;
    if (hpPrevSpotBtn) hpPrevSpotBtn.disabled = index <= 0;
    if (hpNextSpotBtn) hpNextSpotBtn.disabled = index >= spots.length - 1;
    if (hpSpotIndexLabel) hpSpotIndexLabel.textContent = `${index + 1} / ${spots.length}`;
    if (spot) updateModalVisitedBtn(spot.id);
    hpGuideModal.classList.add("open");
    hpGuideModal.setAttribute("aria-hidden", "false");
    if (hpScrollBody) hpScrollBody.scrollTop = 0;
  }

  function closeHpGuideModal() {
    if (!hpGuideModal) return;
    hpGuideModal.classList.remove("open");
    hpGuideModal.setAttribute("aria-hidden", "true");
  }

  function updateModalVisitedBtn(spotId) {
    const isVisited = visitedSet.has(spotId);
    visitedToggleBtn.classList.toggle("is-visited", isVisited);
    visitedToggleBtn.innerHTML = isVisited
      ? `<span class="stamp-icon">✓</span><span class="stamp-text">已攻略</span>`
      : `<span class="stamp-icon">★</span><span class="stamp-text">打卡</span>`;
    if (mealVisitedBtn) {
      mealVisitedBtn.classList.toggle("is-visited", isVisited);
      mealVisitedBtn.textContent = isVisited ? "✓ 已攻略" : "★ 打卡";
    }
    if (hpVisitedBtn) {
      hpVisitedBtn.classList.toggle("is-visited", isVisited);
      hpVisitedBtn.textContent = isVisited ? "✓ 已攻略" : "★ 打卡";
    }
  }

  // ==================== 5. DAY BAR & QUEST DRAWER ====================
  function renderDayBar() {
    dayBar.innerHTML = days
      .map(
        (d, i) => `
        <button type="button" class="day-pill ${i === 0 ? "active" : ""}" data-day="${d.day}">
          <span>${d.emoji}</span>
          <span>D${d.day} ${d.shortZone}</span>
        </button>`
      )
      .join("");

    dayBar.querySelectorAll(".day-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const dayNum = Number(pill.dataset.day);
        setActiveDayPill(dayNum);
        const zone = dayZones.find((z) => z.dayObj.day === dayNum);
        if (zone) {
          scrollToMapY(zone.signY + 130, false);
        }
      });
    });
  }

  function setActiveDayPill(dayNum) {
    dayBar.querySelectorAll(".day-pill").forEach((p) => {
      const active = Number(p.dataset.day) === dayNum;
      p.classList.toggle("active", active);
      if (active) {
        // Horizontal-only scroll on dayBar so it never hijacks vertical page camera tracking!
        const targetLeft = p.offsetLeft - dayBar.clientWidth / 2 + p.clientWidth / 2;
        dayBar.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
      }
    });
  }

  function renderDrawerList() {
    drawerList.innerHTML = days
      .map((d) => {
        const daySpots = spots
          .map((s, idx) => ({ s, idx }))
          .filter((item) => item.s.day === d.day);
        return `
          <div class="drawer-day-group">
            <div class="drawer-day-heading">Day ${d.day} · ${d.date} (${d.weekday}) ${d.emoji} ${d.shortZone} — ${d.theme}</div>
            ${daySpots
              .map(({ s, idx }) => {
                const visited = visitedSet.has(s.id);
                return `
                  <button type="button" class="drawer-item ${visited ? "is-visited" : ""}" data-idx="${idx}">
                    <span class="drawer-item-icon">${s.icon}</span>
                    <span class="drawer-item-main">
                      <span class="drawer-item-time">${s.time}${s.booked ? " · 已預約" : ""}${s.optional && s.time !== "選配" ? " · 選配" : ""}</span>
                      <div class="drawer-item-name">${s.name}</div>
                    </span>
                    <span class="drawer-item-check">${visited ? "✓" : "›"}</span>
                  </button>`;
              })
              .join("")}
          </div>`;
      })
      .join("");

    drawerList.querySelectorAll(".drawer-item").forEach((item) => {
      item.addEventListener("click", () => {
        const idx = Number(item.dataset.idx);
        closeDrawer();
        handleNodeTap(idx, true);
      });
    });
  }

  function openDrawer() {
    renderDrawerList();
    listDrawer.classList.add("open");
    listDrawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    listDrawer.classList.remove("open");
    listDrawer.setAttribute("aria-hidden", "true");
  }

  function openWelcome() {
    welcomeModal.classList.add("open");
    welcomeModal.setAttribute("aria-hidden", "false");
  }

  function closeWelcome() {
    welcomeModal.classList.remove("open");
    welcomeModal.setAttribute("aria-hidden", "true");
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch (_) {}
  }

  // ==================== 6. GENTLE WINTER SNOW / MAGIC PARTICLES ====================
  function initSnowfall() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const canvas = document.getElementById("snowCanvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const flakes = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.5 + Math.random() * 2.2,
      vy: 0.4 + Math.random() * 0.7,
      vx: -0.22 + Math.random() * 0.44,
      alpha: 0.42 + Math.random() * 0.45
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.015) * 0.25;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x > w + 6) f.x = -6;
        if (f.x < -6) f.x = w + 6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // ==================== 7. EVENTS & BOOTSTRAP ====================
  function bindEvents() {
    closeModalBtn.addEventListener("click", closeSpotModal);
    spotModal.addEventListener("click", (e) => {
      if (e.target === spotModal) closeSpotModal();
    });

    const toggleCurrentVisited = () => {
      const spot = spots[activeModalIndex];
      if (!spot) return;
      if (visitedSet.has(spot.id)) {
        visitedSet.delete(spot.id);
      } else {
        visitedSet.add(spot.id);
      }
      saveVisited();
      updateModalVisitedBtn(spot.id);
      refreshNodeStates();
    };
    visitedToggleBtn.addEventListener("click", toggleCurrentVisited);
    mealVisitedBtn.addEventListener("click", toggleCurrentVisited);
    if (hpVisitedBtn) hpVisitedBtn.addEventListener("click", toggleCurrentVisited);

    if (hpCloseBtn) hpCloseBtn.addEventListener("click", closeHpGuideModal);
    if (hpGuideModal) {
      hpGuideModal.addEventListener("click", (e) => {
        if (e.target === hpGuideModal) closeHpGuideModal();
      });
      hpGuideModal.querySelectorAll(".hp-nav-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const targetId = pill.getAttribute("data-hp-target");
          const targetEl = targetId ? document.getElementById(targetId) : null;
          if (targetEl && hpScrollBody) {
            const top = targetEl.offsetTop - 10;
            hpScrollBody.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          }
        });
      });
      hpGuideModal.querySelectorAll(".hp-slot-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const slot = tab.getAttribute("data-slot");
          hpGuideModal.querySelectorAll(".hp-slot-tab").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("active", active);
            t.setAttribute("aria-selected", active ? "true" : "false");
          });
          if (hpSlot1000 && hpSlot0900) {
            hpSlot1000.classList.toggle("hidden", slot !== "1000");
            hpSlot0900.classList.toggle("hidden", slot !== "0900");
          }
        });
      });
    }
    if (hpPrevSpotBtn) {
      hpPrevSpotBtn.addEventListener("click", () => {
        if (activeModalIndex > 0) {
          const nextIdx = activeModalIndex - 1;
          preloadAroundIndex(nextIdx);
          closeHpGuideModal();
          handleNodeTap(nextIdx, true);
        }
      });
    }
    if (hpNextSpotBtn) {
      hpNextSpotBtn.addEventListener("click", () => {
        if (activeModalIndex < spots.length - 1) {
          const nextIdx = activeModalIndex + 1;
          preloadAroundIndex(nextIdx);
          closeHpGuideModal();
          handleNodeTap(nextIdx, true);
        }
      });
    }

    mealBackBtn.addEventListener("click", () => {
      const spot = spots[activeModalIndex];
      if (spot && spot.mealChoices) {
        renderMealChoiceMenu(spot, dayById[spot.day]);
      }
    });

    mealPrevChoiceBtn.addEventListener("click", () => {
      const spot = spots[activeModalIndex];
      if (!spot || !spot.mealChoices || activeMealChoiceIdx === null) return;
      const next = (activeMealChoiceIdx - 1 + spot.mealChoices.length) % spot.mealChoices.length;
      openMealChoiceDetail(spot, dayById[spot.day], next);
    });

    mealNextChoiceBtn.addEventListener("click", () => {
      const spot = spots[activeModalIndex];
      if (!spot || !spot.mealChoices || activeMealChoiceIdx === null) return;
      const next = (activeMealChoiceIdx + 1) % spot.mealChoices.length;
      openMealChoiceDetail(spot, dayById[spot.day], next);
    });

    prevSpotBtn.addEventListener("click", () => {
      if (activeModalIndex > 0) {
        const nextIdx = activeModalIndex - 1;
        preloadAroundIndex(nextIdx);
        closeSpotModal();
        handleNodeTap(nextIdx, true);
      }
    });

    nextSpotBtn.addEventListener("click", () => {
      if (activeModalIndex < spots.length - 1) {
        const nextIdx = activeModalIndex + 1;
        preloadAroundIndex(nextIdx);
        closeSpotModal();
        handleNodeTap(nextIdx, true);
      }
    });

    // Multi-photo carousel arrows & mobile touch swipe
    photoPrevBtn.addEventListener("click", () => stepModalPhoto(-1));
    photoNextBtn.addEventListener("click", () => stepModalPhoto(1));
    let touchStartX = 0;
    modalPhotoBox.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    modalPhotoBox.addEventListener(
      "touchend",
      (e) => {
        if (activePhotos.length <= 1 || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 36) stepModalPhoto(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    coupleBtn.addEventListener("click", openWelcome);
    startJourneyBtn.addEventListener("click", closeWelcome);
    welcomeModal.addEventListener("click", (e) => {
      if (e.target === welcomeModal) closeWelcome();
    });

    listToggleBtn.addEventListener("click", openDrawer);
    closeDrawerBtn.addEventListener("click", closeDrawer);
    listDrawer.addEventListener("click", (e) => {
      if (e.target === listDrawer) closeDrawer();
    });

    locateBtn.addEventListener("click", () => {
      const node = nodeLayout[currentSpotIndex];
      if (node) {
        scrollToMapY(node.y, false);
        showWalkerBubble("/lv 我們在這裡！", 1500);
      }
    });

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSpotModal();
        closeHpGuideModal();
        closeDrawer();
        closeWelcome();
      }
    });

    let scrollThrottle = null;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollThrottle || isWalking) return;
        scrollThrottle = setTimeout(() => {
          scrollThrottle = null;
          const stageRect = mapStage.getBoundingClientRect();
          if (stageRect.height <= 0) return;
          const midSvgY = ((window.innerHeight * 0.35 - stageRect.top) / stageRect.height) * totalMapHeight;
          for (const z of dayZones) {
            if (midSvgY >= z.startY && midSvgY <= z.endY) {
              setActiveDayPill(z.dayObj.day);
              break;
            }
          }
        }, 180);
      },
      { passive: true }
    );
  }

  function init() {
    computeLayout();
    renderMap();
    renderDayBar();
    updateProgressUI();
    bindEvents();
    initSnowfall();

    if (nodeLayout.length) {
      currentSpotIndex = 0;
      currentRoadLen = nodeLayout[0].roadLen;
      placeWalkerAtLength(currentRoadLen);
      // Warm-preload Day 1 photos gently in background
      preloadAroundIndex(0);
      preloadAroundIndex(2);
    }

    let seen = false;
    try {
      seen = localStorage.getItem(INTRO_KEY) === "1";
    } catch (_) {}
    if (!seen) {
      setTimeout(openWelcome, 260);
    }
  }

  init();
})();
