import { useRoutes } from 'react-router-dom';
import routes from './routes/index.jsx'
import Layout from './layout/Layout.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const routing = useRoutes(
    routes.map(route => ({
      ...route,
      element: route.layout === false
        ? route.element
        : <Layout>{route.element}</Layout>
    }))
  );

  return (
    <>
      {routing}
      <ToastContainer 
        position="top-center" 
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}

export default App;
