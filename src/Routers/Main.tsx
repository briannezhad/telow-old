import { createBrowserRouter } from 'react-router-dom';

import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard
import Settings from '../Pages/Settings/Settings';

const MainRouter = createBrowserRouter([
    {
        path: "/",
        element: <Dahsboard />,
    },
    {
        path: "/settings",
        element: <Settings />,
    }
]);

export default MainRouter