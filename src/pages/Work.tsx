import ProjectGallery from "../components/ProjectGallery"
import { HomeFooter } from "../components/Site"

export default function Work() {
    return (
        <>
            <main className="work-page">
                <div className="work-page__body">
                    <h1 className="work-page__title">All work</h1>
                    <ProjectGallery />
                </div>
            </main>
            <HomeFooter />
        </>
    )
}
