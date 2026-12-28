import * as React from "react"
import { ChevronRight, Columns3, X, Minus, Moon, Pencil, Plus, RotateCcw, Sun, TriangleAlert, UserPlus } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import * as E from "@/lib/engine.js"
const { eur, DEF } = E
type Any = any
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

function Stepper({ id, label, hint, value, max, set }: Any) {
  return (
    <div role="group" aria-labelledby={id} className="flex items-center justify-between gap-3 py-3 md:py-2">
      <div className="min-w-0"><div id={id} className="font-medium">{label}</div>{hint && <div className="text-sm text-muted-foreground">{hint}</div>}</div>
      <div className="flex shrink-0 items-center">
        <Button variant="outline" size="icon" className="size-11" aria-label={`${label}: één minder`} disabled={value <= 0} onClick={() => set(value - 1)}><Minus /></Button>
        <output className="w-11 text-center text-lg font-semibold tabular-nums" aria-live="polite">{value}</output>
        <Button variant="outline" size="icon" className="size-11" aria-label={`${label}: één meer`} disabled={value >= max} onClick={() => set(value + 1)}><Plus /></Button>
      </div>
    </div>
  )
}
function Toggle({ id, label, hint, checked, set }: Any) {
  return (
    <Label htmlFor={id} className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-3 text-base font-medium leading-snug">
      <span>{label}{hint && <span className="block text-sm font-normal text-muted-foreground">{hint}</span>}</span>
      <Switch id={id} checked={checked} onCheckedChange={set} className="scale-125 mr-1" />
    </Label>
  )
}
const Diff = ({ d }: { d: number }) => Math.abs(d) < 0.5
  ? <Badge variant="secondary" className="text-[13px]">gelijk aan nu</Badge>
  : <Badge variant="secondary" className={cn("text-[13px]", d < 0 && "bg-lemon text-[#15172b]")}>{eur(Math.abs(d))} {d < 0 ? "goedkoper" : "duurder"}</Badge>

function Pas({ r, who, onOpen }: Any) {
  const { top, now } = r, name = now && [now.v.n, now.mods].filter(Boolean).join(": "), save = now ? now.net - top.net : 0
  return (
    <section aria-label="Laagste netto kosten" className="flex flex-col gap-4">
      <div className="flex min-h-[290px] flex-col justify-between gap-6 rounded-2xl bg-pas p-6 text-white sm:p-7">
        <div>
          <p className="text-white/85">Laagste netto kosten voor {who}</p>
          <p className="text-4xl font-bold tracking-tight sm:text-5xl">{top.v.n}</p>
          <p className="mt-2 max-w-[42ch] text-white/90">{[top.s.b, top.mods].filter(Boolean).join(" + ")}</p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="flex gap-8">
            <div><p className="text-2xl font-semibold tabular-nums">{eur(top.pm, 2)}</p><p className="text-sm text-white/85">premie per maand</p></div>
            <div><p className="text-2xl font-semibold tabular-nums">{eur(top.net)}</p><p className="text-sm text-white/85">netto per jaar</p></div>
          </div>
          <Button size="lg" className="h-11 bg-white text-[#15172b] hover:bg-white/90" onClick={() => onOpen(top)}>Bekijk en pas aan</Button>
        </div>
      </div>
      <p className="text-lg leading-snug" aria-live="polite">
        {!now ? <>Kies wat je nu hebt en je ziet hoeveel overstappen scheelt.</> : save > 0.5 ? <>Dat is <strong className="rounded bg-lemon px-1.5 py-0.5 text-[#15172b]">{eur(save)} per jaar goedkoper</strong> dan de huidige verzekering ({name}, netto {eur(now.net)}).</> : <>De huidige verzekering ({name}) is bij dit gebruik al even voordelig: netto {eur(now.net)} per jaar.</>}
        {!top.ok && <span className="mt-1 block text-base text-muted-foreground">Controleer bij {top.v.n} of deze modules samen kunnen.</span>}
      </p>
    </section>
  )
}

