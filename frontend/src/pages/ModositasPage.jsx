import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";

const ModositasPage = () => {

 const [diakok, setDiakok] = useState([]);
    const [uzenet, setUzenet] = useState("");
    const [status, setStatus] = useState(""); // success | error


    // 🔹 Lekérés
    useEffect(() => {
        fetch("http://localhost:3000/diakok")
            .then(res => res.json())
            .then(data => setDiakok(data))
            .catch(() => {
                setUzenet("Hiba a betöltésnél!");
                setStatus("error");
            });
    }, []);

    // 🔹 Módosítás (példa)
    const modositas = (id, ujOsztaly) => {
        fetch(`http://localhost:3000/diakok/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                osztaly: ujOsztaly
            })
        })
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(() => {
            setUzenet("Sikeres módosítás!");
            setStatus("success");

            // üzenet eltüntetése
            setTimeout(() => {
                setUzenet("");
            }, 3000);
        })
        .catch(() => {
            setUzenet("Hiba történt módosításkor!");
            setStatus("error");
        });
    };

    return (
        <div>
            <Navbar/>
            {uzenet && (
                <div className={`alert alert-${status === "success" ? "success" : "danger"}`}>
                    {uzenet}
                </div>
            )}
        <div className="container">
        <h1 className="oldal-cim">Osztály módosítása</h1>
        <p className="oldal-alcim">1. feladat: reszponzív felület + DEMO mentés (adatbázis nélkül)</p>

        <form className="urlap-keret mx-auto">

            <div className="mb-3">
                <label htmlFor="diak" className="form-label">Diák kiválasztása</label>
                <select className="form-select" id="diak">
                    <option value="">Válasszon…</option>
                    {diakok.map(d => <option key={d.id} value={d.id}>{d.nev} ({d.osztaly})</option>)}
                </select>
            </div>

            <div className="mb-3">
                <label htmlFor="uj_osztaly" className="form-label">Új osztály</label>
                <select className="form-select" id="uj_osztaly">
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

            <div className="d-grid mb-3">
                <button type="button" className="btn btn-primary" onClick={() => {
                    const id = document.getElementById('diak').value;
                    const ujOsztaly = document.getElementById('uj_osztaly').value;
                    if (id && ujOsztaly) {
                        modositas(id, ujOsztaly);
                    }
                }}>Mentés</button>
            </div>

        </form>

        <div className="megjegyzes-doboz">
            <strong>Megjegyzés:</strong> Ebben a külön feladatban a módosítás DEMO (nem kerül adatbázisba).
        </div>
    </div>
    </div>
    )
}

export default ModositasPage;