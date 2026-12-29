/* OPS to ioki CSV, loaded by the bookmark. Reads the OPS day page only; never writes to OPS or ioki. */
(function opsCsv(testOnly) {
  const PLACES = 'deposito_corelli=Deposito_Corelli|casaforte_corsico=Casaforte_Corsico|bastioni-pta-venezia=Bastioni pta Venezia|piazzale-libia=Piazzale Libia|piazza-axum=piazza axum|atlante-charging-fast=ATLANTE CHARGING FAST MECENATE|atlante-charging-fast-city-life=ATLANTE CHARGING FAST CITY LIFE|atlante-charging-station-certosa=ATLANTE CHARGING STATION CERTOSA|casaforte_certosa=Casaforte_Certosa|atlante-charging-station-cascina-gobba-ovest=ATLANTE CHARGING STATION CASCINA GOBBA OVEST|atlante-charging-vimodrone=ATLANTE CHARGING VIMODRONE|atlante-fast-charging-lodi=ATLANTE FAST CHARGING LODI|assago_forum=Assago Forum|piazza-simone-bolivar-8=Piazza Simone Bolivar 8|atlante-charging-cologno=ATLANTE CHARGING COLOGNO|bergamo-bgy=Bergamo BGY|lainate=Lainate|gate_15-san_siro_stadio=GATE 15 - SAN SIRO STADIO|molto_club=Molto club|malpensa_t2=Malpensa T2|linate-partenze_entrata_3=Linate - Partenze Entrata 3|atlante-mxp_t1=Atlante - MXP T1|mxp_arrivi_t1-porta_6=MXP Arrivi t1 - porta 6|piazzale_lodi_milan_mi_italy=Piazzale Lodi, Milan MI, Italy|via_gaudenzio_ferrari_21_21047_saronno_va_italia=Via Gaudenzio Ferrari, 21, 21047 Saronno, VA, Italia|campo_alcione=CAMPO ALCIONE|via_torquato_tasso_25_21052_busto_arsizio_va=Via Torquato Tasso, 25, 21052 Busto Arsizio VA|via_legnanino_21047_saronno_va_italy=Via Legnanino, 21047 Saronno VA, Italy|piazzale_cadorna_20123_milano_milano_mi_italia=Piazzale Cadorna, 20123 Milano, Milano MI, Italia|corso_sempione_164_20025_legnano_mi_italia=Corso Sempione, 164, 20025 Legnano, MI, Italia|piazzale_volontari_liberta_2_21052_busto_arsizio_va_italia=Piazzale Volontari Libertà, 2, 21052 Busto Arsizio, VA, Italia|merate=Merate|via_napo_torriani_18_20124_milan_mi_italy=Via Napo Torriani, 18, 20124 Milan MI, Italy|piazza_pietro_gasparri_11_milano_mi_italia=Piazza Pietro Gasparri, 11, Milano, MI, Italia|via_marcantonio_colonna_24_20149_milano_mi=St louis - Via Marcantonio Colonna, 24, 20149 Milano MI|gruppo_mediaset_corso_europa_48_20093_cologno_monzese_mi_italia=Gruppo Mediaset, Corso Europa, 48, 20093 Cologno Monzese, MI, Italia|via_lorenteggio_41_20146_milano_mi=Via Lorenteggio, 41, 20146 Milano MI|piazza_cinque_giornate_milano_mi=Piazza Cinque Giornate, Milano MI|via_giambellino_10_milano_mi_italia=Via Giambellino, 10, Milano, MI, Italia|largo_greppi_milano_mi_italia=Teatro Piccolo|british_school=British School|canadian=Canadian|world_school=World School|via_savona_50_20144_milano_mi=Via Savona, 50, 20144 Milano MI|via_negroli_6_milano_mi_italia=Via Negroli, 6, Milano, MI, Italia|piazza_della_repubblica_milan_mi_italy=Piazza della Repubblica, Milan MI, Italy|nh_hotel=NH Hotel|via_san_gerolamo_emiliani_1_20135_milano_mi_italy=Via San Gerolamo Emiliani, 1, 20135 Milano MI, Italy|linate_arrivi_porta_6=Linate Arrivi Porta 6|linate_pickup_klm=linate pickup KLM|largo_anselmo_guerrieri_gonzaga_20138_milano_mi=Largo Anselmo Guerrieri Gonzaga, 20138 Milano MI|via_leone_tolstoj=Manenti|strada_2=Strada 2 Assago|via_montello_165_seregno=Via Montello 165 Seregno|largo_metropolitana_rho_fiera_milano=Largo Metropolitana RHO FIERA MILANO|via_lorenzo_perosi_30_20862_arcore_mb_italia=Via Lorenzo Perosi, 30, 20862 Arcore MB, Italia|via_lattanzio_58_20137_milano_mi_italian_republic=Via Lattanzio, 58, 20137 Milano MI, Italian Republic|via_angelo_inganni_9_milano_mi_italia=Via Angelo Inganni, 9, Milano, MI, Italia|via_giovanni_boccaccio_95=Via Giovanni Boccaccio 95|viale_fulvio_testi_132_20092_cinisello_balsamo_mi=Viale Fulvio Testi, 132, 20092 Cinisello Balsamo MI|via_desenzano_20146_milan_mi_italy=Via Desenzano, 20146 Milan MI, Italy|noir-lissone=Noir - Lissone|oratorio_sant_ambrogio_mariano_comense=Oratorio Sant\'Ambrogio, Mariano Comense|via_dei_cavalieri_del_santo_sepolcro_10_milano_mi_italia=Via dei Cavalieri del Santo Sepolcro, 10, Milano, MI, Italia|villa_scheibler_simonetta_viale_felice_scheibler_1_20017_rho_mi_italia=Villa Scheibler Simonetta, Viale Felice Scheibler, 1, 20017 Rho, MI, Italia|p_za_risorgimento_7_20129_milano_mi_italia=P.za Risorgimento, 7, 20129 Milano, MI, Italia|via_annibale_caretta_20131_milan_mi_italy=Via Annibale Caretta, 20131 Milan MI, Italy|piazza_della_conciliazione_5_milano_mi_italia=Piazza della Conciliazione, 5, Milano, MI, Italia|new_linate_parking-forlanini=new linate parking - forlanini|istituto_zaccaria=Istituto Zaccaria - commenda|via_giordano_rota_milano_mi_italia=Via Giordano Rota, Milano, MI, Italia|via_ripamonti_133_milano_mi_italia=Via Ripamonti, 133, Milano, MI, Italia|via_fiume_2_baranzate_mi_italia=Via Fiume, 2, Baranzate, MI, Italia|eni_station_lambrate=Eni Station Lambrate|eni_station_via_gallarate=Eni Station Via Gallarate|eni_station_via_antonini=Eni Station Via Antonini|eni_station_linate=Eni Station Linate|eni_station_primaticcio=Eni Station Primaticcio|eni_station_murat=Eni Station Murat|eni_station_barona=Eni Station Barona|eni_station_piazzale_lotto=Eni Station Piazzale Lotto|atlante_stezzano=Atlante Stezzano|via_passo_sella=Via Passo Sella|via_roberto_sarfatti_25_20136_milano_mi=Via Roberto Sarfatti, 25, 20136 Milano MI|via_camillo_torres_38_saronno=Via Camillo Torres 38 Saronno|via_perin_del_vaga_8=Via Perin del Vaga 8|via_giacomo_matteotti_9_sovico=Via Giacomo Matteotti 9 Sovico|via_rovello_16_milano=Via Rovello 16 Milano|via_giovanni_bovio_6=Via Giovanni Bovio 6|via_xxv_aprile_49_51_20091_bresso_mi_italia=Via XXV Aprile, 49/51, 20091 Bresso MI, Italia|viale_san_michele_del_carso_10=Viale San Michele del Carso, 10|viale_papiniano_31=Viale Papiniano 31|mc_service=MC Service|via_lecco_154_20900_monza_mb_italia=Via Lecco, 154, 20900 Monza MB, Italia|viale_elvezia_4_20154_milano_mi_italia=Viale Elvezia, 4, 20154 Milano MI, Italia|via_della_moscova_47_20121_milano_mi_italia=Via della Moscova, 47, 20121 Milano MI, Italia|via_sant_ambrogio_35_22066_mariano_comense_co=Via Sant\' Ambrogio, 35, 22066 Mariano Comense CO|via_davide_guarenti_17_20851_lissone_mb_italia=Via Davide Guarenti, 17, 20851 Lissone MB, Italia|meraviglia=Via Meravigli, 9, 20123 Milan MI, Italy|ficus-giussano=FICUS - Giussano|viale_edison_18_sesto=Viale Edison 18, Sesto|via_milano_5_sesto=Via Milano 5, Sesto|piazza_sempione_1_20121_milano_mi_italy=Piazza Sempione, 1, 20121 Milano MI, Italy|via_amilcare_ponchielli_42_20833_giussano_mb_italy=Via Amilcare Ponchielli, 42, 20833 Giussano MB, Italy|autogrill_villoresi_est=Autogrill Villoresi Est|via_giovanni_bellezza_16a=Via Giovanni Bellezza 16A|base_milano=Base Milano|madison=Madison|best_western=Best Western|viale_toscana_31=Viale Toscana|via_giacomo_watt=Via Giacomo Watt|via_lorenteggio_278=Via Lorenteggio|viale_aretusa_37=Viale Aretusa 37|piazza_san_luigi_1=Piazza san Luigi 1|via_angelo_inganni_9=Via Angelo Inganni 9|corso_sempione_55=Corso Sempione 55|via_valenza_14=Via Valenza 14|nyx_club=NYX Club|residence_fraschini=Residence Fraschini|piazza_tina_modotti=Piazza Tina Modotti|viale_edoardo_jenner_73=Viale Edoardo Jenner 73|via_melegnano_6=Via Melegnano 6|piazza_della_scala_6=Piazza della Scala 6|via_giovannino_de_grassi_11=Via Giovannino De Grassi 11|via_piero_della_francesca_68=Via Piero della Francesca 68|via_federico_de_roberto=Via Federico De Roberto|hydra_club-via_maestri_comacini_16_22072_cermenate_co=Hydra Club - Via Maestri Comacini, 16, 22072 Cermenate CO|cologno_car=Cologno Car|balera_dell_ortica=Balera dell\'Ortica|sede_haleon=Sede Haleon|via_ferrante_aporti_1b_milano_mi_italia=Via Ferrante Aporti, 1b, Milano, MI, Italia|affori_fn_milano=Affori fn milano|via_carlo_bellerio_30=Via Carlo Bellerio, 30|via_delilla_don_luigi_11=Via Delilla Don Luigi 11|viale_emilia_43_cologno=Viale Emilia 43, Cologno|via_delle_genziane_20_rozzano=Via Delle Genziane 20, Rozzano|settima_strada_segrate=Settima Strada, Segrate|via_de_gasperi_35_agrate_b=Via De Gasperi 35, Agrate B|bobino-porta_genova=Bobino - Porta Genova|via_anfossi_36=Via Anfossi 36|via_trieste_2_peschiera=Via Trieste 2, Peschiera|teatro_arcimboldi=Teatro Arcimboldi|via_taverna_2=Via Taverna 2|piazza_4_novembre_25=Piazza 4 Novembre 25|viale_renato_serra_52=Viale Renato Serra 52|corso_sempione_160=Corso Sempione 160|via_per_bresso_236_20092_cinisello_balsamo_mi_italia=Via per Bresso, 236, 20092 Cinisello Balsamo MI, Italia|via_giuseppe_parini_9_milano_mi_italia=Via Giuseppe Parini, 9, Milano, MI, Italia|via_oxilia=Via Oxilia|via_brescia_20_cernusco_sul_naviglio_mi_italia=Via Brescia, 20, Cernusco sul Naviglio, MI, Italia|via_morimondo_26_milano_mi_italia=Via Morimondo, 26, Milano, MI, Italia|via_gallura_8=Via Gallura 8|via_s_francesco_13_22066_mariano_comense_co_italia=Via S. Francesco, 13, 22066 Mariano Comense CO, Italia|via_della_repubblica_49=Via della Repubblica 49|via_carlo_pisacane_40=Via Carlo Pisacane 40|via_konrad_adenauer_3=Via Konrad Adenauer 3|via_montegani_7=Via Montegani 7|p_za_ventiquattro_maggio_12_20100_milano_mi_italia=P.za Ventiquattro Maggio, 12, 20100 Milano, MI, Italia|via_amadeo_78=Via Amadeo 78|via_montebello_27=Via Montebello 27|via_panzini_16=Via Panzini 16|via_ozanam_10=Via Ozanam 10|piazzale_lagosta_7_milano_mi_italia=Piazzale Lagosta, 7, Milano, MI, Italia|via_monte_rosa_91_milano_mi_italia=Via Monte Rosa, 91, Milano, MI, Italia|via_ernesto_calindri=Via Ernesto Calindri|keos=Keos|via_gorizia_limbiate=Via Gorizia 17 Limbiate|via_cassinis_77=Via Cassinis 77'.split('|').map(x => { const i = x.indexOf('='); return { slug: x.slice(0, i), name: x.slice(i + 1).trim().replace(/^ATLANTE (?:FAST )?CHARGING (?:STATION |FAST )?/, 'Atlante ') }; });
  PLACES.push({ slug: 'ST:WM2529', name: 'Viale Ungheria - Unipol Dome (station)' });
  const VANS = 'GW472XH GW513TR GW575TR GW576TR GW577TR GW584TR GW585TR GW586TR GW587TR GW588TR GW589TR GW590TR GW591TR GW592TR GW593TR HA949HE HG240AC'.split(' ');
  const CONFIGS = [['standardareanew-airports', 'Standard Area new - Airports'], ['standardareanew', 'Standard Area new'], ['standardareanew-milanoonly', 'Standard Area new_Milano only'],
    ['standardareanew-airports-eventisansiro', 'Standard Area new - Airports - Eventi San Siro'], ['standardareanew-airports-eventilamaura', 'Standard Area new - Airports - Eventi La Maura']];
  const MIN_FREE = 90;      // OPS itself only counts free stretches of 90 minutes or more as pooling
  const GAP = 10;           // least minutes kept free after a service ends and before one begins, when the time is worked out
  const KLM_BACK = 95;      // KLM Rientro: from the 22:55 pickup to pooling again at 00:30

  // ---------- places ----------
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const ALIAS = [
    [/corelli 4[02]\b/, 'deposito_corelli'], [/giovanni gentile 21\b/, 'atlante-charging-station-certosa'],
    [/atlante.*berengario/, 'atlante-charging-fast-city-life'], [/atlante.*piazzale lodi/, 'atlante-fast-charging-lodi'],
    [/viale ungheria 19\b/, 'ST:WM2529'], [/linate parking.*forlanini/, 'new_linate_parking-forlanini'],
    [/linate arrivi/, 'linate_arrivi_porta_6'], [/linate partenze/, 'linate-partenze_entrata_3'],
    [/nh collection milano touring/, 'nh_hotel'], [/via della commenda [57]\b/, 'istituto_zaccaria'],
    [/konrad adenauer 3\b/, 'via_konrad_adenauer_3'], [/boccaccio.*trezzano/, 'via_giovanni_boccaccio_95'],
    [/busto fagnano 46\b/, 'via_torquato_tasso_25_21052_busto_arsizio_va'], [/residence fraschini/, 'residence_fraschini'],
    [/^keos/, 'keos'], [/malpensa terminal 1\b/, 'mxp_arrivi_t1-porta_6'], [/malpensa terminal 2\b/, 'malpensa_t2'],
    [/bergamo airport/, 'bergamo-bgy'], [/assago strada 2\b|strada 3 b5.*assago|^45 4008\d* 9 147/, 'strada_2'], [/alcione.*olivieri/, 'campo_alcione']
  ];
  const TYPES = 'via|viale|piazza|piazzale|corso|largo';
  const streetKey = s => { const m = norm(s).match(new RegExp('\\b(' + TYPES + ') ((?:[a-z]+ )*?)([a-z]+) (\\d{1,3})(?: [a-z])?\\b')); return m ? m[1] + ' ' + m[3] + ' ' + m[4] : null; };
  const byStreet = {}; PLACES.forEach(p => { const k = streetKey(p.name); if (k && !byStreet[k]) byStreet[k] = p.slug; });
  const slugs = new Set(PLACES.map(p => p.slug));
  const store = { get() { try { return JSON.parse(localStorage.getItem('wayla_csv_places') || '{}'); } catch (e) { return {}; } }, set(v) { try { localStorage.setItem('wayla_csv_places', JSON.stringify(v)); } catch (e) { } } };
  const place = addr => {
    const n = norm(addr); if (!n) return '';
    const own = testOnly ? null : store.get()[n]; if (own && slugs.has(own)) return own;
    for (const [re, s] of ALIAS) if (re.test(n)) return s;
    return byStreet[streetKey(addr)] || '';
  };
  const nameOf = s => (PLACES.find(p => p.slug === s) || {}).name || '';

  // ---------- time (OPS "abs" = minutes, local time) ----------
  const up = a => Math.ceil(a / 5) * 5, down = a => Math.floor(a / 5) * 5;
  const iso = a => new Date(a * 6e4).toISOString().slice(0, 19), hm = a => iso(a).slice(11, 16);
  const dayAbs = d => Date.parse(d + 'T00:00:00Z') / 6e4;
  const cut = (list, holes) => holes.reduce((l, h) => l.flatMap(x => h.end <= x.start || h.start >= x.end ? [x] : [{ start: x.start, end: Math.min(x.end, h.start) }, { start: Math.max(x.start, h.end), end: x.end }].filter(y => y.end > y.start)), list);
  const union = l => l.sort((a, b) => a.start - b.start).reduce((o, x) => { const p = o[o.length - 1]; if (p && x.start <= p.end) p.end = Math.max(p.end, x.end); else o.push({ start: x.start, end: x.end }); return o; }, []);

  // ---------- one OPS day -> blocks ----------
  function build(data) {
    const plate = {}; data.vehicles.forEach(v => plate[v.id] = v.plate);
    const rows = [], notes = [], drafts = new Set();
    for (const s of data.shifts.filter(x => x.date === data.date)) {
      const at = (t, min) => { const [h, m] = t.split(':').map(Number); let a = dayAbs(s.date) + h * 60 + m; if (a < s.presentazioneAbs) a += 1440; return { start: a, end: a + min }; };
      const who = s.driverName;
      const breaks = (s.breaks || []).map(b => ({ kind: 'break', ...at(b.start, b.minutes), from: b.luogo, to: b.luogo }));
      const acts = s.attivita || [];
      const isPool = a => /pooling/i.test(a.nome);
      const others = acts.filter(a => !isPool(a)).map(a => ({ kind: 'job', name: a.nome, ...at(a.start, a.minutes), from: a.luogo, to: a.luogo }));
      const jobs = data.runs.filter(r => r.serviceKind !== 'activity' && r.startAbs != null && ((r.shiftIds || []).length ? r.shiftIds.includes(s.id) : (r.driverIds || []).includes(s.driverId) && r.startAbs < s.endAbs && r.endAbs > s.startAbs)).map(r => {
        const klm = /klm/i.test(r.name), back = klm && /rientro/i.test(r.name), out = klm && /andata/i.test(r.name);
        const j = { kind: 'job', name: r.name.trim(), start: r.startAbs, end: r.endAbs, from: r.from, to: r.to, back, plate: plate[(r.mezziAssegnati || {})[s.driverId]] };
        if (j.end == null || j.end < j.start) { notes.push(`${who}: "${j.name}" has no end time in OPS. Check the block after it.`); j.end = s.endAbs; }
        // KLM Andata: pooling stops when the van must leave (about 04:40)
        if (out && r.depotDepartureBy) { let d = dayAbs(iso(j.start).slice(0, 10)) + +r.depotDepartureBy.slice(0, 2) * 60 + +r.depotDepartureBy.slice(3); if (d > j.start) d -= 1440; j.start = d; j.leave = true; }
        // Unipol Andata: the driver is free again back at New Linate Parking
        if (/unipol/i.test(r.name) && /andata/i.test(r.name)) j.to = r.from;
        return j;
      }).concat(others).sort((a, b) => a.start - b.start);
      const removed = (s.poolingTolti || []).map(p => at(p.start, p.minutes));
      const explicit = acts.filter(isPool).map(a => at(a.start, a.minutes));

      // pooling time = the "Pooling ioki" bars on the OPS page: the ones written by hand, as they are,
      // plus the ones OPS draws itself, which already leave time to travel from and to services
      const events = [...jobs, ...breaks].sort((a, b) => a.start - b.start), busyT = [...jobs, ...breaks];
      const edges = new Set(explicit.flatMap(e => ['s' + e.start, 'e' + e.end]));
      let pool = cut(union(explicit.map(e => ({ ...e }))), busyT).map(p => ({ ...p, okS: edges.has('s' + p.start), okE: edges.has('e' + p.end) })), small = [];
      if (s.poolingDaPiano) {
        const free = cut([{ start: s.startAbs, end: s.endAbs }], [...busyT, ...explicit, ...removed]);
        const drawn = data.drawn ? (data.drawn[s.id] || []).map(d => ({ start: d.start, end: d.end })) : free.filter(f => f.end - f.start >= MIN_FREE);
        pool.push(...cut(drawn, [...busyT, ...explicit]));
        small = free.filter(f => f.end - f.start >= 45 && !drawn.some(d => d.start < f.end && f.start < d.end));
      }
      const blocked = (a, b) => removed.some(x => x.start < b && a < x.end);
      pool = pool.map(p => {
        let { start, end } = p;
        const prev = events.filter(e => e.end <= start).pop(), next = events.find(e => e.start >= end);
        if (!p.okS) {
          // OPS also takes off the trip from a break or from the start of the shift: ioki plans that itself
          const from = !prev ? s.startAbs : prev.kind === 'break' ? prev.end : null;
          if (from !== null) { if (start - from <= 60 && !blocked(from, start)) start = from; } else if (!prev.back) start = Math.max(start, prev.end + GAP);
        }
        if (!p.okE) {
          const to = !next ? s.endAbs : next.kind === 'break' || next.back ? next.start : null;
          if (to !== null) { if (to - end <= 60 && !blocked(end, to)) end = to; } else if (!next.leave) end = Math.min(end, next.start - GAP);
        }
        return { start, end };
      }).filter(p => p.end > p.start);
      pool = cut(union(pool), busyT);
      const swaps = (s.cambiMezzo || []).map(c => ({ at: c.fromAbs, id: c.vehicleId })).sort((a, b) => a.at - b.at);
      swaps.forEach(c => { pool = pool.flatMap(p => p.start < c.at && p.end > c.at ? [{ start: p.start, end: c.at }, { start: c.at, end: p.end }] : [p]); });
      pool = pool.map(p => ({ start: up(p.start), end: down(p.end) })).filter(p => p.end > p.start).sort((a, b) => a.start - b.start);
      if (!pool.length) continue;
      const van = t => plate[swaps.reduce((v, c) => c.at <= t ? c.id : v, s.vehicleId)] || '';

      // join stretches: a break in between is a pause; a private service splits the block; KLM Rientro uses pauses
      const blocks = [];
      for (const p of pool) {
        const b = blocks[blocks.length - 1], v = van(p.start);
        if (b) {
          const gap = events.filter(e => e.end > b.end && e.start < p.start);
          const klm = gap.find(e => e.back), only = gap.every(e => e.kind === 'break' || e.back);
          const busy = gap.reduce((n, e) => n + Math.min(e.end, p.start) - Math.max(e.start, b.end), 0);
          if (b.van === v && gap.length && only && (klm || p.start - b.end - busy < 15 || (s.poolingDaPiano && !removed.some(x => x.end > b.end && x.start < p.start)))) {
            const pauses = gap.filter(e => e.kind === 'break').map(e => ({ start: down(e.start), end: up(e.end), addr: e.from, at: place(e.from) }));
            let resume = p.start;
            if (klm) {
              let until = klm.start + KLM_BACK;
              const next = breaks.filter(x => x.start >= klm.end && x.start <= until + 30).sort((x, y) => x.start - y.start)[0];
              if (next) until = next.start;
              pauses.push({ start: down(klm.start), end: down(klm.start) + 10, at: 'linate_pickup_klm' }, { start: down(klm.start) + 10, end: up(until), at: 'nh_hotel' });
              resume = Math.max(p.start, up(until));
            }
            if (p.end - resume > 30) { b.pauses.push(...pauses.sort((x, y) => x.start - y.start)); b.end = p.end; b.klm = b.klm || !!klm; continue; }
            if (klm) continue; // nothing useful left after KLM
          }
        }
        const prevKlm = events.filter(e => e.back && e.end <= p.start).pop();
        const start = prevKlm && p.start < prevKlm.start + KLM_BACK ? up(prevKlm.start + KLM_BACK) : p.start;
        if (p.end - start > 30 || !prevKlm) blocks.push({ van: v, start, end: p.end, pauses: [], afterKlm: start !== p.start });
      }
      small.filter(f => !blocks.some(b => b.start <= f.start && b.end >= f.end)).forEach(f => notes.push(`${who}: ${hm(f.start)}–${hm(f.end)} is free, but OPS shows no pooling there. Not exported.`));
      for (const b of blocks) {
        const prev = events.filter(e => e.end <= b.start + 4).pop(), next = events.find(e => e.start >= b.end - 4);
        const fromAddr = (prev && prev.to) || s.meetingPoint, toAddr = (next && next.from) || s.meetingPoint;
        const row = { on: true, driver: who, van: b.van, start: b.start, end: b.end, fromAddr, toAddr,
          from: prev && prev.back ? 'nh_hotel' : place(fromAddr), to: next && next.back ? 'linate_pickup_klm' : place(toAddr), pauses: b.pauses, warn: [] };
        if (!row.van) row.warn.push('no van in OPS');
        else if (!VANS.includes(row.van)) row.warn.push('this van is not in ioki');
        if (row.warn.length) row.on = false;
        if (s.bozza) drafts.add(s.id);
        const other = jobs.find(j => j.plate && j.plate !== row.van && j.start >= b.start && j.start <= b.end + 60);
        if (other) row.warn.push(`"${other.name}" is assigned to ${other.plate}`);
        rows.push(row);
      }
    }
    rows.sort((a, b) => a.start - b.start || (a.van < b.van ? -1 : 1));
    const open = data.runs.filter(r => r.date === data.date && r.serviceKind !== 'activity' && !(r.driverIds || []).length);
    if (open.length) notes.unshift(`${open.length} service${open.length > 1 ? 's have' : ' has'} no driver yet. Giving one to a driver changes their pooling, so export again afterwards.`);
    if (drafts.size) notes.unshift(`${drafts.size} shift${drafts.size > 1 ? 's are' : ' is'} still a draft in OPS, so the plan may change.`);
    if (!data.drawn && data.shifts.some(s => s.date === data.date && s.poolingDaPiano)) notes.unshift("The pooling bars on the OPS page couldn't be read, so times were worked out from the shifts instead. Check them against OPS.");
    if (data.measuring) notes.unshift('OPS is still measuring travel times. Wait until it finishes, then click "Read OPS again".');
    return { date: data.date, rows, notes };
  }
  const defaults = date => ({ startBuf: date <= '2027-01-07' ? 0 : 10, endBuf: 30, config: CONFIGS[0][0], state: 'bookable' });
  const STATES = [['bookable', 'Bookable'], ['manual_planning', 'Manual'], ['draft', 'Draft']];
  const TOP = { startBuf: 'sb', endBuf: 'eb', config: 'cfg', state: 'state' }; // top bar setting -> the same setting on each block
  const fill = (rows, o) => rows.forEach(r => { for (const k in TOP) r[TOP[k]] = o[k]; });

  function check(rows, o) {
    rows.forEach(r => {
      r.err = [];
      if (!VANS.includes(r.van)) r.err.push('no valid van');
      if (!(r.end > r.start)) r.err.push('ends before it starts');
      else if (r.end - r.start <= r.eb + r.sb) r.err.push('too short: no time left to book once the buffers are taken off');
      if (r.pauses.some(p => !(p.end > p.start) || p.start < r.start || p.end > r.end)) r.err.push('a break is outside the block');
      const marks = [r.start, ...r.pauses.slice().sort((a, b) => a.start - b.start).flatMap(p => [p.start, p.end]), r.end];
      const long = Math.max(...marks.filter((_, i) => i % 2 === 0).map((m, i) => marks[i * 2 + 1] - m));
      r.tip = long > 300 ? [`${Math.floor(long / 60)}h${String(long % 60).padStart(2, '0')} without a break`] : [];
      const c = rows.find(x => x !== r && x.on && r.on && x.van === r.van && x.start < r.end && r.start < x.end);
      if (c) r.err.push(`overlaps ${c.driver}'s block on the same van`);
      r.miss = [!r.from && ['start', r.fromAddr], !r.to && ['end', r.toAddr], ...r.pauses.map((p, i) => !p.at && p.addr && ['break ' + (i + 1), p.addr])].filter(Boolean);
    });
  }
  function csv(rows, o) {
    const use = rows.filter(r => r.on), n = Math.max(0, ...use.map(r => r.pauses.length));
    const st = s => s.startsWith('ST:') ? s.slice(3) : '', pl = s => s.startsWith('ST:') ? '' : s;
    const cols = [['V_LICENSE_PLATE', r => r.van], ['T_START', r => iso(r.start)], ['T_END', r => iso(r.end)]];
    if (use.some(r => r.sb)) cols.push(['T_SERVICE_START', r => iso(r.start + r.sb)]);
    if (use.some(r => r.eb)) cols.push(['T_SERVICE_END', r => iso(r.end - r.eb)]);
    cols.push(['T_BOOKING_MODE', () => 'always'], ['T_CONFIG', r => r.cfg], ['T_START_PLACE', r => pl(r.from)], ['T_END_PLACE', r => pl(r.to)]);
    if (use.some(r => st(r.from))) cols.push(['T_START_STATION_EXT_ID', r => st(r.from)]);
    if (use.some(r => st(r.to))) cols.push(['T_END_STATION_EXT_ID', r => st(r.to)]);
    cols.push(['T_STATE', r => r.state], ['T_REPOSITIONING_STRATEGY', () => 'no_repositioning']);
    for (let i = 0; i < n; i++) cols.push([`P${i + 1}_START`, r => r.pauses[i] ? iso(r.pauses[i].start) : ''], [`P${i + 1}_END`, r => r.pauses[i] ? iso(r.pauses[i].end) : ''],
      [`P${i + 1}_PLACE`, r => r.pauses[i] ? pl(r.pauses[i].at) || 'none' : ''], [`P${i + 1}_PRESERVE_DURATION`, r => r.pauses[i] ? 'true' : '']);
    return [cols.map(c => c[0]), ...use.map(r => cols.map(c => c[1](r)))].map(l => l.join(';')).join('\n') + '\n';
  }
  if (testOnly) return { build, check, csv, defaults, fill, iso, hm, place };

  // ---------- read the day the OPS page has loaded ----------
  function readDay() {
    const el = [document.querySelector('main'), document.body, ...document.querySelectorAll('body *')].find(e => e && Object.keys(e).some(k => k.startsWith('__reactFiber')));
    if (!el) return null;
    let f = el[Object.keys(el).find(k => k.startsWith('__reactFiber'))]; while (f.return) f = f.return;
    if (f.stateNode && f.stateNode.current) f = f.stateNode.current;
    const found = {}, drawn = {}, st = [f]; let bars = false;
    const isBars = c => c && Object.prototype.toString.call(c) === '[object Map]' && c.size && [...c.values()].every(Array.isArray) && [...c.values()].some(v => v[0] && 'uscitaAbs' in v[0] && 'minutes' in v[0]);
    const ok = c => c && typeof c === 'object' && typeof c.date === 'string' && Array.isArray(c.shifts) && Array.isArray(c.runs) && Array.isArray(c.vehicles);
    while (st.length) { const x = st.pop(); let h = x.memoizedState, i = 0; while (h && typeof h === 'object' && 'next' in h && i++ < 200) { const v = h.memoizedState; for (const c of [v, Array.isArray(v) ? v[0] : null]) if (ok(c)) found[c.date] = c; else if (isBars(c)) { bars = true; c.forEach((v, k) => drawn[k] = v); } h = h.next; } if (x.sibling) st.push(x.sibling); if (x.child) st.push(x.child); }
    const want = new URLSearchParams(location.search).get('d'), all = Object.keys(found);
    const day = found[want] || (all.length === 1 && !want ? found[all[0]] : null);
    return day && { ...day, drawn: bars ? drawn : null, measuring: /Misura in corso/.test(document.body.innerText) };
  }

  // ---------- panel ----------
  if (!/\/admin\/planning\/giorno/.test(location.pathname)) { alert('Open "Planning giornaliero" in OPS on the day you want, then click the bookmark again.'); return; }
  const old = document.getElementById('ops-csv'); if (old) old.remove();
  const host = document.createElement('div'); host.id = 'ops-csv'; host.style.cssText = 'position:fixed;inset:0;z-index:2147483000'; document.body.appendChild(host);
  const root = host.attachShadow({ mode: 'open' }), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let R = null, O = null;
  const CSS = `:host{all:initial}*{box-sizing:border-box;font-family:system-ui,Segoe UI,sans-serif}.bg{position:absolute;inset:0;background:#0b1220aa;padding:20px;display:flex}
.box{background:#fff;color:#14213d;border-radius:12px;margin:auto;width:min(1420px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;font-size:13px}
header,footer{padding:12px 18px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;border-bottom:1px solid #dde3ee}footer{border:0;border-top:1px solid #dde3ee}
h1{font-size:17px;margin:0}.grow{flex:1}.main{overflow:auto;padding:0 18px 12px}label{display:inline-flex;gap:6px;align-items:center;color:#46536b}
input,select{font-size:13px;padding:4px 6px;border:1px solid #c3ccdb;border-radius:6px;background:#fff;color:#14213d}input[type=number]{width:62px}td input[type=number]{width:52px}input[type=time]{width:88px}input.pl{width:160px;text-overflow:ellipsis}
input.bad{border-color:#c62828;background:#fdecec}button{font-size:13px;padding:7px 13px;border-radius:7px;border:1px solid #c3ccdb;background:#fff;color:#14213d;cursor:pointer}button.go{background:#1746a2;border-color:#1746a2;color:#fff;font-weight:600}button:disabled{opacity:.45;cursor:default}
table{border-collapse:collapse;width:100%}th{position:sticky;top:0;background:#fff;text-align:left;color:#46536b;font-weight:600;padding:9px 8px 7px;border-bottom:1px solid #dde3ee;z-index:1}td{padding:7px 8px;border-bottom:1px solid #edf0f6;vertical-align:top}tr.off td{opacity:.45}
.p2{margin-bottom:4px}.sc{display:block;width:165px;margin-bottom:4px;text-overflow:ellipsis}.p{display:flex;gap:5px;align-items:center;margin-bottom:4px}.e{color:#b3261e;margin-top:3px}.w{color:#8a5300;margin-top:3px}.notes{margin:12px 0 0;padding-left:18px;color:#46536b}.notes li{margin:3px 0}.sum{color:#46536b}`;
  const all = k => R.rows.every(r => r[k] === R.rows[0][k]) ? (R.rows[0] || {})[k] : '';
  const time = (r, k, v) => `<input type="time" step="300" data-k="${k}" value="${hm(v)}">`;
  const pin = (k, slug, addr) => `<input class="pl ${slug || (k === 'pp' && !addr) ? '' : 'bad'}" list="ops-csv-pl" data-k="${k}" value="${esc(nameOf(slug))}" placeholder="${k === 'pp' && !addr ? 'no place in OPS' : 'choose an ioki place'}" title="${esc(nameOf(slug))}&#10;OPS: ${esc(addr || 'no address')}">${slug || (k === 'pp' && !addr) ? '' : `<div class="e">OPS: ${esc(addr || 'no place')}</div>`}`;
  const SHORT = CONFIGS.map(([s, n]) => [s, n.replace(/^Standard Area new( - |_)?/, '').replace(' - Eventi ', ': ') || 'Standard Area new']); // the rows are narrow, so only the part that differs
  const opts = (list, v) => (v ? '' : '<option value="" selected disabled>mixed</option>') + list.map(c => `<option value="${c[0]}" ${c[0] === v ? 'selected' : ''}>${c[1]}</option>`).join('');
  function draw() {
    const sc = root.querySelector('.main'), top = sc ? sc.scrollTop : 0;
    check(R.rows, O);
    const use = R.rows.filter(r => r.on), errs = use.filter(r => r.err.length).length, miss = use.filter(r => r.miss.length).length;
    root.innerHTML = `<style>${CSS}</style><datalist id="ops-csv-pl">${PLACES.map(p => `<option value="${esc(p.name)}">`).join('')}</datalist><div class="bg"><div class="box" role="dialog" aria-label="Export to ioki">
<header><h1>Export to ioki: ${new Date(R.date + 'T12:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h1><span class="sum">v4</span><span class="grow"></span>
<label>Start buffer <input type="number" min="0" step="5" data-o="startBuf" placeholder="mixed" title="Changes every block" value="${R.rows.length ? all('sb') : O.startBuf}"> min</label><label>End buffer <input type="number" min="0" step="5" data-o="endBuf" placeholder="mixed" title="Changes every block" value="${R.rows.length ? all('eb') : O.endBuf}"> min</label>
<label>Configuration <select data-o="config" title="Changes every block">${opts(CONFIGS, R.rows.length ? all('cfg') : O.config)}</select></label>
<label>Status <select data-o="state" title="Changes every block">${opts(STATES, R.rows.length ? all('state') : O.state)}</select></label></header>
<div class="main"><table><thead><tr><th><input type="checkbox" data-all aria-label="Select all" ${use.length === R.rows.length ? 'checked' : ''}></th><th>Driver</th><th>Van</th><th>Start</th><th>End</th><th>Start buffer</th><th>End buffer</th><th>Status and configuration</th><th>Start and end place</th><th>Breaks</th></tr></thead><tbody>
${R.rows.map((r, i) => `<tr data-i="${i}" class="${r.on ? '' : 'off'}"><td><input type="checkbox" data-k="on" aria-label="Export this block" ${r.on ? 'checked' : ''}></td><td>${esc(r.driver)}${(r.on ? r.err : []).map(e => `<div class="e">${esc(e)}</div>`).join('')}${[...r.warn, ...r.tip].map(e => `<div class="w">${esc(e)}</div>`).join('')}</td>
<td><select data-k="van"><option></option>${VANS.map(v => `<option ${v === r.van ? 'selected' : ''}>${v}</option>`).join('')}</select></td><td>${time(r, 'start', r.start)}</td><td>${time(r, 'end', r.end)}</td><td><input type="number" min="0" step="5" data-k="sb" aria-label="Start buffer, minutes" value="${r.sb}"></td><td><input type="number" min="0" step="5" data-k="eb" aria-label="End buffer, minutes" value="${r.eb}"></td><td><select class="sc" data-k="state" aria-label="Status">${opts(STATES, r.state)}</select><select class="sc" data-k="cfg" aria-label="Matching configuration" title="${esc((CONFIGS.find(c => c[0] === r.cfg) || [])[1])}">${opts(SHORT, r.cfg)}</select></td><td><div class="p2">${pin('from', r.from, r.fromAddr)}</div><div class="p2">${pin('to', r.to, r.toAddr)}</div></td>
<td>${r.pauses.map((p, j) => `<div class="p" data-p="${j}">${time(r, 'ps', p.start)}–${time(r, 'pe', p.end)}<div>${pin('pp', p.at, p.addr)}</div><button data-del title="Remove this break" aria-label="Remove this break">×</button></div>`).join('')}</td></tr>`).join('')}</tbody></table>
${R.rows.length ? '' : '<p>OPS has no pooling on this day.</p>'}${R.notes.length ? `<ul class="notes">${R.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div>
<footer><span class="sum">${use.length} of ${R.rows.length} blocks selected.${errs ? ` <span class="e">${errs} to fix or untick first.</span>` : ''}${miss ? ` <span class="e">${miss} with a missing place: ioki will use Deposito_Corelli (or no place, for a break).</span>` : ''}</span><span class="grow"></span><button data-a="reload">Read OPS again</button><button data-a="close">Close</button><button class="go" data-a="save" ${use.length && !errs ? '' : 'disabled'}>Download CSV</button></footer></div></div>`;
    root.querySelector('.main').scrollTop = top;
  }
  function load() {
    const d = readDay();
    if (!d) { alert('The day is still loading, or OPS has changed how it stores it. Wait a few seconds and try again.'); if (!R) host.remove(); return; }
    R = build(d); O = O && O.date === d.date ? O : { ...defaults(d.date), date: d.date }; fill(R.rows, O); draw();
  }
  const near = (v, ref) => { const [h, m] = v.split(':').map(Number), a = dayAbs(R.date) + h * 60 + m; return h * 60 + m < 360 && ref >= dayAbs(R.date) + 720 ? a + 1440 : a; };
  root.addEventListener('change', ev => {
    const t = ev.target;
    if ('all' in t.dataset) R.rows.forEach(r => r.on = t.checked);
    else if (t.dataset.o) { const o = t.dataset.o; O[o] = t.type === 'number' ? Math.max(0, +t.value || 0) : t.value; R.rows.forEach(r => r[TOP[o]] = O[o]); }
    else {
      const r = R.rows[+t.closest('tr').dataset.i], k = t.dataset.k, pe = t.closest('[data-p]'), p = pe && r.pauses[+pe.dataset.p];
      if (k === 'on') r.on = t.checked; else if (k === 'van' || k === 'cfg' || k === 'state') r[k] = t.value; else if (k === 'sb' || k === 'eb') r[k] = Math.max(0, +t.value || 0);
      else if (k === 'start' || k === 'end') { if (t.value) r[k] = near(t.value, k === 'start' ? r.start : Math.max(r.start, r.end)); }
      else if (k === 'ps' || k === 'pe') { if (t.value) p[k === 'ps' ? 'start' : 'end'] = near(t.value, r.start); }
      else {
        const hit = PLACES.find(x => x.name === t.value.trim() || x.slug === t.value.trim()), slug = hit ? hit.slug : '', addr = k === 'pp' ? p.addr : r[k + 'Addr'];
        if (k === 'pp') p.at = slug; else r[k] = slug;
        if (slug && addr && !place(addr)) { const s = store.get(); s[norm(addr)] = slug; store.set(s); } // remember only addresses the tool didn't know
      }
    }
    draw();
  });
  root.addEventListener('click', ev => {
    if (ev.target.dataset && 'del' in ev.target.dataset) { const r = R.rows[+ev.target.closest('tr').dataset.i]; r.pauses.splice(+ev.target.closest('[data-p]').dataset.p, 1); return draw(); }
    const a = ev.target.dataset && ev.target.dataset.a;
    if (a === 'close') host.remove(); else if (a === 'reload') load();
    else if (a === 'save') { const u = URL.createObjectURL(new Blob([csv(R.rows, O)], { type: 'text/csv;charset=utf-8' })), l = document.createElement('a'); l.href = u; l.download = `ioki_${R.date}.csv`; l.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  });
  load();
})();
