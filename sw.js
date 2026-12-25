// APTARNAUJANTIS DARBUOTOJAS (service worker).
//
// Kam jo reikia: įsidėjus žaidimą į telefono ekraną jis turi atsidaryti greitai
// ir be naršyklės juostų. Failai (Phaser vien sveria 1,2 MB) laikomi įrenginyje,
// tad antrą kartą nebesisiunčia.
//
// SVARBIAUSIA TAISYKLĖ: naujos versijos negalima užstrigdyti.
//   • `index.html` visada imamas IŠ TINKLO, ir tik neturint ryšio — iš atminties.
//     Jame surašyti failų vardai, tad įkėlus pataisymą jie pasiekia žaidėją.
//   • `/assets/…` failų varduose yra maiša (index-BdMGoUWR.js), tad tas pats
//     vardas visada reiškia tą patį turinį — juos saugu imti iš atminties.
//   • Viskas kita (Supabase, kiti serveriai) čia net neliečiama.

const CACHE = "mano-ukis-v1";

// KIEK FAILŲ DAUGIAUSIA LAIKOM.
//
// ŠITAS SKAIČIUS BUVO PAGRINDINĖ LĖTUMO PRIEŽASTIS. Riba buvo 420, o dailės
// failų tuo metu jau buvo per 3 600. Talpykla niekada nebetilpo: kiekvienas
// naujai atsiųstas paveikslėlis išstumdavo anksčiau atsiųstą, tad KIEKVIENĄ
// KARTĄ atidarius žaidimą beveik visa dailė būdavo siunčiama iš naujo. Būtent
// dėl to po užsklandos dar kelias minutes trūkdavo objektų.
//
// Dabar riba su gera atsarga viršija visų failų kiekį. Rankomis jos prižiūrėti
// nebereikia: sena dailė išmetama ne pagal skaičių, o pagal VERSIJĄ (žr.
// `isvalykSenaDaile`) — tai ir tikslu, ir pigu.
const MAX_IRASU = 16000;

// Kas kelintas įrašas tikrinam, ar neperžengta riba.
//
// Anksčiau tikrinta po KIEKVIENO failo, o tikrinimas perskaito visus talpyklos
// raktus. Su keliais tūkstančiais failų tai reiškė kelis tūkstančius pilnų
// sąrašo perskaitymų per vieną atidarymą — ir pats aptarnaujantis darbuotojas
// tapdavo siaurąja vieta, per kurią eina visos dailės užklausos.
const TIKRINAM_KAS = 500;
let nuoPaskutinioTikrinimo = 0;

// Kurią dailės versiją matėm paskutinę. Dailės adresuose yra `?v=61`, tad
// pakeitus versiją seni įrašai lieka gulėti negyvi — juos ir išmetam.
let matytaDailesVersija = null;

// Aplankai, kurių failai prašomi su dailės versija (`?v=`, žr.
// ObjectArtManifest.objectArtUrl): objektai, 3D žuvys, 3D žvejybos meškerės ir
// krantai, namo kambariai.
const VERSIJUOTI_APLANKAI = ["/assets/objects/", "/assets/zuvys3d/", "/assets/zvejyba3d/", "/assets/namas/"];
const arVersijuotas = (adresas) => VERSIJUOTI_APLANKAI.some((a) => adresas.includes(a));

self.addEventListener("install", (event) => {
  // Naujas darbuotojas perima iš karto: `index.html` vis tiek imamas iš tinklo,
  // tad seno ir naujo turinio susimaišyti negali.
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const vardai = await caches.keys();
      await Promise.all(vardai.filter((v) => v !== CACHE).map((v) => caches.delete(v)));
      await self.clients.claim();
    })()
  );
});

