import { createRoot } from "react-dom/client"
import { SiteBar, SiteFooter } from "./components/Site"
import "./site-frame.css"

createRoot(document.getElementById("sock-header")!).render(<SiteBar />)
createRoot(document.getElementById("sock-footer")!).render(<SiteFooter />)