function Pick({ id, label, value, onChange, items }: Any) {
  return <div className="grid gap-1.5"><Label htmlFor={id} className="text-base">{label}</Label>
    <Select value={value} onValueChange={onChange}><SelectTrigger id={id} className="h-11! w-full text-base"><SelectValue /></SelectTrigger>
      <SelectContent>{items.map(([v, l]: Any) => <SelectItem key={v} value={v} className="min-h-10 text-base">{l}</SelectItem>)}</SelectContent></Select></div>
}
function Now({ S, set }: Any) {
  const w = S.now, v: Any = w && E.D.find((x: Any) => x.n === w.v), s = v && (v.sets[w.s] ?? v.sets[0]), all = { ...S, all: 1 }
  const ex = s ? E.extras(s) : [], as = ex.find((a: Any) => E.label(a) === w?.a) ?? [], ts = s ? s.t.filter((t: Any) => E.canTand(t, as, all)) : [], c = E.current(S)
  const up = (p: Any) => set({ now: { ...w, ...p } })
  return (
    <Card className="mb-6 gap-4 shadow-none">
      <CardHeader><CardTitle className="text-xl"><h2>Wat heb je nu?</h2></CardTitle></CardHeader>
      <CardContent className="grid gap-4">
        <Pick id="nv" label="Verzekeraar" value={w?.v ?? "geen"} onChange={(x: string) => set({ now: x === "geen" ? null : { v: x, s: 0, a: "", t: "" } })}
          items={[["geen", "Niet ingevuld"], ...E.D.map((x: Any) => x.n).sort((a: string, b: string) => a.localeCompare(b, "nl")).map((n: string) => [n, n])]} />
        {v && v.sets.length > 1 && <Pick id="ns" label="Basisverzekering" value={String(w.s)} onChange={(x: string) => up({ s: +x, a: "", t: "" })} items={v.sets.map((q: Any, i: number) => [String(i), q.b])} />}
        {v && ex.length > 1 && <Pick id="na" label="Aanvullend pakket" value={E.label(as) || "geen"} onChange={(x: string) => up({ a: x === "geen" ? "" : x })} items={ex.map((a: Any) => [E.label(a) || "geen", E.label(a) || "Geen"])} />}
        {v && ts.length > 0 && <Pick id="nt" label="Tandpakket" value={ts.some((t: Any) => t.n === w.t) ? w.t : "geen"} onChange={(x: string) => up({ t: x === "geen" ? "" : x })} items={[["geen", "Geen"], ...ts.map((t: Any) => [t.n, t.n + (t.old ? " (bestaande klanten)" : "")])]} />}
        {c ? <p className="text-muted-foreground">In 2027 {eur(c.pm, 2)} per maand, netto {eur(c.net)} per jaar.</p> : <p className="text-sm text-muted-foreground">Staat je verzekeraar er niet bij, laat dit dan leeg. Vergelijken werkt ook zonder.</p>}
      </CardContent>
    </Card>
  )
}

function Use({ S, set, reset }: Any) {
  // hoger dan het scherm? dan blijft de onderkant staan in plaats van de bovenkant
  const [more, setMore] = React.useState(false)
  const box = React.useRef<HTMLDivElement>(null), [h, setH] = React.useState(0)
  React.useEffect(() => { const o = new ResizeObserver(() => box.current && setH(box.current.offsetHeight)); o.observe(box.current!); return () => o.disconnect() }, [])
  return (
    <Card ref={box} style={{ "--h": `${h}px` } as Any} className="gap-2 shadow-none md:sticky md:top-[min(1rem,calc(100dvh-var(--h)-5.5rem))] md:py-5">
      <CardHeader><CardTitle className="text-xl"><h2>Wat gebruik je per jaar?</h2></CardTitle><CardDescription className="text-base">De uitkomst past zich direct aan.</CardDescription></CardHeader>
      <CardContent className="divide-y">
        <Stepper id="ctl" label="Controles" hint="bij de tandarts" value={S.ctl} max={4} set={(v: number) => set({ ctl: v })} />
        <div className="py-3">
          <div className="flex justify-between gap-3"><span id="min" className="font-medium">Gebitsreiniging</span><span className="text-lg font-semibold tabular-nums">{S.min} min</span></div>
          <p className="text-sm text-muted-foreground">Alle afspraken bij elkaar. Twee keer een half uur is 60.</p>
          <Slider aria-labelledby="min" value={[S.min]} max={120} step={5} onValueChange={([v]) => set({ min: v })} className="py-4 [&_[data-slot=slider-thumb]]:size-7 [&_[data-slot=slider-track]]:h-2.5" />
        </div>
        <Stepper id="fys" label="Fysio" hint="behandelingen" value={S.fys} max={16} set={(v: number) => set({ fys: v })} />
        <Stepper id="vul" label="Vullingen" value={S.vul} max={4} set={(v: number) => set({ vul: v })} />
        <Stepper id="fot" label="Röntgenfoto's" value={S.fot} max={6} set={(v: number) => set({ fot: v })} />
        <Toggle id="jap" label="Spoedzorg buiten Europa volledig gedekt" hint="Voor reizen naar bijvoorbeeld Japan of de VS" checked={S.jap} set={(v: boolean) => set({ jap: v })} />
        <button type="button" onClick={() => setMore(true)} className="flex min-h-14 w-full items-center justify-between rounded-md text-left font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring">Meer instellingen<ChevronRight className="size-5 text-muted-foreground" aria-hidden /></button>
        <Dialog open={more} onOpenChange={setMore}><DialogContent className="max-h-[90dvh] overflow-y-auto">
          <DialogHeader className="text-left"><DialogTitle className="text-xl">Meer instellingen</DialogTitle><DialogDescription className="text-base">Wijzigingen rekenen direct mee.</DialogDescription></DialogHeader>
          <div className="divide-y">
              <Toggle id="zh" label="Alleen als elk ziekenhuis is vergoed" hint="Laat verzekeraars weg die nog onderhandelen" checked={S.zh} set={(v: boolean) => set({ zh: v })} />
              <Toggle id="jr" label="Ik betaal de premie per jaar" hint="Rekent 1 tot 4% korting op de basispremie" checked={S.jr} set={(v: boolean) => set({ jr: v })} />
              <Toggle id="hyg" label="Een mondhygiënist doet de reiniging" hint="Just Feel en Move noemen alleen de mondhygiënist" checked={S.hyg} set={(v: boolean) => set({ hyg: v })} />
              <div className="flex items-center justify-between gap-3 py-3"><span id="er" className="font-medium">Eigen risico</span>
                <ToggleGroup type="single" variant="outline" aria-labelledby="er" value={S.er} onValueChange={v => v && set({ er: v })}>{["400", "900"].map(x => <ToggleGroupItem key={x} value={x} className="h-11 px-4 text-base data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">€ {x}</ToggleGroupItem>)}</ToggleGroup></div>
              {[["zk", "Verwachte ziekenhuis- en medicijnkosten", "Telt mee tot je eigen risico"], ["pf", "Prijs per fysiobehandeling", "Schatting"], ["pv", "Prijs per vulling", "Vulling van twee vlakken"]].map(([k, l, h]) =>
                <div key={k} className="flex items-center justify-between gap-4 py-3"><Label htmlFor={k} className="block text-base leading-snug">{l}<span className="block text-sm font-normal text-muted-foreground">{h}</span></Label>
                  <div className="flex shrink-0 items-center gap-2">€<Input id={k} type="number" min={0} step="any" inputMode="decimal" className="h-11 w-24 text-base md:text-base" value={S[k]} onChange={e => set({ [k]: e.target.value })} /></div></div>)}
          </div>
          <DialogFooter><Button className="h-11 text-base" onClick={() => setMore(false)}>Klaar</Button></DialogFooter>
        </DialogContent></Dialog>
      </CardContent>
      <div className="mx-6 border-t pt-3"><Button variant="ghost" className="h-11 -ml-3 text-base" onClick={reset}><RotateCcw />Opnieuw beginnen</Button></div>
    </Card>
  )
}

