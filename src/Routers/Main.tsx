import { createBrowserRouter } from 'react-router-dom';

import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard
import Instance from '../Pages/Instance/Instance';
import InstanceSettings from '../Pages/Instance/InstanceSettings/InstanceSettings';
import Settings from '../Pages/Settings/Settings';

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
        path: "/instance/:id/*",
        element: <Instance />,
        children: [
            {
                path: 'settings',
                element: <InstanceSettings />
            }
        ]
    }
]);

export default MainRouter