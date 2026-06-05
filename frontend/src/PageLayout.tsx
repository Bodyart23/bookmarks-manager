import { Outlet } from 'react-router-dom'
import './PageLayout.css';

function PageLayout() {

  return (
    <div className='container'>
      <Outlet />
    </div>
  )
}

export default PageLayout;