function Ranking({ r, S, set, onOpen }: Any) {
  const total = E.care(S)
  return (
    <section>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div><h2 className="text-2xl font-bold tracking-tight">Alle verzekeraars op volgorde</h2><p className="text-muted-foreground">Per verzekeraar het pakket met de laagste kosten bij jouw gebruik. Netto is je premie min wat je terugkrijgt.</p></div>
      </div>
      <p className="mb-3 text-muted-foreground">Vink maximaal drie verzekeraars aan om ze naast elkaar te zetten.</p>
      <ol className="divide-y border-y">
        {r.list.map((x: Any) => { const c = x.cs[0], val = x.best; return (
          <li key={x.v.n} className="flex items-stretch"><Label className="flex w-11 shrink-0 cursor-pointer items-start justify-center pt-5"><Checkbox className="size-5" aria-label={`${x.v.n} vergelijken`} checked={S.cmp.some((q: Any) => q.v === x.v.n)} disabled={S.cmp.length >= 3 && !S.cmp.some((q: Any) => q.v === x.v.n)} onCheckedChange={on => set({ cmp: on ? [...S.cmp, E.pick(c)] : S.cmp.filter((q: Any) => q.v !== x.v.n) })} /></Label>
            <button onClick={() => onOpen(c)} className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)_auto_20px] items-center gap-x-4 gap-y-2 rounded-md px-1 py-4 text-left outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring sm:px-3">
            <span className="min-w-0"><span className="block text-lg font-semibold">{x.v.n}</span>
              <span className="block text-sm text-muted-foreground">{[c.s.b, c.mods].filter(Boolean).join(" + ")}</span></span>
            <span className="text-right"><span className="block text-xl font-bold tabular-nums">{eur(val)}</span><span className="block text-sm text-muted-foreground">{eur(c.pm, 2)} p/m</span></span>
            <ChevronRight className="size-5 text-muted-foreground" aria-hidden />
            <span className="col-span-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">{r.now && <Diff d={val - r.now.net} />}{total > 0 && <span className="text-muted-foreground">vergoedt {eur(c.back)} van je {eur(total)} aan zorg</span>}{!c.ok && <span className="flex items-center gap-1 text-muted-foreground"><TriangleAlert className="size-4" aria-hidden />combinatie controleren</span>}</span>
          </button></li>) })}
      </ol>
      {[[r.out.filter((x: Any) => x.h), "Daar lopen de onderhandelingen met een of meer ziekenhuizen nog."], [r.out.filter((x: Any) => !x.h), "Daar is geen volledige spoeddekking buiten Europa. Dekt je reisverzekering die medische kosten al, zet die eis dan uit."]].map(([l, t]: Any, i: number) => l.length > 0 &&
        <p key={i} className="mt-3 max-w-[70ch] text-muted-foreground">Niet in de lijst: {l.map((x: Any) => x.n).join(", ")}. {t}</p>)}
    </section>
  )
}

function Options({ title, value, onChange, items }: Any) {
  return (
    <fieldset><legend className="mb-2 text-lg font-semibold">{title}</legend>
      <RadioGroup value={value} onValueChange={onChange} className="gap-2" aria-label={title}>
        {items.map((o: Any) => { const id = title + o.key, on = o.key === value; return (
          <Label key={o.key} htmlFor={id} className={cn("grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-lg border p-3 text-base leading-snug", on && "border-primary ring-1 ring-primary")}>
            <RadioGroupItem id={id} value={o.key} className="mt-0.5 size-5" />
            <span><span className="font-medium">{o.name}</span><span className="block text-sm font-normal text-muted-foreground">{o.desc}</span></span>
            <span className="text-right text-sm font-semibold tabular-nums">{on ? <span className="text-primary">gekozen</span> : Math.abs(o.d) < 0.5 ? "gelijk" : <>{eur(Math.abs(o.d))}<span className="block font-normal text-muted-foreground">{o.d < 0 ? "goedkoper" : "duurder"}</span></>}</span>
          </Label>) })}
      </RadioGroup>
    </fieldset>
  )
}
const ROWS = [["ctl", "Controles"], ["min", "Gebitsreiniging"], ["vul", "Vullingen"], ["fot", "Röntgenfoto's"], ["fys", "Fysio"]]

