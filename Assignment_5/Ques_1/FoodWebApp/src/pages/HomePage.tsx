import { Outlet } from "react-router"
import NavBar from "../components/NavBar"

function HomePage() {
    return (
        <div>
            <NavBar />
            <Outlet />
        </div>
    )
}

export default HomePage