async function apkarpyk(cache) {
  nuoPaskutinioTikrinimo += 1;
  if (nuoPaskutinioTikrinimo < TIKRINAM_KAS) return;
  nuoPaskutinioTikrinimo = 0;

  const raktai = await cache.keys();
  if (raktai.length <= MAX_IRASU) return;
  // keys() grąžina įdėjimo tvarka, tad seniausi yra priekyje. Puslapio įrašo
  // netrinam niekada — be jo neveiktų atsidarymas be ryšio.
  const trinam = [];
  for (const raktas of raktai.slice(0, raktai.length - MAX_IRASU)) {
    if (raktas.url.endsWith("/index.html")) continue;
    // Žemėlapio irgi netrinam: be jo nebeliktų pasaulio, o siunčiasi jis 610 KB.
    if (raktas.url.includes("/zemelapis/")) continue;
    trinam.push(cache.delete(raktas));
  }
  await Promise.all(trinam);
}

/**
 * SENOS DAILĖS VERSIJOS IŠMETIMAS.
 *
 * Dailės adresas yra `/assets/objects/x.webp?v=61`. Pakeitus versiją visi seni
 * įrašai tampa negyvi, bet talpykloje lieka gulėti — o jų keli tūkstančiai.
 * Anksčiau juos pamažu išstumdavo skaičiaus riba, ir kartu su jais išstumdavo
 * VEIKIANČIĄ naują dailę.
 *
 * Dabar paprasčiau: vos pamatom kitokią versiją nei ligšiolinė, vienu ypu
 * išmetam visus `assets/objects` įrašus su kita versija. Tai daroma vieną
 * kartą per versijos pasikeitimą, ne per failą.
 */
async function isvalykSenaDaile(cache, versija) {
  if (!versija || versija === matytaDailesVersija) return;
  matytaDailesVersija = versija;
  const raktai = await cache.keys();
  const trinam = [];
  for (const raktas of raktai) {
    if (!arVersijuotas(raktas.url)) continue;
    if (raktas.url.endsWith(`?v=${versija}`)) continue;
    trinam.push(cache.delete(raktas));
  }
  if (trinam.length > 0) await Promise.all(trinam);
}

// Puslapis atmintyje laikomas VIENU raktu. Kitaip kiekvienas kreipinys su kiek
// kitokiomis antraštėmis įrašydavo dar vieną to paties puslapio kopiją.
const PUSLAPIO_RAKTAS = "./index.html";
// `ignoreVary` — antraštės tegul nelemia, ar radom; failo turinys tas pats.
const PAIESKA = { ignoreVary: true };

/**
 * Puslapis: pirma tinklas, o be ryšio — tai, kas išsaugota.
 *
 * Įrašomas ne pats atsakymas, o jo NUVALYTA kopija. Serveriai prie puslapio
 * prisega antraštę `Vary`, ir tada naršyklė kiekvieną kreipinį su kitokiomis
 * antraštėmis laiko atskiru įrašu — atmintyje kaupdavosi to paties puslapio
 * kopijos. Nuvalytas atsakymas visada užima vieną vietą.
 */
async function puslapis(request) {
  const cache = await caches.open(CACHE);
  try {
    // `no-store`: puslapio NIEKADA neimam iš naršyklės talpyklos.
    //
    // GitHub Pages prie index.html prisega `max-age=600`, tad paprastas
    // `fetch` dešimt minučių atiduoda SENĄ puslapį — o jame surašyti senų failų
    // vardai. Žaidėjui tai reiškia, kad pataisymas jo nepasiekia, nors serveryje
    // jau guli. Patikrinta 2026-09-13: naujas žaidimas buvo gyvas, o naršyklė
    // atkakliai kraudavo vakarykštį.
    const atsakymas = await fetch(request, { cache: "no-store" });
    if (atsakymas && atsakymas.ok) {
      const kunas = await atsakymas.clone().arrayBuffer();
      const kopija = new Response(kunas, {
        status: atsakymas.status,
        headers: { "Content-Type": atsakymas.headers.get("Content-Type") || "text/html" },
      });
      await cache.delete(PUSLAPIO_RAKTAS, PAIESKA);
      await cache.put(PUSLAPIO_RAKTAS, kopija);
    }
    return atsakymas;
  } catch (klaida) {
    const issaugotas = await cache.match(PUSLAPIO_RAKTAS, PAIESKA);
    if (issaugotas) return issaugotas;
    throw klaida;
  }
}