function Detail({ sel, setSel, S, set, setEd, now }: Any) {
  const v = E.D.find((x: Any) => x.n === sel.v)!, s: Any = v.sets[sel.s] ?? v.sets[0], ex = E.extras(s)
  const as = ex.find((a: Any) => E.label(a) === sel.a) ?? [], ts = s.t.filter((t: Any) => E.canTand(t, as, S)), t = ts.find((x: Any) => x.n === sel.t) ?? null
  const c = E.calc(v, s, as, t, S), cost: Any = E.costs(S), rows = ROWS.filter(([k]) => cost[k] > 0), total = E.care(S)
  const pick = (a: Any) => { const nt = t && E.canTand(t, a, S) ? t : null; return E.calc(v, s, a, nt, S) }
  const k = E.ek(v, s, S), inf = E.info(v, s)
  const me = E.pick(c), inn = S.cmp.some((q: Any) => E.same(q, me))
  return (
    <>
      <SheetHeader className="border-b p-5 pr-14">
        <SheetTitle className="text-2xl">{v.n}</SheetTitle>
        <SheetDescription className="text-base">Kies een ander pakket en zie wat het per jaar scheelt.</SheetDescription>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-3" aria-live="polite">
          <div><span className="text-3xl font-bold tabular-nums">{eur(c.net)}</span> <span className="text-muted-foreground">netto per jaar</span></div>{now && <Diff d={c.net - now.net} />}
        </div>
        <Button variant="outline" className="mt-2 h-11 justify-self-start self-start text-base" disabled={!inn && S.cmp.length >= 3} onClick={() => set({ cmp: inn ? S.cmp.filter((q: Any) => !E.same(q, me)) : [...S.cmp, me] })}><Columns3 />{inn ? "Uit vergelijking halen" : S.cmp.length >= 3 ? "Vergelijking is vol (3)" : "Zet in vergelijking"}</Button>
      </SheetHeader>
      <div className="grid flex-1 content-start gap-7 overflow-y-auto p-5">
        {S.jap && !c.w && <p className="flex gap-2 rounded-lg border border-destructive p-3"><TriangleAlert className="mt-0.5 size-5 shrink-0 text-destructive" aria-hidden />Zonder buitenlandmodule vergoedt de basisverzekering spoedzorg buiten Europa maar tot het Nederlandse tarief.</p>}
        {!c.ok && <p className="flex gap-2 rounded-lg border p-3"><TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />Ik vond de losse premies, maar geen bevestiging dat deze modules samen kunnen. Controleer dat bij {v.n}.</p>}
        {v.sets.length > 1 && <Options title="Basisverzekering" value={String(sel.s)} onChange={(x: string) => setSel({ v: v.n, s: +x, a: "", t: "" })} items={v.sets.map((q: Any, i: number) => ({ key: String(i), name: q.b, desc: `${eur(E.bp(v, q, S), 2)} per maand, zonder aanvulling`, d: E.calc(v, q, [], null, S).net - c.net }))} />}
        {ts.length > 0 && <Options title="Tandarts" value={t?.n ?? "geen"} onChange={(x: string) => setSel({ ...sel, t: x === "geen" ? "" : x })}
          items={[{ key: "geen", name: "Geen tandpakket", desc: "Je betaalt de tandarts zelf", d: E.calc(v, s, as, null, S).net - c.net }, ...ts.map((q: Any) => ({ key: q.n, name: q.n, desc: `${eur(q.p, 2)} per maand. ${cap(E.desc(q))}`, d: E.calc(v, s, as, q, S).net - c.net }))]} />}
        {ex.length > 1 && <Options title={v.n === "Just" ? "Aanvullend pakket" : "Fysio en buitenland"} value={E.label(as) || "geen"} onChange={(x: string) => { const a = x === "geen" ? "" : x, n = ex.find((q: Any) => E.label(q) === a)!; setSel({ ...sel, a, t: t && E.canTand(t, n, S) ? t.n : "" }) }}
          items={ex.map((a: Any) => ({ key: E.label(a) || "geen", name: E.label(a) || "Geen aanvulling", desc: a.length ? `${eur(a.reduce((q: number, x: Any) => q + x.p, 0), 2)} per maand. ${cap(a.map(E.desc).filter(Boolean).join(", "))}` : "Alleen de basisverzekering", d: pick(a).net - c.net }))} />}
        <div><h3 className="mb-2 text-lg font-semibold">Zo komt het bedrag tot stand</h3>
          <Table className="text-base"><TableHeader><TableRow><TableHead className="px-0">Zorg</TableHead><TableHead className="text-right">Kost</TableHead><TableHead className="text-right">Vergoed</TableHead><TableHead className="px-0 text-right">Zelf</TableHead></TableRow></TableHeader>
            <TableBody className="tabular-nums">{rows.map(([q, l]) => <TableRow key={q}><TableCell className="px-0 whitespace-normal">{l}</TableCell><TableCell className="text-right">{eur(cost[q])}</TableCell><TableCell className="text-right">{eur((c.got as Any)[q])}</TableCell><TableCell className="px-0 text-right">{eur(cost[q] - (c.got as Any)[q])}</TableCell></TableRow>)}</TableBody>
            <TableFooter className="bg-transparent tabular-nums"><TableRow><TableCell className="px-0">Samen</TableCell><TableCell className="text-right">{eur(total)}</TableCell><TableCell className="text-right">{eur(c.back)}</TableCell><TableCell className="px-0 text-right">{eur(total - c.back)}</TableCell></TableRow></TableFooter></Table>
          {!!c.cap && <p className="mt-2 text-sm text-muted-foreground">Je bereikt hier het jaarmaximum van het tandpakket.</p>}
          <p className="mt-3">Premie {eur(c.prem)}{c.korting > 0 && <> (met {eur(c.korting)} jaarkorting)</>} − vergoed {eur(c.back)}{c.risk > 0 && <> + eigen risico {eur(c.risk)}</>} = <strong>{eur(c.net)}</strong></p></div>
        <div className="border-t pt-5"><h3 className="mb-2 text-lg font-semibold">Zorgverleners en contracten</h3>
          <p>{inf.h ? "Ziekenhuizen: deze verzekeraar zegt voor 2027 elk ziekenhuis te vergoeden, ook waar het contract nog niet rond is." : "Ziekenhuizen: deze verzekeraar is nog niet met elk ziekenhuis rond. Controleer dat van jou voordat je overstapt."}</p>
          <p className="mt-2">Andere zorg zonder contract: {inf.z ? <strong>{inf.z}</strong> : "percentage niet gevonden, kijk in de polisvoorwaarden"}{inf.z && " van het tarief waarmee de verzekeraar rekent"}.</p></div>
        <div className="border-t pt-5"><h3 className="mb-2 text-lg font-semibold">Overstappen naar {v.n}</h3>
          <ol className="list-decimal space-y-1.5 pl-5"><li>Zoek je huisarts, ziekenhuis en andere vaste zorgverleners op in de zorgzoeker van {v.n}, voor de polis {s.b}.</li>{new Date() < new Date(2027, 0, 1) ? <li>Sluit uiterlijk 31 december af. Je nieuwe verzekeraar zegt dan je oude basisverzekering op.</li> : <li>Heb je vóór 1 januari 2027 zelf opgezegd? Dan kun je tot en met 31 januari een nieuwe verzekering afsluiten. Anders kun je meestal pas eind 2027 weer overstappen.</li>}<li>Controleer of ook je oude aanvullende en tandverzekering zijn gestopt.</li></ol></div>
        <div className="grid gap-2 border-t pt-5"><Label htmlFor="ed" className="text-base">Basispremie {s.b} per maand</Label>
          <div className="flex items-center gap-2">€<Input key={k} id="ed" type="number" step="0.01" min={0} inputMode="decimal" className="h-11 w-32 text-base md:text-base" defaultValue={E.bp(v, s, S)} onChange={e => { const x = parseFloat(e.target.value), ed = { ...S.ed }; x > 0 ? ed[k] = x : delete ed[k]; setEd(ed) }} /></div>
          <p className="text-sm text-muted-foreground">Staat er op je offerte iets anders? Pas het hier aan.</p></div>
      </div>
    </>
  )
}

