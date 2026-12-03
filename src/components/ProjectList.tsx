import BookingScreens from "./BookingScreens"
import PhoneTrio from "./PhoneTrio"
import SkeletonCards from "./SkeletonCards"
import { PROJECTS } from "../lib/projects"
import { img } from "../lib/site"

// Start on the story of the day, then show the flow in order.
const AFTERTASTE_SCREENS = Array.from({ length: 8 }, (_, index) => img(`aftertaste/phone-${index + 1}.webp`))

const covers = {
    "/work/common-ground": (
        <div className="work-row__cover work-row__cover--storefront" role="img" aria-label="Common Ground café storefront" style={{ backgroundImage: `url(${img("k1o3XsQC9q7br0WiUQaWNQLgIs.jpg")})` }} />
    ),
    "/work/aftertaste": (
        <div className="work-row__cover work-row__cover--phones">
            <PhoneTrio screens={AFTERTASTE_SCREENS} label="Aftertaste app screens" />
        </div>
    ),
    "/work/booking-me": (
        <div className="work-row__cover work-row__cover--preview">
            <BookingScreens label="" />
        </div>
    ),
    "/work/twin-paths-of-fate": (
        <div className="work-row__cover work-row__cover--pending">
            <p className="t-meta">In progress</p>
            <SkeletonCards count={1} ratio={2.25} top={0} />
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
                            <span className="work-row__more t-muted">coming soon</span>
                        ) : (
                            <a className="work-row__more" href={project.path} aria-label={`view case study for ${project.title}`}>
                                <span>view case study</span>
                            </a>
                        )}
                    </div>
                </article>
            ))}
        </div>
    )
}
