import { Link } from "react-router-dom";

const IndexPage = () => {
    return ( 
    <div>
        <header>
        <div className="hero container row justify-content-center align-items-center">
            <div className="hero-content rounded-3 p-4 w-75 text-center">
                <h1>Diáknyilvántartó rendszer</h1>
                <p>Reszponzív weboldal <i>(offline Bootstrap, saját CSS)</i></p>
                <Link to="/lista" className="btn btn-light me-2">Diákok listája</Link>
                <Link to="/uj" className="btn btn-outline-light">Új diák felvétele</Link>
            </div>
        </div>
    </header>

    <div className="container mt-4">
        <div className="row g-3">

            <div className="col-12 col-md-4">
                <div className="nav-card">
                    <h5>Lista</h5>
                    <p>A diákok listájának táblázatos megjelenítése.</p>
                    <Link to="/lista" className="btn btn-primary btn-sm">Megnyitás</Link>
                </div>
            </div>

            <div className="col-12 col-md-4">
                <div className="nav-card">
                    <h5>Új diák</h5>
                    <p>Reszponzív űrlap (DEMO mentés).</p>
                    <Link to="/uj" className="btn btn-primary btn-sm">Megnyitás</Link>
                </div>
            </div>

            <div className="col-12 col-md-4">
                <div className="nav-card">
                    <h5>Módosítás</h5>
                    <p>Reszponzív osztály-módosítás felület (DEMO).</p>
                    <Link to="/modositas" className="btn btn-primary btn-sm">Megnyitás</Link>
                </div>
            </div>

        </div>
    </div>
    </div>
    )
}

export default IndexPage;