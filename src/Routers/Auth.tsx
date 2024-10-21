import { createBrowserRouter } from 'react-router-dom';

import Auth from '../views/Old.Auth/Auth'; // Auth

const AuthRouter = createBrowserRouter([
  {
    path: '*',
    element: <Auth />,
  },
]);

export default AuthRouter;
