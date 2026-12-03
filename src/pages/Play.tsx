import * as React from "react"
import SkeletonCards from "../components/SkeletonCards"

export default function Play() {
    return (
        <main className="work-page">
            <div className="work-page__body">
                <h1 className="work-page__title">Play</h1>
                <p className="t-meta">In progress</p>
                <SkeletonCards count={4} ratio={1} gap={24} top={48} base="#efeeeb" shine="#f8f7f5" />
            </div>
        </main>
    )
}