function Person({ dlg, setDlg, people, onSave, onDelete }: Any) {
  const p = people.find((x: Any) => x.id === dlg?.id), [name, setName] = React.useState(""), [ask, setAsk] = React.useState(false)
  React.useEffect(() => { setName(p?.name ?? ""); setAsk(false) }, [dlg])
  return (
    <Dialog open={!!dlg} onOpenChange={o => !o && setDlg(null)}><DialogContent>
      <form className="grid gap-5" onSubmit={e => { e.preventDefault(); if (name.trim()) onSave(name.trim().slice(0, 24)) }}>
        <DialogHeader><DialogTitle className="text-xl">{p ? "Persoon aanpassen" : "Persoon toevoegen"}</DialogTitle>
          <DialogDescription className="text-base">{p ? "Wijzig de naam of verwijder deze persoon." : "Iedereen heeft een eigen huidige verzekering en eigen zorggebruik."}</DialogDescription></DialogHeader>
        <div className="grid gap-2"><Label htmlFor="pn" className="text-base">Naam</Label><Input id="pn" autoFocus autoComplete="off" maxLength={24} className="h-11 text-base md:text-base" value={name} onChange={e => setName(e.target.value)} /></div>
        <DialogFooter className="sm:justify-between">
          {p && people.length > 1 ? <Button type="button" variant={ask ? "destructive" : "outline"} className="h-11 text-base" onClick={() => ask ? onDelete(p.id) : setAsk(true)}>{ask ? `Ja, verwijder ${p.name}` : "Verwijderen"}</Button> : <span />}
          <Button type="submit" className="h-11 text-base" disabled={!name.trim()}>{p ? "Opslaan" : "Toevoegen"}</Button>
        </DialogFooter>
      </form></DialogContent></Dialog>
  )
}

