import type { JSX } from "react";
import { Home } from "./screens/Home/page";
import { Login } from "./screens/Login/page";
import bg from "./assets/background.webp";
import { useAuth } from "./context/auth-context";

interface PageProps {

}

export function Page({ }: PageProps): JSX.Element | null {
    const { user } = useAuth();
    
    return (
        <div
            className="h-screen w-screen"
            style={{ backgroundImage: `url(${bg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        >
            {
                !user ?
                    <Login />
                    : <Home />
            }
        </div>
    );
}