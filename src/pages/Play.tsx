import ProjectList from "../components/ProjectList"

export default function Play() {
    return (
        <main className="work-page">
            <div className="work-page__body">
                <h1 className="work-page__title">Play</h1>
                <ProjectList heading="h2" playableOnly />
            </div>
        </main>
    )
}
