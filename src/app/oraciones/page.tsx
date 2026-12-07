"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Prayer = { title: string; category: string; text: string };

const prayers: Prayer[] = [
  { title: "Padre Nuestro", category: "Oraciones principales", text: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén." },
  { title: "Ave María", category: "Oraciones principales", text: "Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén." },
  { title: "Gloria", category: "Oraciones principales", text: "Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén." },
  { title: "Credo de los Apóstoles", category: "Oraciones principales", text: "Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén." },
  { title: "Salve", category: "Oraciones principales", text: "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro, muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clemente, oh piadosa, oh dulce siempre Virgen María! Ruega por nosotros, Santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén." },
  { title: "Acto de contrición", category: "Reconciliación", text: "Señor mío, Jesucristo, Dios y hombre verdadero, Creador, Padre y Redentor mío; por ser tú quien eres, bondad infinita, y porque te amo sobre todas las cosas, me pesa de todo corazón haberte ofendido. También me pesa porque puedes castigarme con las penas del infierno. Ayudado de tu divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén." },
  { title: "Ángelus", category: "Oración diaria", text: "El Ángel del Señor anunció a María. Y concibió por obra del Espíritu Santo. Dios te salve, María… He aquí la esclava del Señor. Hágase en mí según tu palabra. Dios te salve, María… Y el Verbo se hizo carne. Y habitó entre nosotros. Dios te salve, María… Ruega por nosotros, Santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Oremos: infunde, Señor, tu gracia en nuestros corazones, para que quienes hemos conocido por el anuncio del ángel la encarnación de tu Hijo Jesucristo, lleguemos por su pasión y su cruz a la gloria de la resurrección. Por Jesucristo, nuestro Señor. Amén." },
  { title: "Oración de la mañana", category: "Oración diaria", text: "Señor, al comenzar este día me pongo en tus manos. Guía mis pensamientos, palabras y acciones; dame un corazón atento a tu voluntad, paciencia ante las dificultades y generosidad para servir a quienes encuentre. Que todo lo que haga hoy sea para tu gloria y para el bien de mis hermanos. Amén." },
  { title: "Oración de la noche", category: "Oración diaria", text: "Señor, al terminar este día te doy gracias por la vida, por las personas que me acompañaron y por todo bien recibido. Perdona mis faltas, sana lo que hoy quedó herido y concede descanso a mi cuerpo y paz a mi corazón. En tus manos pongo a mi familia y a quienes necesitan tu consuelo. Amén." }
];

const mysteries = {
  gozosos: { title: "Misterios gozosos", days: "Lunes y sábado", items: ["La Anunciación del ángel a María", "La Visitación de María a su prima Isabel", "El nacimiento de Jesús en Belén", "La presentación de Jesús en el templo", "El niño Jesús perdido y hallado en el templo"] },
  luminosos: { title: "Misterios luminosos", days: "Jueves", items: ["El bautismo de Jesús en el Jordán", "La autorrevelación de Jesús en las bodas de Caná", "El anuncio del Reino de Dios y la invitación a la conversión", "La Transfiguración de Jesús", "La institución de la Eucaristía"] },
  dolorosos: { title: "Misterios dolorosos", days: "Martes y viernes", items: ["La oración de Jesús en el huerto", "La flagelación del Señor", "La coronación de espinas", "Jesús carga con la cruz camino del Calvario", "La crucifixión y muerte de Jesús"] },
  gloriosos: { title: "Misterios gloriosos", days: "Miércoles y domingo", items: ["La resurrección de Jesús", "La ascensión de Jesús al cielo", "La venida del Espíritu Santo", "La asunción de María al cielo", "La coronación de María como Reina del cielo y de la tierra"] }
} as const;

type MysteryKey = keyof typeof mysteries;
type RosaryProgress = { mystery: MysteryKey; step: number; decade: number; beads: number };

const rosarySteps = [
  "Señal de la cruz y Credo",
  "Padre Nuestro",
  "Tres Ave Marías",
  "Gloria",
  "Anunciar el primer misterio",
  "Padre Nuestro",
  "Diez Ave Marías",
  "Gloria y oración de Fátima",
  "Anunciar el siguiente misterio"
];

const initialProgress: RosaryProgress = { mystery: "gozosos", step: 0, decade: 0, beads: 0 };

export default function OracionesPage() {
  const [selected, setSelected] = useState(prayers[0].title);
  const [tab, setTab] = useState<"oraciones" | "rosario">("oraciones");
  const [progress, setProgress] = useState<RosaryProgress>(initialProgress);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("camino-a-casa:rosary-progress");
      if (stored) {
        const parsed = JSON.parse(stored) as RosaryProgress;
        if (parsed && parsed.mystery in mysteries && Number.isInteger(parsed.step) && Number.isInteger(parsed.decade)) setProgress({ ...parsed, beads: Number.isInteger(parsed.beads) ? Math.min(59, Math.max(0, parsed.beads)) : 0 });
      }
    } catch { /* El almacenamiento puede estar deshabilitado; el Rosario sigue funcionando en memoria. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem("camino-a-casa:rosary-progress", JSON.stringify(progress)); }
    catch { /* La sesión continúa aunque el navegador no permita persistir. */ }
  }, [progress, ready]);

  const filtered = useMemo(() => prayers.filter(p => (p.title + " " + p.category).toLocaleLowerCase("es").includes(query.toLocaleLowerCase("es"))), [query]);
  const currentMystery = mysteries[progress.mystery];
  const currentStep = progress.step;
  const currentDecade = Math.min(progress.decade, 4);
  const completed = progress.step >= 9 && progress.decade >= 4;

  function advanceRosary() {
    setProgress(p => {
      if (p.step < 4) return { ...p, step: p.step + 1, beads: p.beads + (p.step === 1 ? 1 : 0) };
      if (p.step === 4) return { ...p, step: 5 };
      if (p.step === 5) return { ...p, step: 6, beads: p.beads + 1 };
      if (p.step === 6) return { ...p, step: 7 };
      if (p.step === 7 && p.decade < 4) return { ...p, step: 4, decade: p.decade + 1 };
      if (p.step === 7 && p.decade === 4) return { ...p, step: 8 };
      if (p.step === 8) return { ...p, step: 9 };
      return p;
    });
  }

  function markBead() { setProgress(p => { const target = p.step === 2 ? 4 : p.step === 6 ? 15 + p.decade * 11 : p.beads; return p.beads < target ? { ...p, beads: p.beads + 1 } : p; }); }
  function resetRosary() { setProgress(initialProgress); }
  function chooseMystery(value: MysteryKey) { setProgress({ mystery: value, step: 0, decade: 0 }); }

  return (
    <main className="module-shell">
      <header className="module-header">
        <Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>CAMINO <i>A CASA</i></span></Link>
        <Link className="module-back" href="/">← Inicio</Link>
      </header>
      <section className="module-intro">
        <p className="module-eyebrow">UN MOMENTO PARA EL ALMA</p>
        <h1>Oración y <em>Rosario</em></h1>
        <p>Haz una pausa, encuentra las palabras y acompaña tu día con la oración.</p>
      </section>
      <div className="module-tabs" role="tablist" aria-label="Secciones de oración">
        <button className={tab === "oraciones" ? "active" : ""} onClick={() => setTab("oraciones")} role="tab" aria-selected={tab === "oraciones"}>Biblioteca de oraciones</button>
        <button className={tab === "rosario" ? "active" : ""} onClick={() => setTab("rosario")} role="tab" aria-selected={tab === "rosario"}>Santo Rosario</button>
      </div>
      {tab === "oraciones" ? (
        <section className="prayer-layout">
          <aside className="prayer-list">
            <label htmlFor="prayer-search">Buscar oración</label>
            <input id="prayer-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Nombre de la oración…" />
            <div className="prayer-options">
              {filtered.map(prayer => <button key={prayer.title} className={selected === prayer.title ? "chosen" : ""} onClick={() => setSelected(prayer.title)}><span>{prayer.title}</span><small>{prayer.category}</small></button>)}
              {filtered.length === 0 && <p className="module-muted">No se encontraron oraciones.</p>}
            </div>
          </aside>
          <article className="prayer-reading">
            {(() => { const prayer = prayers.find(p => p.title === selected) ?? prayers[0]; return <><p className="module-eyebrow">{prayer.category}</p><h2>{prayer.title}</h2><p className="prayer-text">{prayer.text}</p><button className="outline-action" onClick={() => { void navigator.clipboard?.writeText(prayer.text); }}>Copiar oración</button></>; })()}
          </article>
        </section>
      ) : (
        <section className="rosary-panel">
          <div className="rosary-topline"><div><p className="module-eyebrow">GUÍA PASO A PASO</p><h2>Reza el <em>Santo Rosario</em></h2></div><button className="text-reset" onClick={resetRosary}>Reiniciar</button></div>
          <div className="mystery-picker" aria-label="Seleccionar misterios">
            {(Object.keys(mysteries) as MysteryKey[]).map(key => <button key={key} className={progress.mystery === key ? "selected" : ""} onClick={() => chooseMystery(key)}>{mysteries[key].title}</button>)}
          </div>
          <p className="mystery-day">Se rezan tradicionalmente: {currentMystery.days}</p>
          <div className="rosary-counter"><div><strong>{progress.beads} <small>/ 59</small></strong><span>cuentas de oración completadas</span></div><div className="rosary-progress"><span style={{ width: `${Math.min(100, Math.round((progress.beads / 59) * 100))}%` }} /></div></div>
          <div className="rosary-card">
            <p className="module-eyebrow">{currentStep < 4 ? "INTRODUCCIÓN" : currentStep === 8 ? "CONCLUSIÓN" : `MISTERIO ${currentDecade + 1} DE 5`}</p>
            <h3>{currentStep >= 4 && currentStep < 8 ? currentMystery.items[currentDecade] : currentStep >= 8 ? "Salve y oración final" : ["Señal de la cruz y Credo", "Padre Nuestro", "Tres Ave Marías", "Gloria"][currentStep]}</h3>
            <p>{currentStep === 0 ? "Comienza haciendo la señal de la cruz y reza el Credo de los Apóstoles." : currentStep === 1 ? "En la cuenta grande, reza el Padre Nuestro." : currentStep === 2 ? "En las tres cuentas pequeñas, reza tres Ave Marías por el aumento de la fe, la esperanza y la caridad." : currentStep === 3 ? "Reza el Gloria." : currentStep === 4 ? "Medita este misterio y contempla su significado en la vida de Jesús y María. Después reza un Padre Nuestro." : currentStep === 5 ? "Reza diez Ave Marías mientras meditas el misterio." : currentStep === 6 ? "Al terminar la decena, reza el Gloria y, si lo acostumbras, la oración de Fátima." : currentStep === 7 ? "Has completado esta decena. Continúa con el siguiente misterio." : "Concluye con la Salve, la oración final y la señal de la cruz."}</p>
            {(currentStep === 2 || currentStep === 6) && <div className="bead-counter"><p>{currentStep === 2 ? `Ave María ${Math.max(0, progress.beads - 1)} de 3` : `Ave María ${Math.max(0, progress.beads - (5 + currentDecade * 11))} de 10`}</p><button type="button" onClick={markBead} disabled={currentStep === 2 ? progress.beads >= 4 : progress.beads >= 15 + currentDecade * 11}>Marcar una cuenta rezada +</button></div>}
            <div className="rosary-actions">
              <span>{completed ? "Rosario completado" : currentStep >= 4 && currentStep <= 7 ? `Decena ${currentDecade + 1} / 5` : "Preparación y conclusión"}</span>
              <button className="button button-primary" onClick={advanceRosary} disabled={completed || (currentStep === 2 && progress.beads < 4) || (currentStep === 6 && progress.beads < 15 + currentDecade * 11)}>{currentStep === 7 && currentDecade === 4 ? "Ir a la conclusión" : currentStep === 8 ? "Finalizar Rosario" : completed ? "Rosario finalizado" : "Siguiente paso →"}</button>
            </div>
            {currentStep >= 4 && currentStep <= 7 && <p className="mystery-caption">{currentMystery.items[currentDecade]}</p>}
          </div>
          <p className="save-note">{ready ? "Tu avance se guarda en este dispositivo para que puedas retomarlo." : "Cargando tu avance guardado…"}</p>
        </section>
      )}
      <footer className="module-footer">Camino a casa · Gratuita para todos. Las donaciones son voluntarias.</footer>
      <style jsx>{`
        .module-shell{min-height:100vh;background:#f7f5ef;color:#172238}.module-header{height:76px;background:#101d35;color:white;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(22px,8vw,120px)}.module-back{font-size:13px;color:#e4cf9f}.module-intro{padding:64px 24px 36px;text-align:center;background:linear-gradient(120deg,#101d35,#1a3152);color:white}.module-eyebrow{font-size:10px;letter-spacing:.2em;color:#b99a60;font-weight:700}.module-intro h1{font:500 clamp(38px,5vw,58px)/1.1 'Playfair Display',Georgia,serif;margin:17px 0}.module-intro h1 em,.rosary-topline h2 em{color:#e4cf9f}.module-intro>p:last-child{color:#c4ccda;font-size:14px}.module-tabs{display:flex;justify-content:center;gap:10px;padding:28px 20px}.module-tabs button,.mystery-picker button{border:1px solid #ddd6c8;background:white;color:#526076;padding:12px 18px;border-radius:4px;font:inherit;font-size:12px;cursor:pointer}.module-tabs button.active,.mystery-picker button.selected{background:#101d35;color:#fff;border-color:#101d35}.prayer-layout{max-width:1080px;margin:0 auto 70px;padding:0 22px;display:grid;grid-template-columns:300px 1fr;gap:22px}.prayer-list,.prayer-reading,.rosary-card{background:white;border:1px solid #e9e3d8;border-radius:9px;padding:25px}.prayer-list label{display:block;font-size:12px;font-weight:700;margin-bottom:9px}.prayer-list input{width:100%;padding:12px;border:1px solid #ded9cf;border-radius:4px;font:inherit;font-size:13px}.prayer-options{display:grid;gap:6px;margin-top:15px}.prayer-options button{text-align:left;background:transparent;border:0;border-radius:5px;padding:11px;cursor:pointer;color:#26364e}.prayer-options button.chosen{background:#f3f0e8}.prayer-options small{display:block;color:#8c929e;font-size:10px;margin-top:4px}.prayer-reading{padding:clamp(25px,5vw,55px)}.prayer-reading h2,.rosary-topline h2{font:500 36px 'Playfair Display',Georgia,serif;color:#101d35;margin:13px 0 24px}.prayer-text{font:400 19px/1.95 'Playfair Display',Georgia,serif;color:#38465a;white-space:pre-line}.outline-action,.text-reset{border:1px solid #c7a66a;background:transparent;color:#70572e;border-radius:4px;padding:10px 14px;cursor:pointer;font:inherit;font-size:12px}.rosary-panel{max-width:920px;margin:0 auto 70px;padding:0 22px}.rosary-topline{display:flex;align-items:center;justify-content:space-between;gap:20px}.rosary-topline h2{margin:10px 0 20px}.mystery-picker{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 10px}.mystery-day,.save-note,.module-muted{color:#7b8492;font-size:12px}.rosary-counter{display:flex;align-items:center;gap:22px;margin:25px 0 18px}.rosary-counter>div:first-child{min-width:125px}.rosary-counter strong{font:500 25px 'Playfair Display',Georgia,serif;color:#101d35}.rosary-counter strong small{font:400 12px 'DM Sans',Arial,sans-serif;color:#9299a3}.rosary-counter span{display:block;font-size:10px;color:#7b8492;margin-top:3px}.rosary-progress{height:6px;flex:1;background:#e7e2d8;border-radius:9px;overflow:hidden}.rosary-progress span{display:block;height:100%;background:#c7a66a;transition:width .2s}.rosary-card{padding:clamp(25px,5vw,48px)}.rosary-card h3{font:500 30px 'Playfair Display',Georgia,serif;color:#101d35;margin:12px 0}.rosary-card>p:not(.module-eyebrow){font-size:15px;line-height:1.9;color:#5b6677;max-width:690px}.bead-counter{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:22px;padding:13px 15px;background:#f6f3ec;border-radius:5px}.bead-counter p{margin:0!important;font-size:12px!important;color:#7a633b!important}.bead-counter button{border:1px solid #c7a66a;background:#fff;color:#70572e;padding:9px 12px;border-radius:4px;font-size:11px;cursor:pointer}.bead-counter button:disabled{opacity:.45;cursor:not-allowed}.rosary-actions{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-top:30px;padding-top:22px;border-top:1px solid #eee9e0}.rosary-actions>span{font-size:12px;color:#7b8492}.button{border:0;cursor:pointer}.button:disabled{opacity:.5;cursor:not-allowed}.mystery-caption{font-size:12px;color:#9a7a43!important}.save-note{text-align:center;margin-top:16px}.module-footer{text-align:center;padding:25px;background:#101d35;color:#aeb8c8;font-size:11px}@media(max-width:700px){.prayer-layout{grid-template-columns:1fr}.prayer-list{padding:18px}.prayer-reading h2{font-size:30px}.rosary-topline{align-items:flex-start}.mystery-picker button{flex:1 1 42%}.rosary-actions{align-items:flex-start;flex-direction:column}.bead-counter{align-items:flex-start;flex-direction:column}.rosary-counter{align-items:flex-start;flex-direction:column;gap:8px}.rosary-progress{width:100%;flex:none}.module-tabs button{flex:1;padding:11px 8px;font-size:11px}}
      `}</style>
    </main>
  );
}
