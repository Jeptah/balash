// Hand-drawn SVG icons (viewBox 0 0 48 48), one flat style for every item.
// Rule of thumb: within a row each item has its own dominant color AND silhouette,
// so they stay tellable apart at 14px.

const DARK = '#1d1d23';
const INK = '#2b2118';
const GLASS = '#bfe6ff';

const mirror = (s) => `<g transform="matrix(-1 0 0 1 48 0)">${s}</g>`;
const both = (s) => s + mirror(s);
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const wheel = (cx, cy, r) => circle(cx, cy, r, DARK, 'stroke="#8a93a3" stroke-width="1.2"') + circle(cx, cy, r * 0.42, '#c9ced8');
const ring = (cx, cy, R, r, fill) =>
  `<path fill-rule="evenodd" fill="${fill}" d="M${cx - R} ${cy}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0zM${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z"/>`;

// ---------- people ----------
const bust = (shirt) => `<path d="M7 48c0-9.5 7.5-15 17-15s17 5.5 17 15z" fill="${shirt}"/>`;
const head = (skin, cy = 21, r = 11) => circle(24, cy, r, skin);
const eyes = (y = 21, c = INK) => circle(20, y, 1.6, c) + circle(28, y, 1.6, c);
const smile = (y = 26, c = INK) => `<path d="M20.5 ${y}q3.5 2.8 7 0" stroke="${c}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;

const people = {
  baby:
    bust('#7cc6f0') +
    circle(11.5, 22, 2.6, '#f7cfa8') + circle(36.5, 22, 2.6, '#f7cfa8') +
    head('#f7cfa8', 21, 12.5) +
    `<path d="M24 9.5c-2.5-1-4.5 1.5-2.5 3.5" stroke="#8a5a32" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    eyes(19.5) +
    circle(24, 28, 4.3, '#f5b400') + circle(24, 28, 1.8, '#fff3c4'),
  boy:
    bust('#e5483b') +
    head('#e3a873') +
    `<path d="M13 21c-.5-3 0-5 1-6h20c1 1 1.5 3 1 6l-2-3H15z" fill="#6b3f22"/>` +
    `<path d="M12.5 17.5a11.5 10 0 0 1 23 0z" fill="#e5483b"/>` +
    `<path d="M33 16h8.5a2 2 0 0 1 0 4H33z" fill="#b8302a"/>` +
    eyes(22) + smile(26.5),
  girl:
    bust('#f07ab0') +
    circle(10.5, 23, 5.5, '#f4c430') + circle(37.5, 23, 5.5, '#f4c430') +
    head('#f7cfa8') +
    `<path d="M13 20.5a11 11 0 0 1 22 0c-4-3.5-7.5-5-11-5s-7 1.5-11 5z" fill="#f4c430"/>` +
    both(`<path d="M7 13l5 3.2-5 3.2zM16.5 13l-5 3.2 5 3.2z" fill="#e8508f"/>`) +
    eyes(22) + smile(26.5),
  man:
    bust('#3aa65a') +
    `<path d="M19 33l5 5.5 5-5.5z" fill="#fff"/>` +
    head('#8d5a3b') +
    `<path d="M13 19c0-7 5-10.5 11-10.5S35 12 35 19c-3-3-7-4-11-4s-8 1-11 4z" fill="#1f1a17"/>` +
    `<path d="M15.5 19.5h7.5M25 19.5h7.5" stroke="#1f1a17" stroke-width="1.4"/>` +
    circle(19.2, 21.5, 3.2, 'none', 'stroke="#f4c430" stroke-width="1.6"') +
    circle(28.8, 21.5, 3.2, 'none', 'stroke="#f4c430" stroke-width="1.6"') +
    eyes(21.5, '#1a1210') + smile(27, '#1a1210'),
  woman:
    `<path d="M10.5 22c0-9.5 6-14.5 13.5-14.5S37.5 12.5 37.5 22v15h-27z" fill="#c0562d"/>` +
    bust('#8e5bd6') +
    head('#f2c094', 21, 10.5) +
    `<path d="M13.5 19.5c1-6 5.5-9.5 10.5-9.5s9.5 3.5 10.5 9.5c-5-1-9-3-11-6-1.5 3-5 5-10 6z" fill="#c0562d"/>` +
    eyes(22) + `<path d="M21 26.3q3 2.2 6 0" stroke="#d6402f" stroke-width="2" fill="none" stroke-linecap="round"/>` +
    circle(13.3, 26, 1.6, '#f4c430') + circle(34.7, 26, 1.6, '#f4c430'),
  grandpa:
    bust('#a8743f') +
    `<path d="M19 33l5 7 5-7z" fill="#f4f1ea"/>` +
    head('#f0bf92') +
    both(`<path d="M13.2 17c-2.5 2-2.8 7-.5 9.5l2.3-1v-7z" fill="#b9bcc6"/>`) +
    circle(20, 20.5, 3.4, 'none', `stroke="${DARK}" stroke-width="1.6"`) +
    circle(28, 20.5, 3.4, 'none', `stroke="${DARK}" stroke-width="1.6"`) +
    `<path d="M23.4 20.5h1.2" stroke="${DARK}" stroke-width="1.6"/>` +
    eyes(20.5) +
    `<path d="M18 26.5c2-2 4-2.2 6-1 2-1.2 4-1 6 1-2 1.6-4 1.6-6 .4-2 1.2-4 1.2-6-.4z" fill="#b9bcc6"/>`,
  grandma:
    circle(24, 8.5, 5, '#b9b9c6') +
    bust('#2fb3a6') +
    head('#f7cfa8', 22, 10.5) +
    `<path d="M12.6 23c-1-8 4.5-12.5 11.4-12.5S36.4 15 35.4 23c-1.5-4-5.5-6.5-11.4-6.5S14.1 19 12.6 23z" fill="#b9b9c6"/>` +
    eyes(22.5) + smile(27) +
    [17, 20.5, 24, 27.5, 31].map((x, k) => circle(x, 37.2 + (k === 0 || k === 4 ? -0.8 : k === 2 ? 0.8 : 0.3), 1.5, '#fff')).join(''),
  bearded:
    bust('#f08a24') +
    `<path d="M10 37l6-4 3 6-5 3z" fill="#c96a10"/>` +
    head('#e8b080') +
    `<path d="M13 20c0 11 5 17 11 17s11-6 11-17c-2 3-5 4.5-11 4.5S15 23 13 20z" fill="#8a5530"/>` +
    `<path d="M20 27.5q4 2 8 0" stroke="#e8b080" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
    `<path d="M12.5 18.5a11.5 11 0 0 1 23 0z" fill="#2f4a8a"/>` +
    `<rect x="12" y="15.5" width="24" height="4.5" rx="2.2" fill="#24396b"/>` +
    circle(24, 6.5, 2.8, '#f4f1ea') +
    eyes(22.5),
};

// ---------- vehicles ----------
const vehicles = {
  car:
    `<path d="M4 33v-5c0-2 1.5-3.2 3.5-3.6L13 23l5.2-7c1-1.2 2.3-1.6 4-1.6h9c1.7 0 3 .6 4 2l4.8 6.4 3.4.9c1.6.4 2.6 1.7 2.6 3.3V33z" fill="#e5483b"/>` +
    `<path d="M15.5 23l4.3-5.6c.5-.6 1.1-.9 2-.9h4.2V23z" fill="${GLASS}"/><path d="M28 16.5h3.8c.8 0 1.4.3 1.9.9L37.8 23H28z" fill="${GLASS}"/>` +
    wheel(13, 34, 5.2) + wheel(36, 34, 5.2),
  bus:
    `<rect x="3" y="10" width="42" height="25" rx="4" fill="#f4b400"/>` +
    [7, 15, 23, 31].map((x) => `<rect x="${x}" y="14" width="6" height="7.5" rx="1" fill="${GLASS}"/>`).join('') +
    `<path d="M39 14h3a1 1 0 0 1 1 1v11h-4z" fill="${GLASS}"/>` +
    `<rect x="3" y="26" width="42" height="2.5" fill="#c98f00"/>` +
    wheel(12, 36, 5) + wheel(36, 36, 5),
  bicycle:
    circle(12, 32, 8.5, 'none', `stroke="${DARK}" stroke-width="3.2"`) +
    circle(36, 32, 8.5, 'none', `stroke="${DARK}" stroke-width="3.2"`) +
    `<path d="M12 32L20 17.5L25 32ZM20 17.5H32L25 32M32 17.5L36 32" stroke="#2e9d5a" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>` +
    `<path d="M20 17.5l-1-4M15.5 13h6M32 17.5l-1.5-6h5" stroke="${DARK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  motorbike:
    // swingarm, front fork, handlebar
    `<path d="M11 35l10-6" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M38 35L32.5 15" stroke="#8a93a3" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M29.5 13.5l4.5 1.2 2.5-2.2" stroke="${DARK}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    // engine + exhaust
    `<rect x="18" y="25" width="10" height="8" rx="1.5" fill="#5f6878"/>` +
    `<path d="M19.5 28h7M19.5 30.5h7" stroke="#8a93a3" stroke-width="1.2"/>` +
    `<path d="M21 33.5H8" stroke="#a8b0bd" stroke-width="2.4" stroke-linecap="round"/>` +
    // rear fender + side panel + seat + tank
    `<path d="M3.5 31a8.5 8.5 0 0 1 13-6" stroke="#7b4bd1" stroke-width="3.4" fill="none" stroke-linecap="round"/>` +
    `<path d="M7 24h12v6h-5.5z" fill="#7b4bd1"/>` +
    `<path d="M5.5 20.5h12.5l1 3.5H8a2.5 2.5 0 0 1-2.5-3.5z" fill="${DARK}"/>` +
    `<path d="M15.5 22c0-4.5 4-7.5 9-7.5h5c2.6 0 3.9 2 3.1 4.4L31 25.5H18c-1.5 0-2.5-1.2-2.5-2.8z" fill="#7b4bd1"/>` +
    `<path d="M19.5 18.5c1.8-1.2 3.8-1.8 6-1.8" stroke="#b08cf0" stroke-width="1.8" fill="none" stroke-linecap="round"/>` +
    // front fender + headlight
    `<path d="M32.5 29.5a7.5 7.5 0 0 1 10-1" stroke="#7b4bd1" stroke-width="3" fill="none" stroke-linecap="round"/>` +
    circle(36, 19.5, 2.8, '#f4c430') +
    wheel(11, 35, 7) + wheel(38, 35, 7),
  truck:
    `<rect x="2" y="9" width="28" height="24" rx="2" fill="#2f7de0"/>` +
    `<path d="M31 16h7.5l6 8v9H31z" fill="#1f5fb8"/><path d="M33 18.5h4.5l3.8 5.5H33z" fill="${GLASS}"/>` +
    wheel(10, 35, 4.8) + wheel(22, 35, 4.8) + wheel(38, 35, 4.8),
  scooter:
    `<path d="M9 35h24" stroke="#19a7a0" stroke-width="4.5" stroke-linecap="round"/>` +
    `<path d="M33 35L37 8" stroke="#19a7a0" stroke-width="3.8" stroke-linecap="round"/>` +
    `<path d="M31 8h11" stroke="${DARK}" stroke-width="3.8" stroke-linecap="round"/>` +
    wheel(9, 38, 4.5) + wheel(37, 38, 4.5),
  tractor:
    `<rect x="12" y="6" width="3" height="10" fill="${DARK}"/>` +
    `<path d="M8 8h13v14H8z" fill="#f08a24"/><rect x="10.5" y="10.5" width="8" height="8" fill="${GLASS}"/>` +
    `<path d="M8 21h22l2-5h5v5h6v13H8z" fill="#f08a24"/>` +
    `<path d="M34 12v9" stroke="${DARK}" stroke-width="2.5"/>` +
    wheel(15, 33, 10) + wheel(38, 37, 5.5),
  speedboat:
    `<path d="M19 26l5-7.5h8l-3 7.5z" fill="#1f3a6b"/>` +
    `<path d="M3 25h42l-6.5 10H11z" fill="#fff" stroke="#1f3a6b" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M6 28.5h36.5l-1.6 2.6H8.3z" fill="#e5483b"/>` +
    `<path d="M2 40c3.5 0 3.5-2.5 7-2.5s3.5 2.5 7 2.5 3.5-2.5 7-2.5 3.5 2.5 7 2.5 3.5-2.5 7-2.5 3.5 2.5 7 2.5v5H2z" fill="#58b7e8"/>`,
};

