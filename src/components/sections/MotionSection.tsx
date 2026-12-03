import { useEffect, useRef, useState } from "react";
import { Copy, Download, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import MotionFoundations from "./MotionFoundations";
import SpecialistCardMotion from "./SpecialistCardMotion";
import { flutterExample, kotlinExample, motionUrl, type MotionAsset } from "@/lib/motion-integration";

const splashVersions = [
  { number: "04", edition: "line-v2", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto · Acelerado V2 · Salto y colapso" },
  { number: "04", edition: "mixed", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto (acelerado)" },
  { number: "04", edition: "original", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto · Original" },
  { number: "04", edition: "smooth", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto · Más suave" },
  { number: "01", edition: "original", entry: "v1", exit: "c", label: "Aparición por piezas y encuentro del punto" },
  { number: "02", edition: "original", entry: "v1", exit: "a", label: "Aparición por piezas y salida suave" },
  { number: "03", edition: "original", entry: "v1", exit: "b", label: "Aparición por piezas y recorrido de la S" },
  { number: "05", edition: "original", entry: "v3", exit: "a", label: "Trazo continuo y salida suave" },
  { number: "06", edition: "original", entry: "v3", exit: "b", label: "Trazo continuo y recorrido de la S" },
  { number: "TV", edition: "crt", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto · TV · Cierre conjunto" },
  { number: "TV", edition: "crt-sequential", entry: "v3", exit: "c", label: "Trazo continuo y encuentro del punto · TV · En dos tiempos" },
] as const;
const formatSeconds = (value: number) => `${value.toLocaleString("es", { maximumFractionDigits: 1 })} s`;

function MotionPlayer({ asset, onUse }: { asset: MotionAsset; onUse: (asset: MotionAsset) => void }) {
  const iframe = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const hovered = useRef(false);
  const hoverPlayback = useRef(false);
  const send = (command: string, value?: number | boolean) =>
    iframe.current?.contentWindow?.postMessage({ source: "servel-motion-control", command, value }, window.location.origin);

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== iframe.current?.contentWindow || event.data?.source !== "servel-motion") return;
      setPlaying(Boolean(event.data.playing));
      setTime(Number(event.data.time) || 0);
      setReady(true);
    };
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  return (
    <article
      className="overflow-hidden rounded-xl border border-border bg-card"
      aria-label={asset.title}
      onPointerEnter={event => {
        if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        hovered.current = true;
        if (ready && !failed && !playing && !(asset.playback === "once" && time >= asset.duration - 0.01)) {
          hoverPlayback.current = true;
          send(asset.playback === "once" ? "play" : "restart");
        }
      }}
      onPointerLeave={() => {
        hovered.current = false;
        if (hoverPlayback.current) {
          hoverPlayback.current = false;
          if (asset.playback !== "once") {
            send("pause");
            send("seek", asset.kind === "splash" ? (asset.posterTime ?? 1.8) : 0);
          }
        }
      }}
    >
      <div className={`flex items-center justify-center bg-muted/35 px-4 py-6 ${asset.kind === "splash" ? "min-h-72" : "h-[360px]"}`}>
        <div
          className={`relative w-full overflow-hidden ${asset.kind === "splash" ? "max-w-[200px] rounded-[24px] border border-border bg-white shadow-elevation-1" : "h-full max-w-[340px] rounded-lg"}`}
          style={asset.kind === "splash" ? { aspectRatio: `${asset.width} / ${asset.height}` } : undefined}
        >
          {asset.kind === "splash" && <img src={motionUrl("home-preview.png")} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />}
          {failed ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background p-4 text-center text-xs">
              No se pudo cargar la animación.
              <Button variant="outline" size="sm" onClick={() => { setFailed(false); if (iframe.current) iframe.current.src = motionUrl(`${asset.id}.html?autoplay=0`); }}>Reintentar</Button>
            </div>
          ) : (
            <iframe
              ref={iframe}
              src={motionUrl(`${asset.id}.html?autoplay=0`)}
              title={`Animación: ${asset.title}`}
              className="pointer-events-none absolute inset-0 h-full w-full border-0"
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin"
              loading="lazy"
              onLoad={() => {
                setReady(true);
                send("loop", asset.kind === "illustration" && asset.playback !== "once");
                if (hovered.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  hoverPlayback.current = true;
                  send(asset.playback === "once" ? "play" : "restart");
                }
              }}
              onError={() => setFailed(true)}
            />
          )}
        </div>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <h3 className="text-sm font-semibold">{asset.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {asset.kind === "splash" ? `Entrada + reposo + salida · ${formatSeconds(asset.movement)}` : asset.playback === "once" ? `Una vez · ${formatSeconds(asset.duration)} · Pose final fija` : asset.pause === 0 ? asset.flashInterval ? `Movimiento continuo · Flash cada ${formatSeconds(asset.flashInterval)}` : `Movimiento continuo · Ciclo de ${formatSeconds(asset.duration)}` : `${formatSeconds(asset.movement)} de movimiento + ${formatSeconds(asset.pause)} de pausa`}
          </p>
        </div>
        <div className="flex items-center gap-1 border-t border-border pt-3">
          <Button size="icon" variant="secondary" className="h-8 w-8 shrink-0" disabled={!ready || failed} onClick={() => { hoverPlayback.current = false; send(playing ? "pause" : "play"); }} aria-label={`${playing ? "Pausar" : "Reproducir"} ${asset.title}`} title={playing ? "Pausar" : "Reproducir"}>
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button size="sm" variant="ghost" className="h-8 px-1.5 text-xs" onClick={() => onUse(asset)}>Usar en app</Button>
          <Button size="sm" variant="ghost" className="h-8 px-1.5 text-xs" asChild><a href={motionUrl(`${asset.id}.svg`)} download aria-label={`Descargar SVG de ${asset.title}`}><Download /> SVG</a></Button>
        </div>
      </div>
    </article>
  );
}

function Integration({ assets, selected, onSelect }: { assets: MotionAsset[]; selected: string; onSelect: (id: string) => void }) {
  const asset = assets.find(a => a.id === selected) ?? assets[0];
  const [platform, setPlatform] = useState("kotlin");
  const [copied, setCopied] = useState(false);
  const code = platform === "kotlin" ? kotlinExample(asset) : flutterExample(asset);
  useEffect(() => { setCopied(false); }, [selected, platform]);
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({ title: "Código copiado", description: "Descargá también el HTML de esta animación." });
    } catch {
      toast({ title: "No se pudo copiar", description: "Podés seleccionar el código o descargar el paquete completo.", variant: "destructive" });
    }
  };
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-lg">Llevar una animación a tu app</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Cada archivo reúne el dibujo y la animación vectorial para reproducirlos con un WebView local, sin conexión.</p>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium" id="motion-asset-label">Animación</label>
        <Select value={asset.id} onValueChange={onSelect}><SelectTrigger aria-labelledby="motion-asset-label"><SelectValue /></SelectTrigger><SelectContent>{assets.map(a => <SelectItem key={a.id} value={a.id}>{a.kind === "splash" ? `${a.title} · ${a.variant ?? `${a.entry?.toUpperCase()} + ${a.exit?.toUpperCase()}`}` : a.title}</SelectItem>)}</SelectContent></Select>
      </div>
      <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed">
        <li>Descargá el HTML de la animación. Incluye el dibujo y el reproductor.</li>
        <li>Copialo a <code className="break-all text-xs">{platform === "kotlin" ? "app/src/main/assets/motion/" : "assets/motion/"}</code>.</li>
        <li>Agregá las dependencias indicadas en el ejemplo y copiá el reproductor.</li>
      </ol>
      <div className="flex flex-wrap gap-3">
        <Button asChild><a href={motionUrl(`${asset.id}.html`)} download><Download /> Descargar HTML</a></Button>
        <Button variant="outline" asChild><a href={motionUrl("servel-motion.zip")} download><Download /> Paquete completo</a></Button>
      </div>
      <Tabs value={platform} onValueChange={setPlatform}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList aria-label="Plataforma de integración"><TabsTrigger value="kotlin">Kotlin · Compose</TabsTrigger><TabsTrigger value="flutter">Flutter</TabsTrigger></TabsList>
          <Button variant="outline" size="sm" onClick={copyCode}><Copy /> <span aria-live="polite">{copied ? "Copiado" : "Copiar código"}</span></Button>
        </div>
        <pre className="mt-4 max-h-[520px] overflow-auto rounded-xl border border-border bg-muted/40 p-4 text-xs leading-relaxed" tabIndex={0} aria-label={`Ejemplo de integración en ${platform}`}><code>{code}</code></pre>
      </Tabs>
      <div className="space-y-3 rounded-xl border border-border p-5 text-sm leading-relaxed text-muted-foreground">
        <p><strong className="text-foreground">Entrada y salida juntas.</strong> El splash se reproduce una vez. Al terminar la salida envía <code>completed</code>; usá ese evento para mostrar la Home, el registro o el destino que corresponda. Cada ficha indica el tiempo hasta completar la salida. La Home de las muestras es solo una referencia y permanece visible brevemente al final de la demostración.</p>
        <p><strong className="text-foreground">Ilustraciones.</strong> Cada ficha indica si el movimiento es continuo, incluye una pausa o se reproduce una sola vez. Podés pausarlas con <code>window.ServelMotion.pause()</code>.</p>
        <p><strong className="text-foreground">Movimiento reducido.</strong> El reproductor muestra una pose estática y permite continuar. Los ejemplos móviles trasladan esa preferencia al reproductor.</p>
        <p>En Android 12 o posterior, esta secuencia de marca va dentro de la aplicación, después del splash del sistema. No reemplaza la API SplashScreen.</p>
        <p>Integración mediante WebView, no Lottie ni AnimatedVectorDrawable. Los ejemplos deben verificarse en tu proyecto y dispositivos de destino.</p>
        <div className="flex flex-wrap gap-4 text-xs"><a className="underline underline-offset-4" href="https://developer.android.com/develop/ui/views/layout/webapps/load-local-content" target="_blank" rel="noreferrer">Documentación Android</a><a className="underline underline-offset-4" href="https://pub.dev/packages/webview_flutter" target="_blank" rel="noreferrer">Documentación Flutter</a><a className="underline underline-offset-4" href={motionUrl("README.md")} download>Guía de descarga</a></div>
      </div>
    </div>
  );
}

export default function MotionSection() {
  const [assets, setAssets] = useState<MotionAsset[]>([]);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [tab, setTab] = useState("library");
  const [selected, setSelected] = useState("splash-v3-c-line-v2-perla");
  const integrationRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    fetch(motionUrl("manifest.json"), { signal: controller.signal }).then(r => { if (!r.ok) throw new Error("manifest"); return r.json(); }).then(data => {
      if (!Array.isArray(data) || data.length === 0) throw new Error("empty");
      setAssets(data);
    }).catch(e => { if (e.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, [retry]);
  const useAsset = (asset: MotionAsset) => {
    setSelected(asset.id); setTab("integration");
    requestAnimationFrame(() => integrationRef.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  };
  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-widest text-primary">Expression</p>
        <h1 className="font-display-xl mb-3 text-3xl md:text-4xl">Motion</h1>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">Las animaciones de Servel, reunidas en un solo lugar. Reproducí cada versión o llevala a tu app.</p>
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="mb-8" aria-label="Contenido de Motion"><TabsTrigger value="library">Biblioteca</TabsTrigger><TabsTrigger value="integration">Kotlin / Flutter</TabsTrigger><TabsTrigger value="foundations">Fundamentos</TabsTrigger></TabsList>
        <TabsContent value="library" className="space-y-12">
          <SpecialistCardMotion />
          <article className="mt-5 overflow-hidden rounded-xl border border-border bg-card md:grid md:grid-cols-[minmax(250px,340px)_1fr]">
            <div className="bg-muted/35">
              <iframe
                title="Prototipo de agendamiento del especialista"
                src={motionUrl("flujo-agendamiento.html")}
                className="h-[540px] w-full border-0"
                sandbox="allow-scripts"
                loading="lazy"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
              <h3 className="text-lg font-semibold">Agendar servicio</h3>
              <p className="max-w-md text-sm text-muted-foreground">Toca «Agendar servicio» para ver cómo sube el fondo celeste, aparece la ilustración y la confirmación se contrae hacia «Próximo compromiso».</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" asChild><a href={motionUrl("flujo-agendamiento.html")} target="_blank" rel="noreferrer">Abrir prototipo</a></Button>
                <Button variant="ghost" size="sm" asChild><a href={motionUrl("flujo-agendamiento.html")} download><Download /> HTML</a></Button>
              </div>
            </div>
          </article>
          {error ? <div role="alert" className="space-y-3 rounded-xl border border-border p-6"><p>No se pudo cargar la biblioteca.</p><Button variant="outline" onClick={() => setRetry(v => v + 1)}>Reintentar</Button></div> : assets.length === 0 ? <p role="status" className="text-sm text-muted-foreground">Cargando animaciones…</p> : <>
            <section className="space-y-8" aria-labelledby="splash-heading">
              <div><h2 id="splash-heading" className="font-display text-lg">Splashes</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Propuestas históricas y actuales, reunidas para comparar. Cada versión incluye la entrada y la salida en una sola animación.</p></div>
              {splashVersions.map((version) => (
                <div key={`${version.entry}-${version.exit}-${version.edition}`} className="space-y-4">
                  <h3 className="text-sm font-medium"><span className="mr-2 text-muted-foreground">{version.number}</span>{version.label}</h3>
                  {version.edition === "line-v2" && <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">El punto toma un pequeño impulso hacia arriba y colapsa sobre su propio centro al cerrar. La S conserva su movimiento y el fondo da paso a la Home.</p>}
                  <div className="grid gap-4 min-[540px]:grid-cols-2 lg:grid-cols-3">{assets.filter(a => a.kind === "splash" && a.entry === version.entry && a.exit === version.exit && (a.edition ?? "original") === version.edition).map(a => <MotionPlayer key={a.id} asset={a} onUse={useAsset} />)}</div>
                </div>
              ))}
            </section>
            <section className="space-y-5" aria-labelledby="illustration-heading"><div><h2 id="illustration-heading" className="font-display text-lg">Ilustraciones</h2><p className="mt-2 text-sm text-muted-foreground">El ritmo de cada animación está indicado en su ficha.</p></div><div className="grid gap-4 sm:grid-cols-2">{assets.filter(a => a.kind === "illustration").map(a => <MotionPlayer key={a.id} asset={a} onUse={useAsset} />)}</div></section>
          </>}
        </TabsContent>
        <TabsContent value="integration"><div ref={integrationRef} className="scroll-mt-24">{assets.length > 0 ? <Integration assets={assets} selected={selected} onSelect={setSelected} /> : <p className="text-sm text-muted-foreground">Abrí la biblioteca para cargar las animaciones.</p>}</div></TabsContent>
        <TabsContent value="foundations"><MotionFoundations /></TabsContent>
      </Tabs>
    </div>
  );
}
