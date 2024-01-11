import { createBrowserRouter } from 'react-router-dom';
import Dahsboard from '../Pages/Dahsboard/Dahsboard';
import Instance from '../Pages/Dahsboard/Instance/Instance';
import InstanceSettings from '../Pages/Dahsboard/Instance/InstanceSettings/InstanceSettings';
import Settings from '../Pages/Settings/Settings';
import Bugs from '../Pages/Dahsboard/Instance/Bugs/Bugs';
import BugInfo from '../Pages/Dahsboard/Instance/Bugs/BugInfo/BugInfo';
import BugDetails from '../Pages/Dahsboard/Instance/Bugs/BugInfo/BugDetails/BugDetails';
import BugAI from '../Pages/Dahsboard/Instance/Bugs/BugInfo/BugDetails/BugAI/BugAI';
import Profile from '../Pages/Settings/Profile/Profile';
import Advanced from '../Pages/Settings/Advanced/Advanced';
import Billing from '../Pages/Settings/Billing/Billing';
import NotFound from '../Pages/NotFound/NotFound';

const MainRouter = createBrowserRouter([
    {
        path: "/",
        element: <Dahsboard />,
        errorElement: <NotFound />,
        children: [
            {
                path: "/instance/:id/*",
                errorElement: <NotFound />,
                element: <Instance />,
                children: [
                    {
                        path: 'settings',
                        element: <InstanceSettings />,
                    },
                    {
                        path: 'bugs/*',
                        element: <Bugs />,
                        errorElement: <NotFound />,
                        children: [
                            {
                                path: 'item', 
                                element: <BugInfo bug={undefined} />,
                                errorElement: <NotFound />,
                                children: [
                                    {
                                        path: ':id', 
                                        element: <BugDetails />,
                                        errorElement: <NotFound />,
                                        children: [
                                            {
                                                path: 'AI',
                                                element: <BugAI />,
                                                errorElement: <NotFound />,
                                            }
                                        ]
                                    }
                                ]
                            }
                        ]
                    }
                ]
            },
        ]
    },
    {
        path: "/settings/*",
        element: <Settings />,
        errorElement: <NotFound />,
        children: [
            {path: 'profile', element: <Profile />, errorElement: <NotFound />,},
            {path: 'billing', element: <Billing />, errorElement: <NotFound />,},
            {path: 'AI', element: <Advanced />, errorElement: <NotFound />,}
        ]
    },
]);

export default MainRouter