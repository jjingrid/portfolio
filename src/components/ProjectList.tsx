import PhoneTrio from "./PhoneTrio"
import { PROJECTS } from "../lib/projects"
import { img } from "../lib/site"

// Start on the story of the day, then show the flow in order.
const AFTERTASTE_SCREENS = Array.from({ length: 8 }, (_, index) => img(`aftertaste/phone-${index + 1}.webp`))

// The redesigned OneBook flow, from home to booked.
const ONEBOOK_SCREENS = Array.from({ length: 9 }, (_, index) => `/assets/booking/step-${index + 1}-after.webp`)

const covers = {
    "/work/common-ground": (
        <div className="work-row__cover work-row__cover--storefront" role="img" aria-label="Common Ground café storefront" style={{ backgroundImage: `url(${img("k1o3XsQC9q7br0WiUQaWNQLgIs.jpg")})` }} />
    ),
    "/work/aftertaste": (
        <div className="work-row__cover work-row__cover--phones">
            <PhoneTrio screens={AFTERTASTE_SCREENS} label="Aftertaste app screens" />
        </div>
    ),
    "/work/onebook": (
        <div className="work-row__cover work-row__cover--phones">
            <PhoneTrio screens={ONEBOOK_SCREENS} label="OneBook app screens" ratio={[402, 874]} />
        </div>
    ),
    "/work/twin-paths-of-fate": (
        <div className="work-row__cover work-row__cover--pending">
        </div>
    ),
    "/sock-goblin": (
        <div className="work-row__cover work-row__cover--sock-goblin">
            <img src="/sock-goblin/assets/snowy-house.webp" alt="Piggy beside the snowy Sock Goblin house" width="1040" height="700" loading="lazy" />
            <img className="work-row__pig" src="/sock-goblin/assets/winter-pig.webp" alt="" width="1040" height="700" loading="lazy" />
        </div>
    ),
}

export default function ProjectList({ heading: Heading, selectedOnly = false }: { heading: "h2" | "h3"; selectedOnly?: boolean }) {
    const projects = selectedOnly ? PROJECTS.filter((project) => project.selected) : PROJECTS
    return (
        <div className="selected__list">
            {projects.map((project, index) => (
                <article className={index % 2 ? "work-row work-row--reverse" : "work-row"} key={project.path}>
                    {covers[project.path]}
                    <div className="work-row__body">
                        <Heading className="work-row__title">{project.title}</Heading>
                        <p className="work-row__desc">{project.description}</p>
                        <div className="tags">
                            {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                        </div>
                        {"comingSoon" in project ? (
                            <span className="work-row__more t-muted">Coming soon</span>
                        ) : "playable" in project ? (
                            <a className="work-row__more" href={project.path} data-native-navigation aria-label={`Play ${project.title}`}>
                                <span>Play game</span>
                            </a>
                        ) : (
                            <a className="work-row__more" href={project.path} aria-label={`View case study for ${project.title}`}>
                                <span>View case study</span>
                            </a>
                        )}
                    </div>
                </article>
            ))}
        </div>
    )
}
