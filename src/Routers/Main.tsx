import { createBrowserRouter } from 'react-router-dom';
import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard
import Instance from '../Pages/Instance/Instance';
import InstanceSettings from '../Pages/Instance/InstanceSettings/InstanceSettings';
import Settings from '../Pages/Settings/Settings';
import Bugs from '../Pages/Instance/Bugs/Bugs';
import BugInfo from '../Components/BugInfo/BugInfo';
import BugDetails from '../Components/BugInfo/BugDetails/BugDetails';
import BugAI from '../Components/BugInfo/BugAI/BugAI';
import Profile from '../Pages/Settings/Profile/Profile';
import Advanced from '../Pages/Settings/Advanced/Advanced';
import Billing from '../Pages/Settings/Billing/Billing';
import NotFound from '../Pages/NotFound/NotFound';

const MainRouter = createBrowserRouter([
    {
        path: "/",
        element: <Dahsboard />,
        errorElement: <NotFound />
    },
    {
        path: "/settings/*",
        element: <Settings />,
        errorElement: <NotFound />,
        children: [
            {path: 'profile', element: <Profile />},
            {path: 'billing', element: <Billing />},
            {path: 'advanced', element: <Advanced />}
        ]
    },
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
                path: '*',
                element: <Bugs />,
                errorElement: <NotFound />,
                children: [
                    {
                        path: 'item', 
                        element: <BugInfo />,
                        children: [
                            {
                                path: ':id', 
                                element: <BugDetails />,
                                children: [
                                    {
                                        path: 'AI',
                                        element: <BugAI />
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    }
]);

export default MainRouter