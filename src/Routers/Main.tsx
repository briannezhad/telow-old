import { createBrowserRouter } from 'react-router-dom';

import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard
import Settings from '../Pages/Settings/Settings';
import Instance from '../Pages/Instance/Instance';

const MainRouter = createBrowserRouter([
    {
        path: "/",
        element: <Dahsboard />,
    },
    {
        path: "/settings",
        element: <Settings />,
    },
    {
        path: "/instance",
        element: <Instance />,
    }
]);

export default MainRouter