// ---------- jobs ----------
const jobs = {
  doctor:
    `<path d="M18 15v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" stroke="#8a93a3" stroke-width="3" fill="none"/>` +
    `<rect x="6" y="15" width="36" height="26" rx="5" fill="#fff" stroke="#7f8a99" stroke-width="2.4"/>` +
    `<path d="M21 19.5h6v5.5h5.5v6H27v5.5h-6V31h-5.5v-6H21z" fill="#e5483b"/>`,
  mechanic:
    `<g transform="rotate(45 24 24)"><rect x="20.5" y="14" width="7" height="16" fill="#9db4d4"/>` +
    `<path d="M20.5 3.25A8.5 8.5 0 1 0 27.5 3.25V10H20.5Z" fill="#9db4d4"/>` +
    `<path d="M18.2 8a6.5 6.5 0 0 0 3.6 8.6M22.3 19v6" stroke="#e4ecf7" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
    `<rect x="19.5" y="26" width="9" height="18" rx="4.5" fill="#f4b400"/>` +
    `<path d="M21.5 31h5M21.5 35h5M21.5 39h5" stroke="#c98f00" stroke-width="1.6" stroke-linecap="round"/></g>`,
  artist:
    `<path d="M24 6C12.5 6 4 13.5 4 23c0 8.5 6.5 14 12.5 14 3 0 4.5-2 4.5-4.5S22.5 28 25.5 28h5.5c7.5 0 13-4.5 13-11.5C44 11.5 35.5 6 24 6z" fill="#e3b77c"/>` +
    circle(14.5, 20, 3.4, '#e5483b') + circle(21.5, 13.5, 3.4, '#2f7de0') + circle(30.5, 13.5, 3.4, '#f4c430') + circle(36.5, 20.5, 3.4, '#2e9d5a') +
    `<path d="M29 44l11-15" stroke="#7b4bd1" stroke-width="3.2" stroke-linecap="round"/>`,
  teacher:
    `<path d="M14 34l-3.5 9M34 34l3.5 9" stroke="#8a5a32" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="4" y="8" width="40" height="27" rx="2.5" fill="#8a5a32"/><rect x="7" y="11" width="34" height="21" fill="#2e7d4f"/>` +
    `<path d="M11 24l3-8 3 8M12 21.5h4M21 20h5M23.5 17.5v5" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M29 27.5h8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
  firefighter:
    `<path d="M10 31c0-10.5 6.3-18.5 14-18.5S38 20.5 38 31z" fill="#e5483b"/>` +
    `<path d="M24 12.5V31" stroke="#b8302a" stroke-width="2.5"/>` +
    `<path d="M3 34c0-2.2 2-3.5 5-3.5h32c3 0 5 1.3 5 3.5v1.5c-3 1.5-9 2.5-21 2.5S6 37 3 35.5z" fill="#b8302a"/>` +
    `<path d="M24 16.5l5.5 3.2v6.2L24 29l-5.5-3.1v-6.2z" fill="#f4c430"/>`,
  scientist:
    `<path d="M20.5 6v12.5L9 38a3 3 0 0 0 2.6 4.5h24.8A3 3 0 0 0 39 38L27.5 18.5V6z" fill="#eef3f8" stroke="#8a93a3" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<path d="M14.8 28.5h18.4L38 37.4a2.4 2.4 0 0 1-2 3.6H12a2.4 2.4 0 0 1-2-3.6z" fill="#8e5bd6"/>` +
    `<path d="M18 6h12" stroke="#8a93a3" stroke-width="3" stroke-linecap="round"/>` +
    circle(20, 34, 2, '#d7c4f5') + circle(27, 37, 1.5, '#d7c4f5') + circle(25, 24, 1.3, '#b9a3e8'),
  programmer:
    `<rect x="8" y="8" width="32" height="23" rx="2.5" fill="${DARK}"/><rect x="10.5" y="10.5" width="27" height="18" fill="#3fb6e8"/>` +
    `<path d="M15.5 15.5l-3 3 3 3M32.5 15.5l3 3-3 3M26 14l-4 9" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M3 33h42l-3 6H6z" fill="#5f6878"/>`,
  carpenter: (() => {
    // Hand saw: toothed steel blade tapering to the left, wooden D-handle on the right.
    // Drawn horizontally (long blade, slight taper, compact handle), then laid corner to corner.
    const x0 = -2, x1 = 35;              // blade tip .. heel
    const top = 18, bTip = 26.5, bHeel = 30; // blade top edge, bottom edge at tip/heel
    let teeth = '';
    for (let x = x0; x < x1 - 0.5; x += 2.47) {
      const y = bTip + (x - x0) * ((bHeel - bTip) / (x1 - x0));
      teeth += `L${(x + 1.23).toFixed(2)} ${(y + 2).toFixed(2)}L${(x + 2.47).toFixed(2)} ${(y + 0.17).toFixed(2)}`;
    }
    return `<g transform="rotate(-42 24 24)">` +
      `<path d="M${x0} ${bTip}V${top + 1.5}Q${x0} ${top} ${x0 + 1.5} ${top}H${x1}V${bHeel}L${x0} ${bTip}z" fill="#c3cedc"/>` +
      `<path d="M${x0} ${bTip}${teeth}L${x1} ${bHeel}" fill="#c3cedc" stroke="#5f6f86" stroke-width="1.2" stroke-linejoin="round"/>` +
      `<path d="M${x0} ${bTip}V${top + 1.5}Q${x0} ${top} ${x0 + 1.5} ${top}H${x1}" fill="none" stroke="#5f6f86" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<path d="M${x0 + 4} ${top + 3}H${x1 - 4}" stroke="#eef2f7" stroke-width="1.5" stroke-linecap="round"/>` +
      `<path fill-rule="evenodd" fill="#f08a24" d="M33.5 15.5h8a5.5 5.5 0 0 1 5.5 5.5v8a5.5 5.5 0 0 1-5.5 5.5h-8zM37 20.5h3.8a1.2 1.2 0 0 1 1.2 1.2v6.6a1.2 1.2 0 0 1-1.2 1.2H37z"/>` +
      circle(35.2, 19, 1.1, '#a85710') + circle(35.2, 31, 1.1, '#a85710') +
      `</g>`;
  })(),
};