const CROWS = [["Tandartscontroles", "ctl"], ["Gebitsreiniging", "min"], ["Vullingen", "vul"], ["Röntgenfoto's", "fot"], ["Maximum tandzorg per jaar", "max"], ["Fysiobehandelingen", "fys"], ["Spoedzorg buiten Europa", "we"], ["Ziekenhuizen 2027", "zh"], ["Andere zorg zonder contract", "z"], ["Korting bij jaarbetaling", "k"]]
function Compare({ open, setOpen, S, set, now, onOpen }: Any) {
  const cols = [...(now ? [{ c: now, cur: true }] : []), ...S.cmp.map((w: Any) => ({ c: E.fromPick(w, S), w })).filter((x: Any) => x.c)], total = E.care(S)
  const min = Math.min(...cols.map((x: Any) => x.c.net)), cov = cols.map((x: Any) => E.cover(x.c)) as Any[]
  const money: Any[] = [["Premie per maand", (c: Any) => eur(c.pm, 2)], ["Premie per jaar", (c: Any) => eur(c.prem)], ["Vergoed bij jouw gebruik", (c: Any) => eur(c.back)], ["Zelf betalen aan zorg", (c: Any) => eur(total - c.back + c.risk)]]
  const th = "sticky left-0 z-10 w-[94px] min-w-[94px] bg-background py-3 pr-2 text-sm sm:text-base pl-0 text-left align-top font-medium whitespace-normal sm:w-[190px]", td = "min-w-[122px] px-1.5 py-3 align-top text-[15px] whitespace-normal sm:min-w-[148px] sm:px-2 sm:text-base"
  return (
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="flex max-h-[92dvh] max-w-[calc(100%-1rem)] flex-col gap-4 p-4 sm:max-w-5xl sm:p-6">
      <DialogHeader className="text-left"><DialogTitle className="pr-8 text-2xl">Pakketten naast elkaar</DialogTitle><DialogDescription className="text-base">Berekend met het ingevulde gebruik. Het laagste bedrag is geel.</DialogDescription></DialogHeader>
      {cols.length === 0 ? <p>Vink in de lijst maximaal drie verzekeraars aan.</p> :
      <div className="min-h-0 overflow-auto [&_[data-slot=table-container]]:overflow-visible"><Table className="text-base">
        <TableHeader><TableRow><TableHead className={th}>Pakket</TableHead>{cols.map((x: Any, i: number) => <TableHead key={i} className={cn(td, "h-auto text-foreground")}>
          <span className="flex items-start justify-between gap-2"><span><span className="block text-lg font-bold">{x.c.v.n}</span>{x.cur && <Badge variant="secondary" className="text-[13px]">heb je nu</Badge>}</span>
            {!x.cur && <Button variant="ghost" size="icon" className="-mt-2 size-11 shrink-0" aria-label={`${x.c.v.n} verwijderen`} onClick={() => set({ cmp: S.cmp.filter((q: Any) => q !== x.w) })}><X /></Button>}</span>
          <span className="mt-1 block text-sm font-normal text-muted-foreground">{[x.c.s.b, x.c.mods].filter(Boolean).join(" + ")}</span></TableHead>)}</TableRow></TableHeader>
        <TableBody className="tabular-nums">
          <TableRow><TableHead scope="row" className={th}>Netto per jaar</TableHead>{cols.map((x: Any, i: number) => <TableCell key={i} className={td}><span className={cn("text-xl font-bold", x.c.net - min < 0.5 && "rounded bg-lemon px-1.5 py-0.5 text-[#15172b]")}>{eur(x.c.net)}</span>{now && !x.cur && <span className="mt-1 block text-sm text-muted-foreground">{Math.abs(x.c.net - now.net) < 0.5 ? "gelijk aan nu" : `${eur(Math.abs(x.c.net - now.net))} ${x.c.net < now.net ? "goedkoper" : "duurder"}`}</span>}</TableCell>)}</TableRow>
          {money.map(([l, f]) => <TableRow key={l}><TableHead scope="row" className={th}>{l}</TableHead>{cols.map((x: Any, i: number) => <TableCell key={i} className={td}>{f(x.c)}</TableCell>)}</TableRow>)}
          {CROWS.map(([l, k]) => <TableRow key={k}><TableHead scope="row" className={th}>{l}</TableHead>{cov.map((q, i) => <TableCell key={i} className={cn(td, q[k] === "Niet vergoed" && "text-muted-foreground")}>{q[k]}</TableCell>)}</TableRow>)}
          <TableRow><TableHead scope="row" className={th}>Combinatie</TableHead>{cols.map((x: Any, i: number) => <TableCell key={i} className={td}>{x.cur ? "Heb je nu" : x.c.ok ? "Bevestigd" : "Nog controleren"}{!x.cur && <Button variant="outline" className="mt-2 flex h-11 text-base" onClick={() => { setOpen(false); onOpen(x.c) }}>Aanpassen</Button>}</TableCell>)}</TableRow>
        </TableBody></Table></div>}
    </DialogContent></Dialog>
  )
}