/**
 * Failai su maiša varde: jei jau turim — atiduodam iš karto.
 *
 * ATSAKYMO NEBELAIKOM, KOL ĮRAŠOM. Anksčiau prieš grąžinant paveikslėlį buvo
 * laukiama, kol jis atsiguls į talpyklą. Vienam failui tai nieko nereiškia, bet
 * dailės failų yra keli tūkstančiai, ir tas laukimas sudėtas kartu tapo
 * matomas: naršyklė gaudavo piešinį vėliau, nei jis jau buvo atkeliavęs.
 */
async function failas(request) {
  const cache = await caches.open(CACHE);
  const issaugotas = await cache.match(request, PAIESKA);
  if (issaugotas) return issaugotas;

  const atsakymas = await fetch(request);
  if (atsakymas && atsakymas.ok) {
    const kopija = atsakymas.clone();
    // Įrašom FONE — atsakymas žaidimui atiduodamas tą pačią akimirką.
    void (async () => {
      try {
        await cache.put(request, kopija);
        await apkarpyk(cache);
      } catch (klaida) {
        // Talpykla pilna ar uždrausta — žaidimui tai nesvarbu, failas jau jo.
      }
    })();
  }
  return atsakymas;
}

/**
 * Žemėlapis: atiduodam iš atminties IŠ KARTO, o naujesnį parsisiunčiam tyliai fone.
 *
 * Šitų failų varduose nėra maišos (`zemelapis/tipai.bin`), tad imti vien iš
 * atminties būtų pavojinga: perpiešus Lietuvą žaidėjas amžinai liktų su senąja.
 * Bet ir laukti tinklo kas kartą negalima — 610 KB kiekvienam atsidarymui.
 * Todėl rodom, ką turim, o kitą kartą jau bus naujesnis.
 */
async function zemelapis(request) {
  const cache = await caches.open(CACHE);
  const issaugotas = await cache.match(request, PAIESKA);
  const siuntimas = fetch(request)
    .then((atsakymas) => {
      if (atsakymas && atsakymas.ok) void cache.put(request, atsakymas.clone());
      return atsakymas;
    })
    .catch(() => null);

  if (issaugotas) {
    void siuntimas;
    return issaugotas;
  }
  const atsakymas = await siuntimas;
  if (atsakymas) return atsakymas;
  // Nėra nei atmintyje, nei tinkle — žaidimas tai atlaiko ir piešia senąjį foną.
  return new Response("", { status: 504 });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  // Tik savo svetainė. Supabase ir bet kas kitas keliauja tiesiai, be mūsų.
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate" || url.pathname.endsWith(".html")) {
    // Atmintyje laikomas TIK žaidimo puslapis. Kiti puslapiai keliauja
    // tiesiai iš tinklo — kitaip jie būtų
    // įrašyti vietoj žaidimo, ir be ryšio atsidarytų ne žaidimas.
    const zaidimas = url.pathname.endsWith("/") || url.pathname.endsWith("/index.html");
    if (!zaidimas) return;
    event.respondWith(puslapis(request));
    return;
  }

  if (url.pathname.includes("/zemelapis/")) {
    event.respondWith(zemelapis(request));
    return;
  }

  if (url.pathname.includes("/assets/") || /\.(png|jpg|jpeg|webp|svg|woff2?)$/.test(url.pathname)) {
    // Pamatę naują dailės versiją, senąją išmetam vienu ypu (žr. isvalykSenaDaile).
    if (arVersijuotas(url.pathname)) {
      const versija = url.searchParams.get("v");
      if (versija && versija !== matytaDailesVersija) {
        event.waitUntil(caches.open(CACHE).then((cache) => isvalykSenaDaile(cache, versija)));
      }
    }
    event.respondWith(failas(request));
  }
});

// Paspaudus pranešimą grįžtam į žaidimą (jei jis kur nors atidarytas).
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const langai = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      for (const langas of langai) {
        if ("focus" in langas) return langas.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("./");
    })()
  );
});
