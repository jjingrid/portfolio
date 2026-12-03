import ProjectList from "../components/ProjectList"
import { HomeFooter, SiteBar } from "../components/Site"

export default function Work() {
    return (
        <>
            <SiteBar back="/" />
            <main className="work-index">
                <h1 className="selected__title">All work</h1>
                <ProjectList heading="h2" />
            </main>
            <HomeFooter />
        </>
    )
}