function Together({ rows, cur, go }: Any) {
  const all = rows.every((x: Any) => x.r.now), sum = rows.reduce((q: number, x: Any) => q + (x.r.now ? Math.max(0, x.r.now.net - x.r.top.net) : 0), 0)
  return (
    <section className="mb-8 border-y py-5"><h2 className="text-xl font-bold">Samen{all && sum > 0.5 && <>: <span className="rounded bg-lemon px-1.5 py-0.5 text-[#15172b]">{eur(sum)} per jaar te besparen</span></>}</h2>
      <Table className="mt-2 text-base"><TableHeader><TableRow><TableHead className="px-0">Persoon</TableHead><TableHead>Laagste kosten</TableHead><TableHead className="px-0 text-right">Scheelt</TableHead></TableRow></TableHeader>
        <TableBody>{rows.map(({ p, r }: Any) => <TableRow key={p.id}><TableCell className="px-0 whitespace-normal"><button className={cn("min-h-11 text-left underline underline-offset-4", p.id === cur && "font-semibold")} onClick={() => go(p.id)}>{p.name}</button></TableCell>
          <TableCell className="whitespace-normal">{r.top.v.n}<span className="block text-sm text-muted-foreground tabular-nums">{eur(r.top.pm, 2)} p/m</span></TableCell>
          <TableCell className="px-0 text-right font-semibold tabular-nums">{r.now ? eur(Math.max(0, r.now.net - r.top.net)) : <span className="font-normal text-muted-foreground">vul huidige in</span>}</TableCell></TableRow>)}</TableBody></Table>
    </section>
  )
}

