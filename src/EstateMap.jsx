import React, { useState } from 'react';
import { asset } from './data';

// Highlight outlines follow the printed plan, in the cropped image's coordinates.
// The source image remains authoritative for individual lots and boundaries.
const stages = [
 { id: 1, color: '#9575b5', people: 180, position: 'Bahagian selatan', path: 'M133 410 L160 411 L190 418 L219 420 L239 425 L244 447 L249 476 L241 491 L253 509 L247 530 L254 552 L261 570 L257 584 L269 608 L267 624 L280 641 L265 647 L255 657 L252 674 L242 688 L220 689 L211 708 L197 710 L198 720 L181 722 L167 735 L146 727 L131 718 L113 710 L90 713 L82 700 L75 671 L71 647 L65 616 L70 610 L90 617 L79 587 L67 565 L68 552 L81 534 L79 512 L82 495 L69 490 L57 481 L62 469 L67 461 L87 438 L105 420 Z', },
 { id: 2, color: '#9dbd77', people: 134, position: 'Bahagian tengah', path: 'M45 169 L63 170 L90 169 L116 166 L144 164 L164 158 L185 157 L207 153 L225 155 L251 153 L246 173 L233 193 L233 204 L247 205 L260 197 L276 192 L267 218 L244 231 L235 248 L210 260 L189 267 L170 281 L173 306 L198 314 L215 317 L229 339 L237 363 L225 367 L225 386 L237 412 L241 425 L215 420 L188 418 L160 411 L133 410 L137 390 L126 371 L112 375 L96 374 L81 349 L65 325 L47 301 L38 279 L36 252 L36 224 L38 194 Z', },
 { id: 3, color: '#ebcc54', people: 76, position: 'Bahagian utara', path: 'M183 1 L199 8 L211 3 L224 1 L241 0 L260 2 L278 0 L289 13 L306 16 L307 34 L299 54 L302 72 L300 92 L297 110 L288 126 L293 148 L302 165 L303 181 L304 194 L292 200 L285 212 L277 222 L266 228 L257 237 L242 245 L232 239 L219 226 L207 221 L196 231 L181 224 L168 229 L157 220 L157 202 L166 187 L169 170 L182 155 L190 140 L191 127 L189 108 L190 89 L185 70 L185 50 L181 35 L193 23 Z', },
 { id: 4, color: '#dc929a', people: 99, position: 'Lingkaran utara & timur', path: 'M146 7 L158 7 L170 18 L184 7 L196 0 L220 0 L194 24 L181 35 L185 50 L185 70 L190 89 L189 108 L191 127 L190 140 L182 155 L169 170 L166 187 L157 202 L157 220 L168 229 L181 224 L196 231 L207 221 L219 226 L232 239 L242 245 L257 237 L266 228 L277 222 L285 212 L292 200 L304 194 L303 181 L302 165 L293 148 L288 126 L297 110 L300 92 L302 72 L308 63 L315 85 L311 116 L329 124 L349 130 L372 141 L359 163 L350 180 L337 203 L326 225 L309 234 L281 251 L274 273 L289 294 L304 321 L324 343 L333 357 L348 372 L351 390 L337 407 L345 427 L335 440 L308 462 L289 476 L272 492 L264 515 L241 522 L237 504 L245 485 L264 478 L280 465 L305 445 L303 422 L294 401 L294 377 L298 355 L290 329 L278 312 L276 292 L263 284 L251 285 L239 299 L233 305 L233 293 L246 273 L251 257 L225 259 L207 257 L185 261 L164 262 L144 268 L116 270 L90 273 L63 274 L45 273 L45 246 L46 231 L64 224 L77 234 L93 241 L109 238 L112 222 L124 215 L135 194 L142 180 L133 166 L140 150 L148 133 L150 109 L144 89 L139 69 L138 43 L140 21 Z', },
];

// Align the independently traced outlines with the cropped source plan.
const offsets = { 1: 'translate(28 104)', 2: 'translate(28 104)', 3: 'translate(28 0)', 4: 'translate(28 0)' };