// ---------- homes ----------
const homes = {
  house:
    `<rect x="30" y="9" width="4.5" height="9" fill="#8a5a32"/>` +
    `<rect x="10.5" y="22" width="27" height="21" fill="#f6e7c8" stroke="#b08850" stroke-width="1.8"/>` +
    `<path d="M5 24.5L24 7.5l19 17z" fill="#e5483b"/>` +
    `<rect x="20.5" y="30" width="7" height="13" rx="1" fill="#8a5a32"/>` +
    `<rect x="13" y="28" width="5.5" height="5.5" fill="#7cc6f0"/><rect x="29.5" y="28" width="5.5" height="5.5" fill="#7cc6f0"/>`,
  apartment:
    `<rect x="11" y="3" width="26" height="41" rx="1.5" fill="#4c7fcf"/>` +
    [7, 13, 19, 25, 31].map((y) => [14.5, 21.5, 28.5].map((x) => `<rect x="${x}" y="${y}" width="5" height="4" fill="#d8ecff"/>`).join('')).join('') +
    `<rect x="20.5" y="37" width="7" height="7" fill="#2b3f66"/>`,
  castle:
    `<path d="M10.5 10V2.5" stroke="#555" stroke-width="1.5"/><path d="M10.5 2.5h6.5l-2 2.2 2 2.2h-6.5z" fill="#8e5bd6"/>` +
    `<rect x="12" y="22" width="24" height="22" fill="#b5bcc8"/>` +
    [12, 17.5, 23, 28.5].map((x) => `<rect x="${x + 1}" y="18.5" width="3.5" height="4" fill="#b5bcc8"/>`).join('') +
    `<rect x="4" y="14" width="12" height="30" fill="#949dad"/><rect x="32" y="14" width="12" height="30" fill="#949dad"/>` +
    [4, 8.25, 12.5, 32, 36.25, 40.5].map((x) => `<rect x="${x}" y="10" width="3.5" height="4.5" fill="#949dad"/>`).join('') +
    `<path d="M19 44V35a5 5 0 0 1 10 0v9z" fill="#5a4030"/>` +
    `<rect x="8.5" y="20" width="3" height="5" rx="1.5" fill="#5a4030"/><rect x="36.5" y="20" width="3" height="5" rx="1.5" fill="#5a4030"/>`,
  tent:
    `<path d="M24 9l-3-5M24 9l3-5" stroke="#6b3f22" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M3 42L24 8l21 34z" fill="#f08a24"/>` +
    `<path d="M24 16l-8.5 26h17z" fill="#a85710"/>` +
    `<path d="M24 16v26" stroke="#f08a24" stroke-width="1.5"/>` +
    `<path d="M2 42.5h44" stroke="#6b3f22" stroke-width="2" stroke-linecap="round"/>`,
  hut:
    `<rect x="10.5" y="26" width="27" height="17" rx="2" fill="#c8915a"/>` +
    `<path d="M4 30C9.5 18.5 15.5 9 24 5.5 32.5 9 38.5 18.5 44 30z" fill="#e8c14a"/>` +
    `<path d="M14 22l-2.5 7M20 14l-2 15M28 14l2 15M34 22l2.5 7" stroke="#c29a22" stroke-width="1.6"/>` +
    `<path d="M20 43v-8a4 4 0 0 1 8 0v8z" fill="#6b3f22"/>`,
  treehouse:
    `<rect x="21" y="27" width="6" height="17" fill="#8a5a32"/>` +
    circle(13.5, 17, 10, '#2e9d5a') + circle(34.5, 17, 10, '#2e9d5a') + circle(24, 11, 10.5, '#38b36a') +
    `<rect x="15" y="21" width="18" height="11" fill="#c8915a"/><path d="M12.5 22.5L24 14.5l11.5 8z" fill="#e5483b"/>` +
    `<rect x="21.5" y="24" width="5" height="5" fill="#f6e7c8"/>` +
    `<path d="M12 32v12M16 32v12M12 36h4M12 40h4" stroke="#6b3f22" stroke-width="1.6"/>`,
  cabin:
    `<rect x="7" y="22" width="34" height="21" fill="#9a6538"/>` +
    `<path d="M7 27h34M7 32h34M7 37h34" stroke="#6b3f22" stroke-width="1.6"/>` +
    `<path d="M3 24.5L13.5 11h21L45 24.5z" fill="#5a3a22"/>` +
    `<rect x="31" y="6" width="4" height="7" fill="#7a7a84"/>` +
    `<rect x="12" y="31" width="8" height="12" fill="#3e2716"/><rect x="26" y="28.5" width="9" height="7" fill="#f4c430"/>`,
  igloo:
    `<path d="M5 41a19 19 0 0 1 38 0z" fill="#e8f4fc" stroke="#8dbde0" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M7.5 34h33M11 27.5h26M17 22.5h14M18 27.5v6.5M30 27.5v6.5M24 22.5v5M13 34v7M35 34v7" stroke="#8dbde0" stroke-width="1.5"/>` +
    `<path d="M17 41v-4.5a7 7 0 0 1 14 0V41z" fill="#3a6a96"/>` +
    `<path d="M2 41.5h44" stroke="#8dbde0" stroke-width="2" stroke-linecap="round"/>`,
};

