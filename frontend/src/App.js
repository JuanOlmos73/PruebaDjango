import React, { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
});

export default function App() {
  const [vehicles, setVehicles] = useState([]);
  const [count, setCount] = useState(0);
  const [next, setNext] = useState(null);
  const [prev, setPrev] = useState(null);
  const [page, setPage] = useState(1);

  const [formData, setFormData] = useState({ marca: "", año: "", modelo: "", precio: "" });
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => { fetchVehicles(1); }, []);

  const fetchVehicles = async (pageNum = 1) => {
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (year) params.append("año", year);
    if (minPrice) params.append("precio__gte", minPrice);
    if (maxPrice) params.append("precio__lte", maxPrice);
    params.append("page", pageNum);

    const res = await api.get(`/vehicles/?${params.toString()}`);
    setVehicles(res.data.results || res.data);
    setCount(res.data.count || (res.data?.length ?? 0));
    setNext(res.data.next || null);
    setPrev(res.data.previous || null);
    setPage(pageNum);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.marca || !formData.año || !formData.modelo || !formData.precio) {
      alert("Completa todos los campos");
      return;
    }
    await api.post("/vehicles/", {
      ...formData,
      año: Number(formData.año),
      precio: Number(formData.precio),
      activo: true,
    });
    setFormData({ marca: "", año: "", modelo: "", precio: "" });
    fetchVehicles(page);
  };

  return (
    <div style={{maxWidth: 960, margin: "0 auto", padding: 24, fontFamily: "system-ui"}}>
      <h1>Vehículos GM</h1>

      <section style={{display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", alignItems: "end", marginBottom: 24}}>
        <div>
          <label>Marca</label>
          <select value={formData.marca} onChange={(e) => setFormData({...formData, marca: e.target.value})} style={{width: "100%", padding: 8}}>
            <option value="">Selecciona</option>
            <option value="Buick">Buick</option>
            <option value="Chevrolet">Chevrolet</option>
            <option value="Cadillac">Cadillac</option>
            <option value="GMC">GMC</option>
          </select>
        </div>
        <div>
          <label>Año</label>
          <input type="number" value={formData.año} onChange={(e) => setFormData({...formData, año: e.target.value})} style={{width: "100%", padding: 8}}/>
        </div>
        <div>
          <label>Modelo</label>
          <input type="text" value={formData.modelo} onChange={(e) => setFormData({...formData, modelo: e.target.value})} style={{width: "100%", padding: 8}}/>
        </div>
        <div>
          <label>Precio</label>
          <input type="number" step="0.01" value={formData.precio} onChange={(e) => setFormData({...formData, precio: e.target.value})} style={{width: "100%", padding: 8}}/>
        </div>
        <button onClick={handleSubmit} style={{padding: "10px 16px"}}>Agregar vehículo</button>
      </section>

      <section style={{display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", alignItems: "end"}}>
        <div>
          <label>Búsqueda (modelo o marca)</label>
          <input placeholder="Buscar..." value={search} onChange={(e) => setSearch(e.target.value)} style={{width: "100%", padding: 8}}/>
        </div>
        <div>
          <label>Filtrar por año</label>
          <input type="number" placeholder="Año" value={year} onChange={(e) => setYear(e.target.value)} style={{width: "100%", padding: 8}}/>
        </div>
        <div>
          <label>Precio mínimo</label>
          <input type="number" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} style={{width: "100%", padding: 8}}/>
        </div>
        <div>
          <label>Precio máximo</label>
          <input type="number" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={{width: "100%", padding: 8}}/>
        </div>
        <button onClick={() => fetchVehicles(1)} style={{padding: "10px 16px"}}>Aplicar</button>
        <button onClick={() => { setSearch(""); setYear(""); setMinPrice(""); setMaxPrice(""); fetchVehicles(1); }} style={{padding: "10px 16px"}}>Limpiar</button>
      </section>

      <p style={{marginTop: 12}}>Total: {count}</p>

      <ul style={{listStyle: "none", padding: 0, marginTop: 12}}>
        {(vehicles || []).map((v) => (
          <li key={v.id} style={{border: "1px solid #ddd", padding: 12, borderRadius: 12, marginBottom: 8}}>
            <strong>{v.marca}</strong> — {v.modelo} — {v.año} — ${Number(v.precio).toLocaleString()}
          </li>
        ))}
      </ul>

      <div style={{display: "flex", gap: 8, marginTop: 12}}>
        <button disabled={!prev} onClick={() => fetchVehicles(page - 1)}>Anterior</button>
        <span>Página {page}</span>
        <button disabled={!next} onClick={() => fetchVehicles(page + 1)}>Siguiente</button>
      </div>
    </div>
  );
}