export default function App({ initial }: Any) {
  const [st, setSt] = React.useState<Any>(initial), [sel, setSel] = React.useState<Any>(null), [dlg, setDlg] = React.useState<Any>(null), [cmpOpen, setCmpOpen] = React.useState(false), ref = React.useRef(st)
  const [dark, setDark] = React.useState(document.documentElement.classList.contains("dark"))
  ref.current = st
  const p = st.people.find((x: Any) => x.id === st.cur) ?? st.people[0], S = React.useMemo(() => ({ ...p.S, ed: st.ed }), [p, st.ed])
  const setS = (f: Any) => setSt((o: Any) => ({ ...o, people: o.people.map((x: Any) => x.id === p.id ? { ...x, S: f(x.S) } : x) }))
  const set = (q: Any) => setS((o: Any) => ({ ...o, ...q }))
  const rows = React.useMemo(() => st.people.map((q: Any) => ({ p: q, r: E.rank({ ...q.S, ed: st.ed }) })), [st.people, st.ed]), r = rows.find((x: Any) => x.p.id === p.id).r
  React.useEffect(() => { try { localStorage.setItem("nettopolis", JSON.stringify(st)) } catch {} }, [st])
  React.useEffect(() => {
    (window as Any).claude?.hot?.snapshot?.(() => ref.current)
    const m = new MutationObserver(() => setDark(document.documentElement.classList.contains("dark")))
    m.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] }); return () => m.disconnect()
  }, [])
  const theme = () => { const t = dark ? "light" : "dark"; setSt((o: Any) => ({ ...o, theme: t })); window.dispatchEvent(new CustomEvent("np-theme", { detail: t })) }
  const go = (id: string) => { setSel(null); setSt((o: Any) => ({ ...o, cur: id })) }
  const save = (name: string) => { setSt((o: Any) => { if (dlg.id) return { ...o, people: o.people.map((x: Any) => x.id === dlg.id ? { ...x, name } : x) }; const id = "p" + Date.now(); return { ...o, cur: id, people: [...o.people, { id, name, S: { ...DEF } }] } }); setDlg(null) }
  const del = (id: string) => { setSt((o: Any) => { const people = o.people.filter((x: Any) => x.id !== id); return { ...o, people, cur: people[0].id } }); setDlg(null) }
  const open = (c: Any) => setSel({ v: c.v.n, s: c.v.sets.indexOf(c.s), a: E.label(c.as), t: c.t?.n ?? "" })
  return (
    <div className="mx-auto max-w-[1180px] px-4 pt-4 pb-28 sm:px-8">
      <div className="mb-7 flex items-center justify-between border-b pb-3">
        <span className="text-2xl font-extrabold tracking-tight">Netto-zorg</span>
        <Button variant="outline" className="h-11 text-base" onClick={theme}>{dark ? <Sun /> : <Moon />}{dark ? "Licht" : "Donker"}</Button>
      </div>
      <header className="mb-6"><h1 className="text-3xl leading-[1.08] font-bold tracking-tight sm:text-[42px]">Wat kost je zorgverzekering onder de streep?</h1>
        <p className="mt-2 max-w-[62ch] text-lg text-muted-foreground">Vul per persoon in wat je hebt en gebruikt. Je ziet per verzekeraar wat je in 2027 netto betaalt.</p>
        <p className="mt-3 max-w-[75ch] text-muted-foreground"><strong className="font-semibold text-foreground">Dit is een indicatie, geen verzekeringsadvies.</strong> De tool vergelijkt {E.D.length} verzekeraars met gegevens van 28 december 2026. Controleer premie, voorwaarden en contracten bij de verzekeraar voordat je afsluit.</p></header>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Personen">
        <Tabs value={p.id} onValueChange={go} className="max-w-full"><TabsList className="h-auto! max-w-full flex-wrap justify-start">{st.people.map((x: Any) => <TabsTrigger key={x.id} value={x.id} className="h-11 flex-none px-4 text-base">{x.name}</TabsTrigger>)}</TabsList></Tabs>
        <Button variant="ghost" size="icon" className="size-11" aria-label={`${p.name} aanpassen`} onClick={() => setDlg({ id: p.id })}><Pencil /></Button>
        <Button variant="outline" className="h-11 text-base" onClick={() => setDlg({})}><UserPlus />Persoon toevoegen</Button>
      </div>
      {rows.length > 1 && <Together rows={rows} cur={p.id} go={go} />}
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-7 lg:grid-cols-[minmax(0,390px)_minmax(0,1fr)] lg:gap-x-10">
        <div className="md:col-start-2 md:row-start-1"><Pas r={r} who={p.name === "Ik" ? "mij" : p.name} onOpen={open} /></div>
        <div className="md:col-start-1 md:row-span-2 md:row-start-1"><Now S={S} set={set} /><Use S={S} set={set} reset={() => setS(() => ({ ...DEF }))} /></div>
        <div className="md:col-start-2 md:row-start-2"><Ranking r={r} S={S} set={set} onOpen={open} /></div>
      </div>
      <Accordion type="multiple" className="mt-12 border-t">
        {[["Hoe actueel zijn de prijzen?", "Niet live. Premies en vergoedingen zijn verzameld op 28 december 2026, en premies voor 2027 liggen het hele jaar vast. Ze komen uit het premieoverzicht van Pricewise, de vergoedingenoverzichten van Zorgwijzer en de websites van Just en FBTO. De premies van Just Smile (€ 8,95) en Just Tand 1 (€ 14,60) komen van opgaven van klanten. Wijkt een basispremie af, dan kun je die per verzekeraar aanpassen."],
          ["Waar blijven de gegevens?", "In deze browser. Wie de tool op een ander apparaat of met een eigen account opent, begint met een leeg profiel en ziet jouw invoer niet."],
          ["Met welke tarieven wordt gerekend?", "Met de wettelijke maximumtarieven van 2027: € 29,37 voor een controle, € 17,33 per 5 minuten gebitsreiniging en € 21,64 per kleine röntgenfoto. De prijs voor fysio is een schatting die je bij Meer instellingen kunt aanpassen."],
          ["Hoe werkt de korting bij jaarbetaling?", "De korting geldt hier alleen voor de basispremie. Of je aanvullende verzekering meetelt, verschilt per verzekeraar. De percentages komen van ZorgKiezer, de informatie over ziekenhuizen van Keuze.nl (stand 28 december 2026)."],
          ["Wat telt niet mee?", "Kronen, orthodontie, kraamzorg, brillen, alternatieve zorg en collectieve kortingen. Een onbekende minutenlimiet telt als geen limiet, een onbekende fotovergoeding als € 0. Onder meer CZ, DSW, ONVZ, Aevitae en Zorg en Zekerheid ontbreken. Controleer altijd de polisvoorwaarden en contracten voordat je afsluit."]]
          .map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="max-w-[72ch] text-base text-muted-foreground">{a}</AccordionContent></AccordionItem>)}
      </Accordion>
      <Compare open={cmpOpen} setOpen={setCmpOpen} S={S} set={set} now={r.now} onOpen={open} />
      {S.cmp.length > 0 ? <div className="fixed inset-x-0 bottom-0 z-40 bg-pas text-white"><div className="mx-auto flex min-h-16 max-w-[1180px] items-center justify-between gap-3 px-4 py-2.5 sm:px-8">
        <span className="min-w-0"><span className="block font-semibold">{S.cmp.length} van 3 gekozen</span><span className="block truncate text-sm text-white/85">{S.cmp.map((q: Any) => q.v).join(", ")}</span></span>
        <span className="flex shrink-0 gap-2"><Button variant="ghost" className="h-11 text-base text-white hover:bg-white/15 hover:text-white dark:hover:bg-white/15" onClick={() => set({ cmp: [] })}>Wissen</Button><Button className="h-11 bg-white text-base text-[#15172b] hover:bg-white/90" onClick={() => setCmpOpen(true)}>Vergelijk</Button></span></div></div> :
      <button onClick={() => open(r.top)} className="fixed inset-x-0 bottom-0 z-40 flex min-h-16 items-center justify-between gap-3 bg-pas px-5 py-3 text-left text-white lg:hidden">
        <span className="min-w-0"><span className="block truncate text-sm text-white/85">Laagste netto kosten voor {p.name === "Ik" ? "mij" : p.name}</span><span className="font-semibold">{r.top.v.n}</span></span><span className="shrink-0 text-right"><span className="block text-xl font-bold tabular-nums">{eur(r.top.net)}</span><span className="block text-sm text-white/85">netto per jaar</span></span></button>}
      <Sheet open={!!sel} onOpenChange={o => !o && setSel(null)}><SheetContent className="w-full gap-0 sm:max-w-[540px]">{sel && <Detail sel={sel} setSel={setSel} S={S} set={set} setEd={(ed: Any) => setSt((o: Any) => ({ ...o, ed }))} now={r.now} />}</SheetContent></Sheet>
      <Person dlg={dlg} setDlg={setDlg} people={st.people} onSave={save} onDelete={del} />
    </div>
  )
}
