"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Note = { id: string; title: string; body: string; reference: string; category: string; createdAt: string; updatedAt: string };
type Favorite = { id: string; reference: string; text: string; collection: string; createdAt: string };

const NOTES_KEY = "camino-a-casa:notes:v1";
const FAVORITES_KEY = "camino-a-casa:favorites:v1";
const COLLECTIONS_KEY = "camino-a-casa:collections:v1";
const categories = ["Reflexión", "Estudio bíblico", "Oración", "Gratitud", "Personal"];

function makeId() { return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; }

export default function MiCaminoPage() {
  const [tab, setTab] = useState<"notas" | "favoritos">("notas");
  const [notes, setNotes] = useState<Note[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [reference, setReference] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [favoriteReference, setFavoriteReference] = useState("");
  const [favoriteText, setFavoriteText] = useState("");
  const [collection, setCollection] = useState("Favoritos");
  const [collections, setCollections] = useState<string[]>(["Favoritos", "Amor", "Esperanza", "Fe", "Familia", "Fortaleza", "Gratitud"]);

  useEffect(() => {
    try {
      const savedNotes = localStorage.getItem(NOTES_KEY);
      const savedFavorites = localStorage.getItem(FAVORITES_KEY);
      const savedCollections = localStorage.getItem(COLLECTIONS_KEY);
      if (savedNotes) setNotes(JSON.parse(savedNotes) as Note[]);
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites) as Favorite[]);
      if (savedCollections) { const parsedCollections = JSON.parse(savedCollections) as string[]; if (Array.isArray(parsedCollections) && parsedCollections.includes("Favoritos")) setCollections(parsedCollections); }
    } catch { /* Los datos corruptos no deben impedir abrir el módulo. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(collections));
    } catch { /* Si se agota el almacenamiento, la sesión sigue activa. */ }
  }, [notes, favorites, collections, ready]);

  const filteredNotes = useMemo(() => notes.filter(note => [note.title, note.body, note.reference, note.category].join(" ").toLocaleLowerCase("es").includes(search.toLocaleLowerCase("es"))).sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)), [notes, search]);
  const filteredFavorites = useMemo(() => favorites.filter(item => [item.reference,item.text,item.collection].join(" ").toLocaleLowerCase("es").includes(search.toLocaleLowerCase("es"))), [favorites, search]);

  function clearForm() { setEditing(null); setTitle(""); setBody(""); setReference(""); setCategory(categories[0]); }
  function saveNote() {
    if (!title.trim() || !body.trim()) return;
    const now = new Date().toISOString();
    if (editing) setNotes(items => items.map(item => item.id === editing ? { ...item, title: title.trim(), body: body.trim(), reference: reference.trim(), category, updatedAt: now } : item));
    else setNotes(items => [{ id: makeId(), title: title.trim(), body: body.trim(), reference: reference.trim(), category, createdAt: now, updatedAt: now }, ...items]);
    clearForm();
  }
  function editNote(note: Note) { setEditing(note.id); setTitle(note.title); setBody(note.body); setReference(note.reference); setCategory(note.category); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function deleteNote(id: string) { if (window.confirm("¿Eliminar esta nota de este dispositivo?")) setNotes(items => items.filter(item => item.id !== id)); }
  function saveFavorite() {
    if (!favoriteReference.trim() || !favoriteText.trim()) return;
    setFavorites(items => [{ id: makeId(), reference: favoriteReference.trim(), text: favoriteText.trim(), collection, createdAt: new Date().toISOString() }, ...items]);
    setFavoriteReference(""); setFavoriteText("");
  }
  function addCollection() {
    const name = window.prompt("Nombre de la nueva colección");
    if (name?.trim() && !collections.some(item => item.toLocaleLowerCase("es") === name.trim().toLocaleLowerCase("es"))) { setCollections(items => [...items, name.trim()]); setCollection(name.trim()); }
  }
  function renameCollection() {
    const name = window.prompt("Nuevo nombre de la colección", collection);
    if (!name?.trim() || collections.some(item => item !== collection && item.toLocaleLowerCase("es") === name.trim().toLocaleLowerCase("es"))) return;
    setCollections(items => items.map(item => item === collection ? name.trim() : item));
    setFavorites(items => items.map(item => item.collection === collection ? { ...item, collection: name.trim() } : item));
    setCollection(name.trim());
  }
  function deleteCollection() {
    if (collection === "Favoritos" || !window.confirm("¿Eliminar esta colección? Los versículos se moverán a Favoritos.")) return;
    const removed = collection;
    setCollections(items => items.filter(item => item !== removed));
    setFavorites(items => items.map(item => item.collection === removed ? { ...item, collection: "Favoritos" } : item));
    setCollection("Favoritos");
  }
  function removeFavorite(id: string) { setFavorites(items => items.filter(item => item.id !== id)); }
  function moveFavorite(id: string, next: string) { setFavorites(items => items.map(item => item.id === id ? { ...item, collection: next } : item)); }

  return (
    <main className="my-path">
      <header className="path-header"><Link className="brand" href="/"><span className="brand-mark" aria-hidden="true">✦</span><span>CAMINO <i>A CASA</i></span></Link><Link href="/" className="back-home">← Inicio</Link></header>
      <section className="path-hero"><p className="path-eyebrow">TU CAMINO DE FE</p><h1>Mi <em>camino</em></h1><p>Guarda lo que toca tu corazón y vuelve a ello cuando lo necesites.</p></section>
      <nav className="path-tabs" aria-label="Mi camino">
        <button className={tab === "notas" ? "active" : ""} onClick={() => { setTab("notas"); setSearch(""); }}>Notas y reflexiones <span>{notes.length}</span></button>
        <button className={tab === "favoritos" ? "active" : ""} onClick={() => { setTab("favoritos"); setSearch(""); }}>Versículos guardados <span>{favorites.length}</span></button>
      </nav>
      <section className="path-content">
        {tab === "notas" ? <>
          <form className="note-editor" onSubmit={e => { e.preventDefault(); saveNote(); }}>
            <div className="editor-heading"><div><p className="path-eyebrow">CUADERNO PERSONAL</p><h2>{editing ? "Editar nota" : "Escribe una reflexión"}</h2></div>{editing && <button type="button" className="cancel-edit" onClick={clearForm}>Cancelar edición</button>}</div>
            <label>Título<input value={title} onChange={e => setTitle(e.target.value)} placeholder="¿Qué deseas recordar?" required maxLength={120}/></label>
            <div className="editor-row"><label>Referencia bíblica (opcional)<input value={reference} onChange={e => setReference(e.target.value)} placeholder="Ej. Salmo 23, 1"/></label><label>Categoría<select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</select></label></div>
            <label>Tu reflexión<textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Escribe aquí tu oración, reflexión o aprendizaje…" rows={5} required/></label>
            <button className="save-button" type="submit">{editing ? "Guardar cambios" : "Guardar nota"}</button>
          </form>
          <div className="list-heading"><h2>Mis notas</h2><span>{notes.length} guardadas</span></div>
          <input className="search-field" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar en tus notas…"/>
          <div className="note-grid">{filteredNotes.map(note => <article className="note-card" key={note.id}><div className="note-meta"><span>{note.category}</span><time dateTime={note.updatedAt}>{new Intl.DateTimeFormat("es-MX",{dateStyle:"medium"}).format(new Date(note.updatedAt))}</time></div><h3>{note.title}</h3>{note.reference && <p className="note-reference">{note.reference}</p>}<p className="note-body">{note.body}</p><div className="note-actions"><button onClick={() => editNote(note)}>Editar</button><button onClick={() => deleteNote(note.id)}>Eliminar</button></div></article>)}{ready && filteredNotes.length === 0 && <p className="empty-state">{notes.length ? "No hay notas que coincidan con tu búsqueda." : "Aún no tienes notas. Escribe tu primera reflexión arriba."}</p>}</div>
        </> : <>
          <div className="favorite-editor"><div><p className="path-eyebrow">GUARDA LA PALABRA</p><h2>Añadir un versículo</h2></div><label>Referencia<input value={favoriteReference} onChange={e => setFavoriteReference(e.target.value)} placeholder="Ej. Juan 3, 16"/></label><label>Texto del versículo<textarea rows={3} value={favoriteText} onChange={e => setFavoriteText(e.target.value)} placeholder="Copia aquí el texto de tu traducción bíblica…"/></label><div className="collection-row"><label>Colección<select value={collection} onChange={e => setCollection(e.target.value)}>{collections.map(item => <option key={item}>{item}</option>)}</select></label><div className="collection-actions"><button className="cancel-edit" onClick={addCollection} type="button">+ Nueva</button><button className="cancel-edit" onClick={renameCollection} type="button">Renombrar</button><button className="cancel-edit" onClick={deleteCollection} type="button" disabled={collection === "Favoritos"}>Eliminar</button></div></div><button className="save-button" onClick={saveFavorite}>Guardar versículo</button></div>
          <div className="list-heading"><h2>Mis colecciones</h2><span>{favorites.length} versículos</span></div>
          <input className="search-field" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por texto, referencia o colección…"/>
          <div className="favorite-grid">{filteredFavorites.map(item => <article className="favorite-card" key={item.id}><div className="favorite-top"><span>✦ {item.reference}</span><button onClick={() => removeFavorite(item.id)} aria-label={`Eliminar ${item.reference}`}>×</button></div><p>“{item.text}”</p><select value={item.collection} onChange={e => moveFavorite(item.id,e.target.value)} aria-label={`Colección de ${item.reference}`}>{collections.map(name => <option key={name}>{name}</option>)}</select></article>)}{ready && filteredFavorites.length === 0 && <p className="empty-state">{favorites.length ? "No hay versículos que coincidan con tu búsqueda." : "Todavía no has guardado versículos. Añade uno para crear tu colección personal."}</p>}</div>
        </>}
      </section>
      <footer className="path-footer">Tus notas y favoritos se guardan localmente en este navegador. La sincronización entre dispositivos y las cuentas personales aún requieren el backend.</footer>
      <style jsx>{`
        .my-path{min-height:100vh;background:#f7f5ef;color:#172238}.path-header{height:76px;background:#101d35;display:flex;align-items:center;justify-content:space-between;padding:0 clamp(22px,8vw,120px);color:#fff}.back-home{font-size:13px;color:#e4cf9f}.path-hero{text-align:center;padding:58px 20px 44px;background:linear-gradient(120deg,#101d35,#1a3152);color:white}.path-eyebrow{color:#b99a60;font-size:10px;letter-spacing:.2em;font-weight:700}.path-hero h1{font:500 clamp(40px,5vw,58px) 'Playfair Display',Georgia,serif;margin:12px 0}.path-hero h1 em{color:#e4cf9f}.path-hero>p:last-child{font-size:14px;color:#c4ccda}.path-tabs{display:flex;justify-content:center;gap:10px;padding:25px 20px}.path-tabs button{background:transparent;border:0;border-bottom:2px solid transparent;padding:12px 15px;color:#657084;cursor:pointer;font:inherit;font-size:13px}.path-tabs button.active{color:#101d35;border-color:#c7a66a}.path-tabs span{margin-left:7px;color:#a18757}.path-content{max-width:1050px;padding:0 22px 65px;margin:auto}.note-editor,.favorite-editor{background:white;border:1px solid #e9e3d8;border-radius:9px;padding:clamp(20px,4vw,34px);margin-bottom:38px}.editor-heading,.list-heading,.note-meta,.note-actions,.collection-row{display:flex;align-items:center;justify-content:space-between;gap:15px}.editor-heading h2,.favorite-editor h2,.list-heading h2{font:500 27px 'Playfair Display',Georgia,serif;color:#101d35;margin:7px 0 20px}.note-editor label,.favorite-editor label{display:block;font-size:12px;color:#536076;font-weight:600;margin:12px 0}.note-editor input,.note-editor textarea,.note-editor select,.favorite-editor input,.favorite-editor textarea,.favorite-editor select,.search-field{display:block;width:100%;margin-top:7px;border:1px solid #ded9cf;border-radius:4px;background:#fff;padding:12px;font:400 13px 'DM Sans',Arial,sans-serif;color:#26364e}.note-editor textarea,.favorite-editor textarea{resize:vertical;line-height:1.6}.editor-row{display:grid;grid-template-columns:1fr 1fr;gap:15px}.save-button{background:#101d35;color:#fff;border:0;border-radius:4px;padding:13px 20px;cursor:pointer;font:600 12px 'DM Sans',Arial,sans-serif}.save-button:hover{background:#263d60}.cancel-edit{border:1px solid #c7a66a;background:transparent;color:#70572e;padding:9px 12px;border-radius:4px;cursor:pointer;font-size:11px}.list-heading{margin:12px 0}.list-heading h2{margin:0}.list-heading span{font-size:11px;color:#858d9a}.search-field{max-width:450px;margin:15px 0 20px}.note-grid,.favorite-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.note-card,.favorite-card{background:white;border:1px solid #e9e3d8;border-radius:8px;padding:22px}.note-meta{font-size:10px;color:#87909d}.note-meta span{color:#9a7a43;text-transform:uppercase;letter-spacing:.08em}.note-card h3{font:600 21px 'Playfair Display',Georgia,serif;color:#101d35;margin:17px 0 5px}.note-reference{font-size:11px;color:#a17e45}.note-body{font-size:13px;line-height:1.8;color:#596579;white-space:pre-wrap}.note-actions{justify-content:flex-start;border-top:1px solid #eee9e0;padding-top:12px;margin-top:16px}.note-actions button{border:0;background:transparent;color:#7a633b;font-size:11px;cursor:pointer;padding:5px 8px}.empty-state{grid-column:1/-1;text-align:center;padding:38px 20px;color:#7e8794;font-size:13px;background:#fff;border:1px dashed #ddd5c7;border-radius:8px}.favorite-editor{max-width:760px}.favorite-editor>label{margin-top:17px}.collection-row{align-items:end}.collection-row label{flex:1}.collection-actions{display:flex;flex-wrap:wrap;gap:6px}.collection-actions button:disabled{opacity:.4;cursor:not-allowed}.favorite-top{display:flex;align-items:center;justify-content:space-between;color:#9a7a43;font-size:11px}.favorite-top button{border:0;background:transparent;font-size:22px;color:#8a929f;cursor:pointer}.favorite-card>p{font:400 18px/1.7 'Playfair Display',Georgia,serif;color:#344258}.favorite-card select{max-width:220px;padding:8px;border:1px solid #e3ddd2;border-radius:4px;color:#647084;background:#fff}.path-footer{text-align:center;background:#101d35;color:#aeb8c8;font-size:11px;padding:22px;line-height:1.7}@media(max-width:700px){.note-grid,.favorite-grid{grid-template-columns:1fr}.editor-row{grid-template-columns:1fr;gap:0}.collection-row{align-items:stretch;flex-direction:column}.path-tabs button{font-size:11px;padding:10px 6px}}
      `}</style>
    </main>
  );
}