export default function EstateMap({ onOpen }) {
 const [selected, setSelected] = useState(null);
 const [hovered, setHovered] = useState(null);
 const [zoom, setZoom] = useState(1);
 const current = stages.find(s => s.id === (hovered ?? selected));
 const choose = id => setSelected(value => value === id ? null : id);
 return <section id="peta" className="estate-section container" aria-labelledby="estate-title">
  <div className="section-heading"><div><p className="eyebrow">PETA RANCANGAN</p><h2 id="estate-title">Kenali bumi Sungai Retang.</h2></div><p className="section-intro">Empat peringkat, satu tanah warisan. Layangkan kursor atau pilih kawasan berwarna untuk meneroka.</p></div>
  <div className="estate-layout">
   <div className="estate-canvas">
    <div className="estate-toolbar"><span>PELAN FELDA SUNGAI RETANG</span><div role="group" aria-label="Zum peta"><button aria-label="Kecilkan peta" disabled={zoom === 1} onClick={() => setZoom(z => Math.max(1, z - .5))}>−</button><output aria-label="Tahap zum">{zoom * 100}%</output><button aria-label="Besarkan peta" disabled={zoom === 3} onClick={() => setZoom(z => Math.min(3, z + .5))}>+</button><button className="estate-reset" onClick={() => { setZoom(1); setSelected(null); setHovered(null); }}>Set semula</button></div></div>
    <div className="estate-scroll" tabIndex="0" role="region" aria-label="Peta interaktif. Pilih peringkat pada peta atau petunjuk. Tatal untuk melihat peta yang dibesarkan.">
     <div className="estate-sheet"><svg className="estate-svg" viewBox="0 0 550 860" style={{width: `${zoom * 100}%`, maxWidth: 'none'}} aria-label="Pelan asal dengan empat peringkat berwarna">
      <image href={asset('images/estate-plan.jpg')} width="550" height="860"/>
      {stages.map(stage => <path key={stage.id} d={stage.path} transform={offsets[stage.id]} role="button" tabIndex="0" aria-label={`Peringkat 0${stage.id}, ${stage.people} peneroka`} aria-pressed={selected === stage.id} className={`estate-region ${current?.id === stage.id ? 'is-active' : ''}`} style={{'--region-color': stage.color}} onMouseEnter={() => setHovered(stage.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(stage.id)} onBlur={() => setHovered(null)} onClick={() => choose(stage.id)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(stage.id); } }}><title>Peringkat 0{stage.id} · {stage.people} peneroka</title></path>)}
     </svg></div>
    </div>
    <p className="estate-caption">Pelan asal · Profil rancangan, halaman 2. Sorotan peringkat adalah anggaran; rujuk pelan asal untuk sempadan lot.</p>
   </div>
   <aside className="estate-sidebar" aria-label="Petunjuk dan maklumat peringkat">
    <p className="eyebrow">TEROKAI MENGIKUT WARNA</p><h3>Empat peringkat rancangan</h3>
    <div className="estate-legend">{stages.map(stage => <button key={stage.id} aria-pressed={selected === stage.id} className={current?.id === stage.id ? 'is-active' : ''} onMouseEnter={() => setHovered(stage.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(stage.id)} onBlur={() => setHovered(null)} onClick={() => choose(stage.id)}><i style={{background: stage.color}}/><span>Peringkat 0{stage.id}<small>{stage.position}</small></span><span>{stage.people}<small>peneroka</small></span></button>)}</div>
    <div className="estate-info" aria-live="polite" aria-atomic="true"><p className="eyebrow">{current ? `PERINGKAT 0${current.id}` : 'SELURUH RANCANGAN'}</p><strong>{current ? current.people : 489}<span> peneroka</span></strong><p>{current ? `${current.position} FELDA Sungai Retang. Warna pada pelan menunjukkan kawasan peringkat ini.` : 'Pilih peringkat pada pelan atau petunjuk warna untuk melihat maklumat kawasan.'}</p></div>
    <div className="estate-other"><span><i style={{background:'#fff', border:'1px solid #999'}}/>Lot kosong / FELDA</span><span><i style={{background:'#49a4cb'}}/>Kawasan paya</span></div>
    <p className="estate-note">Bilangan peneroka mengikut halaman 6 profil asal.</p>
    <button className="button outline" onClick={() => onOpen(2)}>Lihat pelan asal <span aria-hidden="true">↗</span></button>
   </aside>
  </div>
 </section>;
}
