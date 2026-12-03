import * as React from "react"
import { PROJECTS } from "../lib/projects"
import { img } from "../lib/site"

const covers = {
    "/work/common-ground": "k1o3XsQC9q7br0WiUQaWNQLgIs.jpg",
    "/work/aftertaste": "aftertaste/phone-2.webp",
    "/work/booking-me": "booking/step-1-after.webp",
}

export default function ProjectGallery() {
    const [active, setActive] = React.useState<string>(PROJECTS[0].path)

    return (
        <div className="project-gallery">
            {PROJECTS.map((project, index) => {
                const expanded = project.path === active
                const panelId = `project-details-${index}`
                return (
                    <article
                        key={project.path}
                        className="project-gallery__card"
                        data-project={project.path.split("/").pop()}
                        data-expanded={expanded}
                        onPointerEnter={(event) => {
                            if (event.pointerType === "mouse") setActive(project.path)
                        }}
                    >
                        <img className="project-gallery__image" src={img(covers[project.path])} alt="" />
                        <div className="project-gallery__body">
                            <h2 className="project-gallery__title">
                                <button
                                    type="button"
                                    aria-expanded={expanded}
                                    aria-controls={panelId}
                                    onClick={() => setActive(project.path)}
                                >
                                    {project.title}
                                </button>
                            </h2>
                            <div className="project-gallery__details" id={panelId} hidden={!expanded}>
                                {"status" in project && <p className="project-gallery__status">{project.status}</p>}
                                <p>{project.description}</p>
                                <p className="project-gallery__tags">{project.tags.join(" · ")}</p>
                                <a className="project-gallery__link" href={project.path} aria-label={`View case study: ${project.title}`}>
                                    View case study
                                </a>
                            </div>
                        </div>
                    </article>
                )
            })}
        </div>
    )
}
