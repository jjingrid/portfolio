import OneBookCover from "./OneBookCover"
import { PROJECTS } from "../lib/projects"
import { img } from "../lib/site"

// Start on the story of the day, then show the flow in order.
// character cards cropped from the rulebook spread: [x %, y %] background positions
const TWIN_CARDS: [number, number][] = [[5, 76.4], [33.3, 23.3], [5, 23.3], [33.3, 49.8], [33.3, 76.4]]

const covers = {
    "/work/common-ground": (
        <div className="work-row__cover work-row__cover--storefront" role="img" aria-label="Common Ground café storefront" style={{ backgroundImage: `url(${img("k1o3XsQC9q7br0WiUQaWNQLgIs.jpg")})` }} />
    ),
    "/work/aftertaste": (
        <div className="work-row__cover work-row__cover--at" role="img" aria-label="Aftertaste app screens">
            <span className="atc__blob atc__blob--1" /><span className="atc__blob atc__blob--2" /><span className="atc__blob atc__blob--3" />
            <div className="atc__row">
                {[1, 4, 8].map((n) => <img key={n} src={img(`aftertaste/phone-${n}.webp`)} alt="" width={560} height={1149} loading="lazy" />)}
            </div>
        </div>
    ),
    "/work/onebook": <OneBookCover />,
    "/work/twin-paths-of-fate": (
        <div className="work-row__cover work-row__cover--twin" role="img" aria-label="Twin Paths of Fate character cards">
            {TWIN_CARDS.map(([x, y], i) => <span key={i} className={"twc__card twc__card--" + (i + 1)} style={{ backgroundImage: `url(${img("WnBbA9nxMf4dyExOuSgi7TDM3c.jpg")})`, backgroundPosition: `${x}% ${y}%` }} />)}
        </div>
    ),
    "/sock-goblin": (
        <div className="work-row__cover work-row__cover--sock-goblin">
            <img src="/sock-goblin/assets/snowy-house.webp" alt="Piggy beside the snowy Sock Goblin house" width="1040" height="700" loading="lazy" />
            <img className="work-row__pig" src="/sock-goblin/assets/winter-pig.webp" alt="" width="1040" height="700" loading="lazy" />
        </div>
    ),
}

export default function ProjectList({ heading: Heading, selectedOnly = false, playableOnly = false }: { heading: "h2" | "h3"; selectedOnly?: boolean; playableOnly?: boolean }) {
    const projects = PROJECTS.filter((project) =>
        (!selectedOnly || project.selected) && (!playableOnly || "playable" in project),
    )
    return (
        <div className="selected__list">
            {projects.map((project, index) => (
                <article className={index % 2 ? "work-row work-row--reverse" : "work-row"} key={project.path}>
                    {covers[project.path]}
                    <div className="work-row__body">
                        <Heading className="work-row__title">{project.title}{"inProgress" in project && <span className="work-row__wip"><span aria-hidden="true" />In progress</span>}</Heading>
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
