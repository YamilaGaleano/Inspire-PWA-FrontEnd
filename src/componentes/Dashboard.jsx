import { Outlet } from 'react-router-dom';
import HomePageAdmin from './HomePageAdmin';

const Dashboard = () => (
  <HomePageAdmin>
    <Outlet />
  </HomePageAdmin>
);

export default Dashboard;
