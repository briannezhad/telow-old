import { createBrowserRouter } from 'react-router-dom';
import Dahsboard from '../views/Dahsboard/Dahsboard';
import Instance from '../views/Dahsboard/Instance/Instance';
import InstanceSettings from '../views/Dahsboard/Instance/InstanceSettings/InstanceSettings';
import Settings from '../views/Settings/Settings';
import Profile from '../views/Settings/Profile/Profile';
import Billing from '../views/Settings/Billing/Billing';
import NotFound from '../views/NotFound/NotFound';
import Chat from '../views/Dahsboard/Instance/Chat/Chat';

const MainRouter = createBrowserRouter([
  {
    path: '/*',
    element: <Dahsboard />,
    errorElement: <NotFound />,
    children: [
      {
        path: 'instance/:id/*',
        errorElement: <NotFound />,
        element: <Instance />,
        children: [
          {
            path: 'settings',
            element: <InstanceSettings />,
          },
          {
            path: 'chat/*',
            element: <Chat instance={undefined} />,
            errorElement: <NotFound />,
          },
        ],
      },
    ],
  },
  {
    path: 'settings/*',
    element: <Settings />,
    errorElement: <NotFound />,
    children: [
      { path: 'profile', element: <Profile />, errorElement: <NotFound /> },
      { path: 'billing', element: <Billing />, errorElement: <NotFound /> },
    ],
  },
]);

export default MainRouter;