// ---------- food ----------
const food = {
  pizza:
    `<path d="M24 45L6.5 10c10.5-5 24.5-5 35 0z" fill="#f4c430"/>` +
    `<path d="M6.5 10c10.5-5 24.5-5 35 0l-2 4.2c-9.5-4.2-21.5-4.2-31 0z" fill="#d98c2b"/>` +
    circle(18.5, 19, 3.4, '#d6402f') + circle(29.5, 20, 3.4, '#d6402f') + circle(24, 31, 3.1, '#d6402f'),
  burger:
    `<path d="M7 21c0-9 7.5-14 17-14s17 5 17 14z" fill="#e3a04a"/>` +
    [[16, 13], [24, 11], [31, 14], [20, 17], [28, 17.5]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.4" ry=".9" fill="#fff4d6"/>`).join('') +
    `<path d="M5 21.5h38l-2.5 4-3-2.2-3 2.2-3-2.2-3 2.2-3-2.2-3 2.2-3-2.2-3 2.2-3-2.2-3 2.2z" fill="#4cb050"/>` +
    `<path d="M7 25h34l-3 4.5-4-2H7z" fill="#f4c430"/>` +
    `<rect x="6" y="27" width="36" height="7" rx="3.5" fill="#6b3f22"/>` +
    `<path d="M7 35h34v2.5a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z" fill="#e3a04a"/>`,
  sushi:
    `<rect x="7" y="24" width="34" height="14" rx="7" fill="#fbfbf5" stroke="#a8a294" stroke-width="1.8"/>` +
    `<path d="M5 24.5c0-5.5 6.5-10 19-10s19 4.5 19 10c0 3-4.5 3.5-19 3.5S5 27.5 5 24.5z" fill="#f78a4a"/>` +
    `<path d="M13 17.5l3.5 8.5M21.5 15.2l2 11M30 15.8l1 10M37 18.5l-1 8" stroke="#ffd2b5" stroke-width="1.8" stroke-linecap="round"/>` +
    `<rect x="20" y="14" width="8" height="24" fill="#24332b"/>`,
  salad:
    circle(15.5, 22, 7.5, '#4cb050') + circle(32.5, 22, 7.5, '#4cb050') + circle(24, 17.5, 8.5, '#6cc24a') +
    circle(19, 23, 3.2, '#e5483b') + circle(29.5, 19.5, 2.8, '#e5483b') + circle(25, 24, 2.2, '#f4c430') +
    `<path d="M4 25h40c0 10.5-8.5 17.5-20 17.5S4 35.5 4 25z" fill="#2fb3a6"/>` +
    `<path d="M9 30h30" stroke="#5fd0c4" stroke-width="2" stroke-linecap="round"/>`,
  icecream:
    `<path d="M14.5 24h19L24 46z" fill="#e3a04a"/>` +
    `<path d="M17.5 27l9.5 9.5M22 24.5l8.5 8.5M26.5 24.5l-9 12M31 25.5l-7.5 11.5" stroke="#b97a2e" stroke-width="1.3"/>` +
    circle(24, 20.5, 9.5, '#8fdcc0') + circle(24, 11.5, 7.5, '#7a4a2a') + circle(28, 4.5, 2.8, '#e5483b') +
    `<path d="M28 4.5q1-3 3.5-3.5" stroke="#2e9d5a" stroke-width="1.3" fill="none"/>`,
  taco:
    `<path d="M5 32a19 19 0 0 1 38 0z" fill="#4cb050"/>` +
    circle(14, 24, 2.6, '#e5483b') + circle(24, 19.5, 2.6, '#e5483b') + circle(33.5, 23.5, 2.6, '#e5483b') +
    `<path d="M3 39a21 21 0 0 1 42 0z" fill="#f4c430"/>` +
    [[13, 33], [20, 28], [28, 28.5], [35, 33], [24, 35]].map(([x, y]) => circle(x, y, 1.2, '#d9a520')).join(''),
  croissant:
    `<path d="M5 31c2-11 10-17.5 19-17.5S41 20 43 31c-3 2.2-6.5 1.2-8.5-1-2.2 3.2-6.5 4.5-10.5 4.5s-8.3-1.3-10.5-4.5c-2 2.2-5.5 3.2-8.5 1z" fill="#d9912f"/>` +
    `<path d="M15.5 18l3.5 14M24 14v18M32.5 18L29 32" stroke="#a8641c" stroke-width="2.2" stroke-linecap="round"/>`,
  donut:
    ring(24, 25, 18, 6, '#d9a35e') +
    `<path fill-rule="evenodd" fill="#f07ab0" d="M8.5 23c0-8.5 7-15 15.5-15s15.5 6.5 15.5 15c0 2.5-1.5 3.5-3 2.5-1.5 2-3.5 1-4.5 2.5-1.5 2-3.5 1.5-4.5 0-1.5 1.5-4 1.5-5 0-1.5 1.5-3.5 1.5-4.5-.5-1.5 1-3.5 0-4.5-1.5-1.5 1-5 0-5-3zM18 25a6 6 0 1 0 12 0a6 6 0 1 0-12 0z"/>` +
    [[14, 17, '#fff'], [21, 12, '#2f7de0'], [30, 13, '#f4c430'], [35, 19, '#fff'], [13, 23, '#2e9d5a'], [27, 16.5, '#fff']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="3.2" height="1.5" rx=".7" fill="${c}" transform="rotate(${(x * 37) % 90 - 45} ${x} ${y})"/>`).join(''),
};

// ---------- pets ----------
const pets = {
  dog:
    both(`<path d="M10 11.5c-4.5 2-5.5 10-3.5 16.5 1.5 3 5 1.5 6-1.5l2-12c.3-2.5-2.5-4-4.5-3z" fill="#a0582a"/>`) +
    `<ellipse cx="24" cy="24.5" rx="13" ry="14" fill="#c48a52"/>` +
    `<ellipse cx="24" cy="31.5" rx="7.5" ry="6" fill="#f3dcc0"/>` +
    `<ellipse cx="24" cy="28.5" rx="3" ry="2.2" fill="${INK}"/>` +
    circle(18.5, 21, 1.9, INK) + circle(29.5, 21, 1.9, INK) +
    `<path d="M22.5 34h3v2.5a1.5 1.5 0 0 1-3 0z" fill="#e5483b"/>`,
  cat:
    both(`<path d="M9 7l4 15 9.5-7.5z" fill="#8a93a3"/><path d="M11 11l2.2 8 4.8-4z" fill="#f7a8c8"/>`) +
    `<ellipse cx="24" cy="27" rx="14.5" ry="13" fill="#8a93a3"/>` +
    both(`<ellipse cx="18.5" cy="25" rx="2.4" ry="3" fill="#9bd14a"/><ellipse cx="18.5" cy="25" rx=".9" ry="2.3" fill="${INK}"/>`) +
    `<path d="M22.3 30h3.4L24 32.2z" fill="#f07ab0"/>` +
    both(`<path d="M10 29.5l7 1M10.5 34l7-1" stroke="#f1f3f6" stroke-width="1.4" stroke-linecap="round"/>`),
  rabbit:
    both(`<ellipse cx="18" cy="12" rx="4.5" ry="10.5" fill="#f4f4f4" stroke="#c9ccd6" stroke-width="1.5"/><ellipse cx="18" cy="12.5" rx="2.2" ry="7" fill="#f7a8c8"/>`) +
    `<circle cx="24" cy="31" r="12.5" fill="#f4f4f4" stroke="#c9ccd6" stroke-width="1.5"/>` +
    circle(19.5, 29, 1.8, INK) + circle(28.5, 29, 1.8, INK) +
    `<path d="M22.5 33h3L24 35z" fill="#f07ab0"/>` +
    `<rect x="22.4" y="35.5" width="3.2" height="3.4" rx=".6" fill="#fff" stroke="#c9ccd6" stroke-width=".8"/>`,
  hamster:
    both(`<circle cx="13" cy="14" r="5" fill="#e3913a"/><circle cx="13" cy="14" r="2.5" fill="#f7a8c8"/>`) +
    `<ellipse cx="24" cy="27" rx="17" ry="15" fill="#e3913a"/>` +
    `<ellipse cx="24" cy="32" rx="10.5" ry="9" fill="#fbe6cc"/>` +
    circle(13.5, 30, 4.5, '#fbe6cc') + circle(34.5, 30, 4.5, '#fbe6cc') +
    circle(18.5, 23.5, 2, INK) + circle(29.5, 23.5, 2, INK) +
    `<ellipse cx="24" cy="28" rx="1.8" ry="1.3" fill="#e8508f"/>`,
  fish:
    `<path d="M12 24L2.5 13.5v21z" fill="#2a5db0"/>` +
    `<path d="M19 15l6-8 6 9z" fill="#2a5db0"/>` +
    `<ellipse cx="26" cy="24" rx="17" ry="11.5" fill="#3d7be0"/>` +
    `<path d="M20 16c-2.5 5-2.5 11 0 16M27 13.5c-2.5 6-2.5 15 0 21" stroke="#6aa2f0" stroke-width="2" fill="none"/>` +
    circle(35, 21, 2.8, '#fff') + circle(35.6, 21, 1.4, '#1a1a1a') +
    `<path d="M40 27.5q-2 1.5-4 .5" stroke="#1f4f9a" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  bird:
    `<path d="M11 28L1.5 34l3-9z" fill="#d9a520"/>` +
    `<path d="M21 38v6M27 38v6M19 44h4M25 44h4" stroke="#f08a24" stroke-width="2" stroke-linecap="round"/>` +
    `<ellipse cx="23" cy="28" rx="14" ry="11" fill="#f4c430"/>` +
    circle(32, 17.5, 8.5, '#f4c430') +
    `<path d="M12 27c4.5-4.5 12.5-4.5 15.5 1-4 5.5-11.5 5.5-15.5-1z" fill="#d9a520"/>` +
    `<path d="M39.5 15.5l6.5 2.3-6.5 2.4z" fill="#f08a24"/>` +
    circle(34.5, 15.5, 1.8, '#1a1a1a'),
  turtle:
    circle(39.5, 28, 5.5, '#9bd14a') + circle(41, 26.5, 1.2, '#1a1a1a') +
    `<rect x="10" y="31" width="6" height="9" rx="2.5" fill="#9bd14a"/><rect x="28" y="31" width="6" height="9" rx="2.5" fill="#9bd14a"/>` +
    `<path d="M5 33l-3 2 4 1z" fill="#9bd14a"/>` +
    `<path d="M4.5 34a18 16.5 0 0 1 36 0z" fill="#2e9d5a"/>` +
    `<path d="M14 23l5.5 4.5h7.5l5.5-4.5M19.5 27.5L17 34M27 27.5l2.5 6.5M22.5 17.5v10" stroke="#1f7a43" stroke-width="2" fill="none" stroke-linejoin="round"/>` +
    `<rect x="3.5" y="32.5" width="38" height="3.5" rx="1.75" fill="#1f7a43"/>`,
  pig:
    both(`<path d="M9 8l4.5 13.5 9-7z" fill="#f07ab0"/>`) +
    circle(24, 26, 15, '#f7a8c8') +
    `<ellipse cx="24" cy="30.5" rx="7" ry="5" fill="#f07ab0"/>` +
    `<ellipse cx="21.5" cy="30.5" rx="1.3" ry="2" fill="#b84a7c"/><ellipse cx="26.5" cy="30.5" rx="1.3" ry="2" fill="#b84a7c"/>` +
    circle(18, 22, 1.9, INK) + circle(30, 22, 1.9, INK),
};

// ---------- drinks ----------
const drinks = {
  coffee:
    `<path d="M17 13c-2.5-3 2.5-4.5 0-8.5M24 13c-2.5-3 2.5-4.5 0-8.5" stroke="#7f8a99" stroke-width="2.2" fill="none" stroke-linecap="round"/>` +
    `<ellipse cx="22" cy="41" rx="18" ry="3.5" fill="#8a93a3"/>` +
    `<path d="M34 21h3a5.5 5.5 0 0 1 0 11h-3" stroke="#a63e2b" stroke-width="3.5" fill="none"/>` +
    `<path d="M8 17h28v11a11 11 0 0 1-11 11h-6A11 11 0 0 1 8 28z" fill="#c8553d"/>` +
    `<ellipse cx="22" cy="17" rx="14" ry="3.5" fill="#4a2c18"/>`,
  tea:
    `<path d="M33 28l8.5-8.5 2.5 2.5-6.5 10.5z" fill="#2fb3a6"/>` +
    `<path d="M10 23a6.5 6.5 0 0 0 0 12" stroke="#23897f" stroke-width="3.5" fill="none"/>` +
    `<ellipse cx="22" cy="30" rx="13.5" ry="11.5" fill="#2fb3a6"/>` +
    `<path d="M14.5 19.5a7.5 4.5 0 0 1 15 0z" fill="#23897f"/>` + circle(22, 14, 2.3, '#23897f') +
    `<path d="M10 30h24" stroke="#7fe0d6" stroke-width="2"/>`,
  milk:
    `<rect x="18" y="4" width="12" height="4" rx="1" fill="#2a5db0"/>` +
    `<path d="M13 17l4-9h14l4 9z" fill="#3d7be0"/>` +
    `<rect x="13" y="17" width="22" height="27" fill="#fff" stroke="#c9ced8" stroke-width="1.5"/>` +
    `<rect x="13" y="25" width="22" height="10" fill="#3d7be0"/>` +
    `<path d="M24 27c-2 3-3 4.5-3 5.5a3 3 0 0 0 6 0c0-1-1-2.5-3-5.5z" fill="#fff"/>`,
  juice:
    `<path d="M21 3l3.5 21" stroke="#e5483b" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M11 10h24l-3 33H14z" fill="#e8f3fb" stroke="#6f8aa6" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M12.3 18h21.4l-2.3 24H14.6z" fill="#f59a23"/>` +
    circle(35, 11, 6.5, '#f59a23') + circle(35, 11, 4.5, '#ffc25a') +
    `<path d="M35 6.5v9M30.5 11h9M31.8 7.8l6.4 6.4M38.2 7.8l-6.4 6.4" stroke="#f59a23" stroke-width=".9"/>`,
  beer:
    `<path d="M32 19h4a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-4" stroke="#7f8a99" stroke-width="3.6" fill="none"/>` +
    `<rect x="9" y="15" width="23" height="28" rx="3" fill="#f4b400"/>` +
    `<path d="M15 21v17M20.5 21v17M26 21v17" stroke="#ffd65a" stroke-width="2.2" stroke-linecap="round"/>` +
    `<path d="M8 17.5c-.5-4 2.5-6.5 6-5.5 1-3 5-4 7.5-2 2-2.5 6.5-2.5 8.5 1 3.5-.5 4.5 3 3 6.5H8z" fill="#fff" stroke="#a8a294" stroke-width="1.4"/>`,
  wine:
    `<path d="M24 25v14" stroke="#6f8aa6" stroke-width="2.6"/>` +
    `<ellipse cx="24" cy="41" rx="9" ry="2.8" fill="#6f8aa6"/>` +
    `<path d="M12.5 5h23c0 13-4.5 20-11.5 20S12.5 18 12.5 5z" fill="#e8f3fb" stroke="#6f8aa6" stroke-width="2"/>` +
    `<path d="M13.4 12h21.2c-1 7.5-4.5 11.5-10.6 11.5S14.4 19.5 13.4 12z" fill="#8e1f3a"/>`,
  soda:
    `<rect x="13" y="7" width="22" height="36" rx="4.5" fill="#e5483b"/>` +
    `<rect x="14" y="6" width="20" height="4.5" rx="2" fill="#7f8a99"/><rect x="14" y="40" width="20" height="4" rx="2" fill="#7f8a99"/>` +
    `<path d="M13 26c4-4.5 9 4 13 0s7-3 9-1v5.5c-2-2-5-3-9 1s-9-4.5-13 0z" fill="#fff"/>`,
  bubbletea:
    `<path d="M28 1.5L24.5 28" stroke="#2fb3a6" stroke-width="3.6" stroke-linecap="round"/>` +
    `<path d="M11.5 15h25l-3.2 29H14.7z" fill="#b48ee0"/>` +
    `<path d="M9.5 13a14.5 5 0 0 1 29 0v2.5h-29z" fill="#ece4f7" stroke="#7b4bd1" stroke-width="1.4"/>` +
    [[17, 39], [21.5, 40.5], [26, 39.5], [30.5, 40.5], [19, 35.5], [24, 36], [28.5, 35.5]].map(([x, y]) => circle(x, y, 2, '#3b2a3f')).join(''),
};

// ---------- hobbies ----------
const hobbies = {
  soccer:
    circle(24, 24, 18.5, '#fff', `stroke="${DARK}" stroke-width="2"`) +
    `<path d="M24 16.5l7 5-2.7 8.2h-8.6L17 21.5z" fill="${DARK}"/>` +
    `<path d="M24 16.5V6M31 21.5l9.5-3M28.3 29.7l6 8M19.7 29.7l-6 8M17 21.5l-9.5-3" stroke="${DARK}" stroke-width="2"/>` +
    `<path d="M19.5 6.2L24 8l4.5-1.8a18.5 18.5 0 0 0-9 0zM40.5 16l-1 5 2.4 3.4a18.5 18.5 0 0 0-1.4-8.4zM7.5 16l1 5-2.4 3.4A18.5 18.5 0 0 1 7.5 16zM14 39.5l1-4.5 4.5-1-4-0zM34 39.5l-1-4.5-4.5-1z" fill="${DARK}"/>`,
  tennis:
    circle(24, 24, 18, '#c8e03a') +
    `<path d="M8.5 14c8.5 4 8.5 16 0 20M39.5 14c-8.5 4-8.5 16 0 20" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  chess:
    `<rect x="11" y="38" width="26" height="6" rx="2" fill="#6b3f22"/>` +
    `<path d="M15 38c0-6.5 4-9.5 6.5-13-3.5 1.5-7 2.5-9 .5-1.5-2 0-4.5 2-6.5L21 11l1-5.5 3.5 4.5c6.5 2 10.5 8.5 10.5 16V38z" fill="#8a5a32"/>` +
    circle(21.5, 16.5, 1.5, '#f3dcc0') +
    `<path d="M26 12c4 2 6 6 6.5 11" stroke="#b07a48" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  fishing:
    `<path d="M5 43L36 6" stroke="#2f4a8a" stroke-width="3.2" stroke-linecap="round"/>` +
    circle(12, 35, 3.8, '#8a93a3') +
    `<path d="M36 6v20" stroke="#8a93a3" stroke-width="1.3"/>` +
    `<ellipse cx="36" cy="34" rx="5.5" ry="8.5" fill="#f08a24"/><path d="M36 41.5l-4.5 5h9z" fill="#f08a24"/>` +
    circle(36, 29.5, 1.3, '#1a1a1a'),
  photography:
    `<path d="M15 14l3-5h12l3 5z" fill="#3a3f4b"/>` +
    `<rect x="4" y="14" width="40" height="27" rx="4" fill="#3a3f4b"/>` +
    circle(24, 27.5, 9.5, '#c9ced8') + circle(24, 27.5, 6.5, '#2f7de0') + circle(21.8, 25.3, 1.8, '#bfe6ff') +
    `<rect x="35" y="17.5" width="6" height="3.2" rx="1" fill="#f4c430"/>` + circle(10.5, 12.5, 2.2, '#e5483b'),
  knitting:
    `<path d="M9 45L38 5M15 45L43 11" stroke="#c8915a" stroke-width="2.6" stroke-linecap="round"/>` +
    circle(38.5, 4.5, 2, '#a8641c') + circle(43.5, 10.5, 2, '#a8641c') +
    circle(22, 28, 15.5, '#f07ab0') +
    `<path d="M9.5 21c8 2 16 10 20 20.5M11 33.5c6-8.5 16-14 24.5-12M15.5 15c6 6 10 14.5 10 27" stroke="#c94d88" stroke-width="2" fill="none"/>` +
    `<path d="M8.5 36c-5 3-4.5 8 1 8.5" stroke="#f07ab0" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
  gaming:
    `<path d="M14 13h20c6.5 0 9.5 5.5 10.5 12.5 1 8.5-.5 13.5-4.5 13.5-3 0-5-3-7.5-6.5h-17C13 36 11 39 8 39c-4 0-5.5-5-4.5-13.5C4.5 18.5 7.5 13 14 13z" fill="#7b4bd1"/>` +
    `<path d="M11 21.5h3.2v-3.2h3.6v3.2H21v3.6h-3.2v3.2h-3.6v-3.2H11z" fill="#fff"/>` +
    circle(32, 19.5, 2.2, '#f4c430') + circle(36.5, 23.5, 2.2, '#e5483b') + circle(27.5, 23.5, 2.2, '#2e9d5a') + circle(32, 27.5, 2.2, '#3d7be0'),
  kite:
    `<path d="M24 38c-3.5 2.5 3.5 4 0 6.5" stroke="#6b3f22" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
    `<path d="M21 40.5l3 .5-1 2.5zM27 42.5l-3-.2 1.5-2.6z" fill="#3d7be0"/>` +
    `<path d="M24 3l14 17-14 18-14-18z" fill="#e5483b"/>` +
    `<path d="M24 3l14 17H24zM24 38L10 20h14z" fill="#f4c430"/>` +
    `<path d="M24 3v35M10 20h28" stroke="#6b3f22" stroke-width="1.3"/>`,
};

export const ICONS = {};
for (const [group, set] of Object.entries({ people, vehicles, jobs, homes, food, pets, drinks, hobbies })) {
  for (const [name, body] of Object.entries(set)) ICONS[`${group}/${name}`] = body;
}

const symbolId = (key) => 'ic-' + key.replace('/', '-');

/** Inserts an SVG sprite with one <symbol> per icon. Call once at startup. */
export function installSprite() {
  if (document.getElementById('icon-sprite')) return;
  const symbols = Object.entries(ICONS)
    .map(([key, body]) => `<symbol id="${symbolId(key)}" viewBox="0 0 48 48">${body}</symbol>`)
    .join('');
  const holder = document.createElement('div');
  holder.innerHTML = `<svg id="icon-sprite" xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">${symbols}</svg>`;
  document.body.prepend(holder.firstChild);
}

export const iconSvg = (key, cls = 'ic') =>
  `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true"><use href="#${symbolId(key)}"/></svg>`;
