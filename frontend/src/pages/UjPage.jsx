import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

const UjPage = () =>{

    const [diakok, setDiakok] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3000/diakok")
           .then((response) => response.json())
           .then((data) => setDiakok(data))
           .catch((error) => console.error("Hiba a diákok lekérése során:", error));
  }, []);

   const hozzaadas = (nev, szuletesi_ev, osztaly, telepules, kep) => {
    fetch("http://localhost:3000/diakok", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ nev, szuletesi_ev, osztaly, telepules, kep })
    })
    .then(res => {
        if (!res.ok) throw new Error("Hiba a hozzáadásnál");
        return res.json();
    })
    .then(ujDiak => setDiakok(prev => [...prev, ujDiak]))
    .catch(err => console.error(err));
};

    return(
        <div>
        <Navbar />
        <div className="container">
        <h1 className="oldal-cim">Új diák felvétele</h1>
        <p className="oldal-alcim">1. feladat: reszponzív űrlap + DEMO mentés (adatbázis nélkül)</p>

        <form className="urlap-keret mx-auto">

            <div className="mb-3">
                <label htmlFor="nev" className="form-label">Név</label>
                <input type="text" className="form-control" id="nev" placeholder="Pl. Kovács Anna"/>
            </div>

            <div className="row mb-3">
                <div className="col-12 col-sm-6">
                    <label htmlFor="szuletesi_ev" className="form-label">Születési év</label>
                    <input type="number" className="form-control" id="szuletesi_ev"
                           placeholder="Pl. 2007" min="1990" max="2015"/>
                </div>
                <div className="col-12 col-sm-6 mt-3 mt-sm-0">
                    <label htmlFor="osztaly" className="form-label">Osztály</label>
                    <select className="form-select" id="osztaly">
                        <option value="">Válasszon osztályt…</option>
                        <option>9A</option>
                        <option>9B</option>
                        <option>10A</option>
                        <option>10B</option>
                        <option>11A</option>
                        <option>11B</option>
                        <option>12A</option>
                        <option>12B</option>
                    </select>
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="telepules" className="form-label">Település</label>
                <select className="form-select" id="telepules">
                    <option value="">Válasszon települést…</option>
                    <option>Budapest</option>
                    <option>Debrecen</option>
                    <option>Pécs</option>
                    <option>Győr</option>
                    <option>Miskolc</option>
                </select>
            </div>

            <div className="mb-3">
                <label htmlFor="kep" className="form-label">Fénykép linkje</label>
                <input type="text" className="form-control" id="kep"
                       placeholder="kepek/1.jpg vagy https://…"/>
            </div>

            <div className="d-grid mb-3">
                <button type="button" className="btn btn-primary" onClick={() => hozzaadas(document.getElementById('nev').value, document.getElementById('szuletesi_ev').value, document.getElementById('osztaly').value, document.getElementById('telepules').value, document.getElementById('kep').value)}>Mentés</button>
            </div>

        </form>

        <div className="megjegyzes-doboz">
            <strong>Megjegyzés:</strong> A mentés itt DEMO jellegű (1. feladat), adatbázis-művelet nincs.
        </div>
    </div>
    </div>
    )
}

export default UjPage;  