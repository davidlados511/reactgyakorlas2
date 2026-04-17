import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

const ListaPage = () => {
   const [diakok, setDiakok] = useState([]);

   useEffect(() => {
         fetch("http://localhost:3000/diakok")
            .then((response) => response.json())
            .then((data) => setDiakok(data))
            .catch((error) => console.error("Hiba a diákok lekérése során:", error));
   }, []);

   const torles = (id) => {
    fetch(`http://localhost:3000/diakok/${id}`, {
        method: "DELETE"
    })
    .then(res => {
        if (!res.ok) throw new Error("Hiba a törlésnél");
        // frontend frissítés
        setDiakok(prev => prev.filter(d => d.id !== id));
    })
    .catch(err => console.error(err));
};


  return (
    <div>
        <Navbar />
    <div className="container">
        <h1 className="oldal-cim">Diákok listája</h1>
        <p className="oldal-alcim">1. feladatban minta adat (a működés később feladat).</p>

        <div className="table-sajat">
            <table className="table table-bordered table-striped table-hover">
                <thead>
                    <tr>
                        <th>Azon</th>
                        <th>Név</th>
                        <th>Születési év</th>
                        <th>Osztály</th>
                        <th>Település</th>
                        <th>Kép</th>
                        <th>Művelet</th>
                    </tr>
                </thead>
                <tbody>
                    {diakok.map((diak) => (
                        <tr key={diak.id}>
                            <td>{diak.id}</td>
                            <td>{diak.nev}</td>
                            <td>{diak.szuletesi_ev}</td>
                            <td>{diak.osztaly}</td>
                            <td>{diak.telepules}</td>
                            <td><img src={diak.kep} alt={diak.nev} style={{ width: "50px", height: "50px" }} /></td>
                            <td><button className="btn btn-danger btn-sm" onClick={() => torles(diak.id)}>Törlés</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <div className="megjegyzes-doboz">
            <strong>Megjegyzés:</strong> ebben a külön feladatban a törlés gomb csak a felület része (nem végez adatbázis-műveletet).
        </div>
    </div>
    </div>
  )
}

export default ListaPage;