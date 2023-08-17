import { createBrowserRouter } from 'react-router-dom';

import Dahsboard from '../Pages/Dahsboard/Dahsboard';               // Dashboard

const MainRouter = createBrowserRouter([
    {
        path: "/",
        element: <><Dahsboard /></>,
    }
]);

export default MainRouter