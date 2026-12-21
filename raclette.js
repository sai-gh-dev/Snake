const CLEAR = '\x1b[2J\x1b[H';
const HIDE_CURSOR = '\x1b[?25l';
const SHOW_CURSOR = '\x1b[?25h';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function render(lines) {
  process.stdout.write(CLEAR + lines.join('\n') + '\n');
}

const DEMI_MEULE = [
  '        .-"""""-.',
  "      .'         '.",
  '     /             \\',
  '    ;               ;',
  '    |               |',
  '    ;_______________;',
];

const VERRE = [
  '      \\-----------/',
  '       \\~~~~~~~~~ /',
  '        \\_______/',
];

async function chauffer() {
  for (let temperature = 20; temperature <= 70; temperature += 5) {
    const vapeur = temperature >= 50 ? ['      (  )   (  )', '       )  (  )  ('] : [];
    const plein = (temperature - 20) / 2;
    render([
      '   🧀 RACLETTE — la demi-meule chauffe 🧀',
      '',
      ...vapeur,
      ...DEMI_MEULE,
      '',
      `   Température : ${String(temperature).padStart(2)}°C ${'█'.repeat(plein)}${'░'.repeat(25 - plein)}`,
      '',
      '   (patienter...)',
    ]);
    await sleep(250);
  }
}

async function racler() {
  const meule = [...DEMI_MEULE];
  const totalEtapes = meule.length - 2;
  for (let etape = 1; etape <= totalEtapes; etape++) {
    meule.shift();
    const avancement = Math.round((etape / totalEtapes) * 25);
    render([
      '   🧀 RACLETTE — on racle ! 🧀',
      '',
      '   Racloir ==>  ~~~~~~~~~~',
      ...meule,
      '        •   •    •   •',
      '          •   •    •',
      ...VERRE,
      '',
      `   Raclement : ${'█'.repeat(avancement)}${'░'.repeat(25 - avancement)} ${Math.round((etape / totalEtapes) * 100)}%`,
    ]);
    await sleep(400);
  }
}

async function servir() {
  render([
    '   🧀 RACLETTE — c\'est prêt ! 🧀',
    '',
    '        (  )   (  )',
    '         )  (  )  (',
    ...VERRE,
    '',
    '   Fromage fondu : 100% 🍽️',
    '',
    '   Bon appétit !',
  ]);
  await sleep(1500);
}

async function main() {
  process.stdout.write(HIDE_CURSOR);
  process.on('SIGINT', () => {
    process.stdout.write(SHOW_CURSOR + CLEAR);
    process.exit(0);
  });
  try {
    await chauffer();
    await racler();
    await servir();
  } finally {
    process.stdout.write(SHOW_CURSOR + CLEAR);
  }
}

main();
