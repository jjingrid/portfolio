import ProjectList from "../components/ProjectList"

export default function Work() {
    return (
        <main className="work-page work-page--projects">
            <div className="work-page__body">
                <h1 className="work-page__title">All work</h1>
                <ProjectList heading="h2" />
            </div>
        </main>
    )
}
