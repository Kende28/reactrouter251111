import { NavLink, Outlet } from "react-router";

function App() {
  return <>
    <nav>
      <NavLink to="/">Főoldal</NavLink>
      <NavLink to="/products">Termékek</NavLink>
    </nav>
    <main>
      <Outlet></Outlet>
    </main>
  </>;
}

export default App;
