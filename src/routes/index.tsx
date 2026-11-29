import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Award, Check, ChevronRight, Eye, Flag, Heart, HelpCircle, KeyRound, LockKeyhole, Map, RotateCcw, Shield, Sparkles, Star, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { worlds, challenges, passwordRules, canEnterWorld } from "@/lib/game";
import landscape from "@/assets/digital-world.jpg";
import girl from "@/assets/internauta.asset.json";
import darkz from "@/assets/darkz.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Mundo Digital · La aventura de un guardián" },
    { name: "description", content: "Explora cuatro mundos y aprende empatía, privacidad y seguridad en Internet en una aventura interactiva." },
    { property: "og:title", content: "Mundo Digital · La aventura de un guardián" },
    { property: "og:description", content: "Una aventura educativa para convertirte en guardián digital y proteger tu secreto." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: DigitalWorld,
});
const icons = [Heart, Shield, Eye, KeyRound];
const ruleLabels = ["8 caracteres como mínimo", "Una letra mayúscula", "Una letra minúscula", "Un número", "Un símbolo especial"];

function DigitalWorld() {
  const [completed, setCompleted] = useState(0);
  const [points, setPoints] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [intro, setIntro] = useState(true);
  const [help, setHelp] = useState(false);
  const [achievements, setAchievements] = useState(false);
  const [password, setPassword] = useState("");
  const [revealPassword, setRevealPassword] = useState(false);
  const [towerReady, setTowerReady] = useState(false);
  const [celebration, setCelebration] = useState(false);
  const [sealed, setSealed] = useState(false);
  const [lane, setLane] = useState(1);
  const [obstacle, setObstacle] = useState(0);
  const [distance, setDistance] = useState(0);
  const [running, setRunning] = useState(false);
  const [collision, setCollision] = useState(false);
  const world = active === null ? null : worlds[active];
  const challenge = active === null ? undefined : challenges[active]?.[step];
  const correct = answer !== null && answer === challenge?.correct;
  const rules = passwordRules(password);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (lane === obstacle) { setCollision(true); setRunning(false); return; }
      const next = distance + 1;
      setDistance(next);
      if (next >= 6) { setRunning(false); setTowerReady(true); setPoints(p => p + 60); }
      else { setObstacle((obstacle + 1 + (next % 2)) % 3); }
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [running, lane, obstacle, distance]);
  useEffect(() => {
    if (active !== 3 || towerReady || intro) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); setLane(p => Math.max(0, Math.min(2, p + (event.key === "ArrowLeft" ? -1 : 1)))); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, towerReady, intro]);
  useEffect(() => {
    if (!celebration) return;
    const timer = window.setTimeout(() => setSealed(true), 2800);
    return () => window.clearTimeout(timer);
  }, [celebration]);

  function openWorld(index: number) {
    if (!canEnterWorld(index, completed)) return;
    setActive(index); setStep(0); setAnswer(null); setIntro(true); setTowerReady(false); setDistance(0); setLane(1); setObstacle(0); setCollision(false); setRunning(false); setPassword("");
  }
  function respond(index: number) {
    if (!challenge || answer !== null) return;
    setAnswer(index);
    if (index === challenge.correct && active === completed) setPoints(p => p + 100);
  }
  function next() {
    if (!correct || active === null) return;
    if (step + 1 >= (challenges[active]?.length ?? 0)) { setCompleted(p => Math.max(p, active + 1)); setActive(null); }
    else { setStep(p => p + 1); setAnswer(null); }
  }
  function protect() {
    if (!rules.every(Boolean)) return;
    setPassword(""); setCompleted(4); setPoints(p => p + 200); setActive(null); setSealed(false); setCelebration(true);
  }
  function reset() { setCompleted(0); setPoints(0); setCelebration(false); setSealed(false); setAchievements(false); setActive(null); }

  return <div className="app-shell">
    <header className="topbar">
      <a href="/" className="brand" aria-label="Mundo Digital, inicio"><span className="brand-symbol"><Shield size={24}/><Sparkles size={12}/></span><span>Mundo<span className="brand-accent">Digital</span><small>UNA AVENTURA PARA CONECTAR MEJOR</small></span></a>
      <nav className="top-nav" aria-label="Navegación"><Button variant="ghost" className="nav-current" onClick={() => {setActive(null);setRunning(false);}}><Map/>Mi aventura</Button><Button variant="ghost" onClick={() => setAchievements(true)}><Award/>Mis logros</Button></nav>
      <div className="top-right"><span className="points-counter"><Star size={17}/> {points} <span>puntos</span></span><Button variant="ghost" size="icon" aria-label="Ayuda" onClick={() => setHelp(true)}><HelpCircle/></Button><span className="profile-avatar"><img src={girl.url} alt="Tu exploradora"/></span></div>
    </header>
    <main className="main-layout">
      <aside className="journey-sidebar">
        <div className="explorer"><div className="explorer-portrait"><img src={girl.url} alt="Internauta, la protagonista de la aventura"/></div><span className="online-dot"/><h2>¡Hola, internauta!</h2><p>Un gran secreto. Una gran misión.</p><span className="rank"><Shield size={13}/> {completed === 4 ? "Guardián digital" : "Exploradora digital"}</span></div>
        <div className="sidebar-progress"><div><strong>Tu aventura</strong><span>{completed} / 4 mundos</span></div><div className="progress-track"><div className={`progress-fill progress-${completed}`}/></div><p>{completed === 4 ? "¡Tu secreto está a salvo!" : "Cada paso te acerca a la llave mágica."}</p></div>
        <div className="world-navigation">{worlds.map((w,i) => { const Icon = icons[i] ?? Shield; return <Button key={w.name} variant="ghost" disabled={!canEnterWorld(i,completed)} className={`world-nav world-color-${i} ${i === completed ? "world-nav-current" : ""}`} onClick={() => openWorld(i)}><span className="world-nav-icon">{i < completed ? <Check/> : <Icon/>}</span><span><small>MUNDO 0{i+1}</small><strong>{w.name}</strong><em>{i < completed ? "Completado" : i === completed ? "Listo para explorar" : "Por descubrir"}</em></span>{i > completed ? <LockKeyhole className="nav-lock"/> : <ChevronRight className="nav-lock"/>}</Button>;})}</div>
        <div className="mission-note"><span><KeyRound size={19}/>TU MISIÓN</span><p>Recorre los cuatro mundos y protege tu secreto en la <strong>Torre Criptográfica.</strong></p><div className="note-stars">✦ ✧ ✦</div></div>
        <div className="sidebar-bottom"><Shield size={14}/><span>Un pequeño paso, un Internet mejor.</span></div>
      </aside>
      <section className="adventure-main">
        <div className="page-heading"><div><div className="eyebrow"><span/> EL MAPA DE TU AVENTURA</div><h1>Un mundo por descubrir<span>.</span></h1><p>Cuatro mundos. Una llave mágica. Tú puedes hacer la diferencia.</p></div><span className="journey-badge"><Sparkles size={15}/> Aprende. Explora. Protege.</span></div>
        <div className="world-map">
          <img className="landscape" src={landscape} width={1536} height={1024} alt="Cuatro islas flotantes conectadas por un camino: jardines de empatía, escudo de privacidad, río de veracidad y torre con llave mágica"/>
          <div className="map-top"><span><Map size={14}/> MUNDO DIGITAL</span><span><span className="live-dot"/> Tu aventura comienza aquí</span></div>
          {worlds.map((w,i) => {const Icon = icons[i] ?? Shield; return <div key={w.name} className={`map-location map-location-${i} world-color-${i}`}><Button variant="glass" className={`map-marker ${i > completed ? "marker-locked" : ""}`} disabled={!canEnterWorld(i,completed)} aria-label={`Explorar ${w.name}`} onClick={() => openWorld(i)}>{i < completed ? <Check/> : i > completed ? <LockKeyhole/> : <Icon/>}</Button><span className="map-label"><small>MUNDO 0{i+1}</small><strong>{w.name}</strong>{i === completed && <em>¡Empieza aquí!</em>}</span></div>;})}
          <img className="map-explorer" src={girl.url} alt="Tu exploradora en Aurora Empática"/>
          <div className="map-bottom"><span><Shield size={16}/> Tu secreto está esperando un guardián.</span><span>✦ Sigue el camino</span></div>
        </div>
        <div className="quest-banner"><span className="quest-icon"><KeyRound/></span><div><span>LA AVENTURA TE ESPERA</span><h2>{completed === 4 ? "¡Eres un guardián del Mundo Digital!" : completed === 0 ? "Todo empieza con un poco de empatía." : `Tu próxima parada: ${worlds[completed]?.name}.`}</h2><p>{completed === 4 ? "Tu secreto está protegido. Mira todo lo que has aprendido." : "Supera los desafíos, reúne puntos y descubre el poder de navegar con seguridad."}</p></div><Button variant="adventure" onClick={() => completed === 4 ? setAchievements(true) : openWorld(completed)}>{completed === 4 ? "Ver mis logros" : completed === 0 ? "Comenzar aventura" : "Continuar aventura"}<ArrowRight/></Button></div>
        <div className="worlds-section-heading"><h2>Conoce tus cuatro mundos</h2><span>Un nuevo superpoder en cada parada</span></div>
        <div className="world-cards">{worlds.map((w,i) => { const Icon=icons[i] ?? Shield;return <div key={w.name} className={`world-card world-color-${i}`}><div className={`card-art card-art-${i}`}><Icon/><span className="card-number">0{i+1}</span><div className="art-sparkle">✦</div></div><div className="card-content"><span>{w.topic}</span><h3>{w.name}</h3><p>{w.subtitle}</p><Button variant="ghost" disabled={!canEnterWorld(i,completed)} onClick={() => openWorld(i)}>{i < completed ? "Volver a explorar" : i === completed ? "Explorar mundo" : "Por desbloquear"}{i > completed ? <LockKeyhole/> : <ArrowRight/>}</Button></div></div>;})}</div>
        <footer className="page-footer"><span><Shield size={14}/> Juega con curiosidad. Conecta con respeto.</span><span>Hecho para pequeños grandes guardianes <Heart size={12}/></span></footer>
      </section>
    </main>

    {active !== null && world && <div className="modal-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="game-title" className={`game-dialog world-color-${active}`}><div className="dialog-top"><span>MUNDO 0{active+1} · {world.topic}</span><Button variant="ghost" size="icon" aria-label="Volver al mapa" onClick={() => {setActive(null);setRunning(false);setPassword("");}}><X/></Button></div><h2 id="game-title">{world.name}</h2>
      {intro ? <div className="world-intro"><div className="intro-character"><img src={girl.url} alt="Internauta preparada para explorar"/>{active === 2 && <img src={darkz.url} alt="Darkz, personaje sospechoso"/>}</div><h3>{world.subtitle}</h3><p>{["Ayuda a quienes están tristes con un corazón y denuncia a los ciberacosadores. Resuelve cuatro situaciones para avanzar.","Elige con quién es seguro compartir la información. Lee cada situación y recuerda pedir permiso antes de compartir fotos de otros.","Cruza el río respondiendo cinco desafíos. Revisa las señales de engaño y elige la opción más segura. Si te equivocas, puedes volver a intentarlo.","Esquiva a Darkz cambiando entre los tres caminos con las flechas. Supera seis tramos para llegar a la torre y crear una contraseña ficticia."][active]}</p><Button variant="adventure" onClick={() => setIntro(false)}>¡Vamos allá!<ArrowRight/></Button></div>
      : active < 3 && challenge ? <div className="challenge-content"><div className="challenge-progress"><span>Desafío {step+1} de {challenges[active]?.length}</span><span><Star size={14}/> +100 puntos</span></div>{active === 2 && <div className="river-progress">{[0,1,2,3,4].map(i => <span key={i} className={i < step || (i === step && correct) ? "river-stone crossed" : "river-stone"}>{i < step || (i === step && correct) ? <Check size={16}/> : i+1}</span>)}</div>}<div className="challenge-character"><img src={challenge.kind === "report" || active === 2 ? darkz.url : girl.url} alt={challenge.kind === "report" || active === 2 ? "Darkz" : "Una internauta que necesita tu ayuda"}/>{challenge.kind === "support" && <Heart className="support-heart"/>}</div><h3>{challenge.text}</h3><div className="answer-options">{challenge.options.map((option,i) => <Button key={option} variant="outline" disabled={answer !== null} className={answer === i ? correct ? "answer-correct" : "answer-wrong" : ""} onClick={() => respond(i)}>{active === 0 && (i === 0 ? <Heart/> : <Flag/>)}{option}</Button>)}</div>{answer !== null && <div className={correct ? "feedback feedback-good" : "feedback feedback-bad"}><strong>{correct ? "¡Muy bien, guardiana!" : "Una oportunidad para aprender"}</strong><p>{challenge.explanation}</p><Button variant={correct ? "adventure" : "outline"} onClick={() => correct ? next() : setAnswer(null)}>{correct ? step+1 === challenges[active]?.length ? "Completar mundo" : "Siguiente desafío" : "Volver a intentar"}<ArrowRight/></Button></div>}</div>
      : !towerReady ? <div className="runner-content"><p>Cambia de camino para esquivar a Darkz. ¡No te quedes en su carril!</p><div className="runner-track">{[0,1,2].map(i => <div className="runner-lane" key={i}>{obstacle === i && <img className={running ? "runner-obstacle moving" : "runner-obstacle"} src={darkz.url} alt="Obstáculo Darkz"/>}{lane === i && <img className="runner-girl" src={girl.url} alt="Tu posición"/>}</div>)}<div className="runner-tower"><KeyRound/> TORRE CRIPTOGRÁFICA</div></div><div className="runner-controls"><Button variant="outline" aria-label="Mover a la izquierda" disabled={lane === 0} onClick={() => setLane(p => Math.max(0,p-1))}><ArrowLeft/></Button><span>{distance} / 6 tramos</span><Button variant="outline" aria-label="Mover a la derecha" disabled={lane === 2} onClick={() => setLane(p => Math.min(2,p+1))}><ArrowRight/></Button></div>{collision && <p className="collision-message">¡Darkz te alcanzó! Cambia de camino y vuelve a intentarlo. Conservas tu avance.</p>}{!running && <Button variant="adventure" onClick={() => {setCollision(false);setRunning(true);}}> {collision ? "Intentar de nuevo" : "Iniciar recorrido"}<ArrowRight/></Button>}</div>
      : <div className="password-content"><div className="tower-key"><KeyRound size={44}/></div><h3>¡Pon a salvo tu secreto!</h3><p>Inventa una contraseña para este ejercicio. <strong>No uses ninguna contraseña real.</strong> Se revisa aquí y nunca se guarda ni se envía.</p><label htmlFor="fictional-password">Tu contraseña ficticia</label><div className="password-input"><input id="fictional-password" type={revealPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} autoComplete="off" placeholder="Inventa una contraseña"/><Button variant="ghost" size="icon" aria-label={revealPassword ? "Ocultar contraseña" : "Mostrar contraseña"} onClick={() => setRevealPassword(p => !p)}><Eye/></Button></div><ul className="password-rules">{ruleLabels.map((label,i) => <li key={label} className={rules[i] ? "rule-met" : ""}>{rules[i] ? <Check size={17}/> : <span className="rule-circle"/>}{label}</li>)}</ul><Button variant="adventure" disabled={!rules.every(Boolean)} onClick={protect}><LockKeyhole/>Proteger mi secreto</Button></div>}
    </section></div>}
    {celebration && <div className="modal-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="celebration-title" className="game-dialog celebration-dialog"><div className="celebration-sparkles">✦ ✧ ✦ ✧ ✦</div><div className={`secret-box ${sealed ? "is-sealed" : ""}`}><div className="friend-photo"><img src={girl.url} alt="Recuerdo ilustrado de la internauta"/><img src={girl.url} alt="Su amiga"/><Heart/></div><div className="box-lid"><LockKeyhole/></div></div><span className="rank"><Award size={16}/> GUARDIÁN DIGITAL</span><h2 id="celebration-title">¡Tu secreto está a salvo!</h2><p>¡Felicidades! Has demostrado que eres un verdadero guardián del Mundo Digital.</p><div className="learned-skills">{worlds.map((w,i) => {const Icon=icons[i] ?? Shield;return <span key={w.name}><Icon size={16}/>{w.label}<Check size={14}/></span>;})}</div><Button variant="adventure" onClick={() => {setCelebration(false);setAchievements(true);}}>Ver mi insignia<Trophy/></Button></section></div>}
    {help && <div className="modal-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="help-title" className="game-dialog info-dialog"><Button className="close-info" variant="ghost" size="icon" aria-label="Cerrar ayuda" onClick={() => setHelp(false)}><X/></Button><HelpCircle size={34}/><h2 id="help-title">Tu misión, paso a paso</h2><p>Empieza en Aurora Empática. Responde los desafíos y lee las explicaciones. Una respuesta correcta suma 100 puntos y cada mundo completado desbloquea el siguiente.</p><p>En la torre, usa los botones de flechas para esquivar obstáculos. Después inventa una contraseña: no uses la de una cuenta real.</p><p>Tu progreso dura mientras esta página esté abierta. Puedes volver al mapa en cualquier momento; al salir de un desafío, ese mundo empieza de nuevo.</p><Button variant="adventure" onClick={() => setHelp(false)}>¡Entendido!<Check/></Button></section></div>}
    {achievements && <div className="modal-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="achievements-title" className="game-dialog info-dialog"><Button className="close-info" variant="ghost" size="icon" aria-label="Cerrar logros" onClick={() => setAchievements(false)}><X/></Button><div className={completed === 4 ? "achievement-medal earned" : "achievement-medal"}><Shield size={44}/><Star size={22}/></div><h2 id="achievements-title">{completed === 4 ? "Guardián Digital" : "Cada paso es un logro"}</h2><p>{points} puntos · {completed} de 4 mundos completados</p><div className="achievement-list">{worlds.map((w,i) => <div key={w.name}><span>{w.name}</span>{i < completed ? <Check/> : <LockKeyhole/>}</div>)}</div><Button variant="adventure" onClick={() => setAchievements(false)}>Volver a mi aventura<ArrowRight/></Button>{completed === 4 && <Button variant="ghost" onClick={reset}><RotateCcw/>Jugar de nuevo</Button>}</section></div>}
  </div>;
}
