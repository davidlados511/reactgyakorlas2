import { NavLink } from "react-router-dom"

const Navbar = () => {
    return ( 
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
            <a className="navbar-brand" href="index.html">Diáknyilvántartó</a>
            <button className="navbar-toggler" type="button"
                    data-bs-toggle="collapse" data-bs-target="#foMenu">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="foMenu">
                <ul className="navbar-nav ms-auto">
                    <NavLink className="nav-link" to="/">Kezdőlap</NavLink>
                    <NavLink className="nav-link active" to="/lista">Diákok listája</NavLink>
                    <NavLink className="nav-link" to="/uj">Új diák</NavLink>
                    <NavLink className="nav-link" to="/modositas">Módosítás</NavLink>
                </ul>
            </div>
        </div>
    </nav>
    )
}

export default Navbar;