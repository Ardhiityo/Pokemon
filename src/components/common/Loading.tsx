import { Card, CardContent } from "../ui/card"

const Loading = () => {
    return (
        <section className="mt-5 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-5">
            {Array.from({ length: 8 }).map((_, index) => (
                <Card key={`${index}`}>
                    <CardContent>
                        <div className="h-40 w-full bg-slate-400 animate-pulse rounded-2xl" />
                        <div className="h-10 w-full mt-3 bg-slate-400 animate-pulse rounded-2xl" />
                    </CardContent>
                </Card>
            ))}
        </section>
    )
}

export default Loading