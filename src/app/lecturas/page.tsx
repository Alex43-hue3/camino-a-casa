"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function LecturasPage() {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => { setToday(new Date()); }, []);
  const formatted = today ? new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(today) : "Consultando fecha…";

  return (
    <main className="liturgy-page">
      <header className="liturgy-header"><Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>CAMINO <i>A CASA</i></span></Link><Link href="/" className="liturgy-back">← Inicio</Link></header>
      <section className="liturgy-hero"><p className="liturgy-eyebrow">PALABRA PARA CADA DÍA</p><h1>Lecturas <em>del día</em></h1><p>{formatted}</p></section>
      <section className="liturgy-content">
        <div className="liturgy-date"><span>FECHA LOCAL</span><strong>{today ? today.toLocaleDateString("es-MX") : "—"}</strong></div>
        <div className="liturgy-notice"><span className="notice-mark">i</span><div><h2>Lecturas litúrgicas en verificación</h2><p>Esta sección está preparada para mostrar la primera lectura, el salmo, la segunda lectura cuando corresponda, el Evangelio, la celebración, el santo y el color litúrgico del día. Todavía no hay una fuente oficial del leccionario configurada y verificada para México, por lo que no mostraremos lecturas inventadas ni reutilizaremos textos de otra fecha.</p><p>Para habilitarla correctamente se necesita integrar un proveedor autorizado o una fuente oficial que confirme el calendario y las lecturas correspondientes a cada fecha.</p></div></div>
        <div className="liturgy-links"><Link href="/biblia">Explorar el índice de la Biblia →</Link><Link href="/oraciones">Ir a la biblioteca de oración →</Link></div>
      </section>
      <footer className="liturgy-footer">Camino a casa · Lecturas correctas, en su fecha correcta.</footer>
      <style jsx>{`
        .liturgy-page{min-height:100vh;background:#f7f5ef;color:#172238}.liturgy-header{height:76px;background:#101d35;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(22px,8vw,120px);color:white}.liturgy-back{font-size:13px;color:#e4cf9f}.liturgy-hero{text-align:center;padding:60px 20px 52px;background:linear-gradient(120deg,#101d35,#1a3152);color:#fff}.liturgy-eyebrow{font-size:10px;letter-spacing:.2em;color:#b99a60;font-weight:700}.liturgy-hero h1{font:500 clamp(40px,5vw,58px) 'Playfair Display',Georgia,serif;margin:15px 0}.liturgy-hero h1 em{color:#e4cf9f}.liturgy-hero>p:last-child{font-size:14px;color:#c4ccda;text-transform:capitalize}.liturgy-content{max-width:850px;margin:0 auto;padding:45px 22px 80px}.liturgy-date{display:flex;align-items:center;justify-content:space-between;padding:17px 20px;background:#fff;border:1px solid #e9e3d8;border-radius:7px;margin-bottom:18px}.liturgy-date span{font-size:10px;letter-spacing:.12em;color:#9a7a43;font-weight:700}.liturgy-date strong{font:500 19px 'Playfair Display',Georgia,serif;color:#101d35}.liturgy-notice{display:flex;gap:15px;background:#fff;border:1px solid #e9e3d8;border-radius:8px;padding:clamp(22px,4vw,36px)}.notice-mark{width:25px;height:25px;display:grid;place-items:center;flex:none;background:#c7a66a;color:#172238;border-radius:50%;font-weight:700}.liturgy-notice h2{font:500 25px 'Playfair Display',Georgia,serif;margin:0 0 15px;color:#101d35}.liturgy-notice p{font-size:13px;line-height:1.9;color:#657084}.liturgy-links{display:flex;flex-wrap:wrap;gap:24px;margin-top:25px}.liturgy-links a{font-size:12px;color:#8b6e3e;text-decoration:underline;text-underline-offset:4px}.liturgy-footer{text-align:center;background:#101d35;color:#aeb8c8;font-size:11px;padding:23px}
      `}</style>
    </main>
  );
}
