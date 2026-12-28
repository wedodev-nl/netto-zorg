import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App"
import { DEF, migrate } from "./lib/engine.js"
const root = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)")
let pref: string | null = null
const theme = () => root.classList.toggle("dark", (pref ?? root.dataset.theme ?? (mq.matches ? "dark" : "light")) === "dark")
const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || "null") } catch { return null } }
const start = (d: any) => {
  let s = d?.people ? d : read("nettopolis")
  if (!s?.people?.length) {
    const old = d?.ctl != null ? d : read("zorg2027")
    s = { people: [{ id: "p1", name: "Ik", S: old ? migrate(old) : { ...DEF } }], cur: "p1", ed: old?.ed ?? {}, theme: null }
  }
  s = { ...s, ed: s.ed ?? {}, people: s.people.map((p: any) => ({ ...p, S: { ...DEF, ...p.S } })) }
  pref = s.theme ?? null; theme()
  createRoot(document.getElementById("root")!).render(<App initial={s} />)
}
theme(); mq.addEventListener("change", theme)
window.addEventListener("np-theme", (e: any) => { pref = e.detail; theme() })
new MutationObserver(theme).observe(root, { attributes: true, attributeFilter: ["data-theme"] })
const hot = (window as any).claude?.hot
hot?.ready ? hot.ready(start) : start(hot?.data)
