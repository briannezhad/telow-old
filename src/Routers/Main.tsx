import { createBrowserRouter } from 'react-router-dom';

import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard

import Instance from '../Pages/Instance/Instance';
import Bugs from '../Pages/Instance/Bugs/Bugs';
import InstanceSettings from '../Pages/Instance/InstanceSettings/InstanceSettings';
import Settings from '../Pages/Settingss/Settings';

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
        children: [
            {
                path: 'bugs',
                element: <Bugs />
            },
            {
                path: 'settings',
                element: <InstanceSettings />
            }
        ]
    }
]);

export default MainRouter