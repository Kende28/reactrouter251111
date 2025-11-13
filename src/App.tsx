import { NavLink, Outlet } from "react-router";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'

function App() {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <nav>
              <NavLink className="btn btn-primary" to="/">Főoldal</NavLink>
              <NavLink className="btn btn-primary" to="/products">Termékek</NavLink>
            </nav>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <main>
              <Outlet></Outlet>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
