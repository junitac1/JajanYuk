// import AppLogoIcon from './app-logo-icon';
import  Logo  from "../pages/user/assets/logo.png";
import { Link } from "@inertiajs/react";

export default function AppLogo() {
    return (
        <>
            <Link 
            href="/user"
            className="flex size-80 h9 items-center justify-center rounded-md text-sidebar-primary-foreground">
                <img
                src={Logo}
                alt="Jajan Yuk Logo"
                className="h-50 w-50 object-contain"
                /> 
            </Link>
        </>
    );
}
