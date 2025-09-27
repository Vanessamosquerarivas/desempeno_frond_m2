import Inicio from "../pages/Inicio";
import Servicios from "../pages/Servicios";
import NuestroEquipo from "../pages/NuestroEquipo";
import Contacto from "../pages/Contacto";
import Emergencias from "../pages/Emergencias";

export let routerApp = [
    {
        path: "/",
        element: <Inicio/>
    },
    {
     path: "/servicios",
        element: <Servicios/>

    },
    {
        path: "/Nuestro-Equipo",
        element: <NuestroEquipo/>
    },
    {
        path: "/Emergencias",
        element: <Emergencias/>
    },
    {
        path: "/Contacto",
        element: <Contacto/>
    },
    {
        path: "*",
        element: <h1>404 Not Found</h1>
    }
]   