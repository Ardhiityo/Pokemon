import { Outlet } from "react-router"

const AppLayout = () => {
    return (
        <main className="mx-auto container my-10">
            <Outlet />
        </main>
    )
}

export default AppLayout