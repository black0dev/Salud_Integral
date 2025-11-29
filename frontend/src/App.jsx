import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Activity,
  Search,
  PlusCircle,
  Trash2,
  Calendar,
  User,
  FileText,
  Stethoscope,
  Pill,
  AlertCircle,
  CheckCircle2,
  X
} from 'lucide-react';

// Configuración base de Axios
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/consultas/'
});

export default function App() {
  // --- ESTADOS DEL SISTEMA ---
  const [consultas, setConsultas] = useState([]);
  const [busqueda, setBusqueda] = useState({ nombre: '', fecha: '' });
  const [formulario, setFormulario] = useState({
    nombre_paciente: '',
    fecha_consulta: '',
    motivo_consulta: '',
    diagnostico: '',
    tratamiento: ''
  });
  const [mensaje, setMensaje] = useState(null);
  const [loading, setLoading] = useState(false);

  // --- CARGAR DATOS ---
  const cargarConsultas = async (params = {}) => {
    setLoading(true);
    try {
      const queryParams = {};
      if (params.nombre) queryParams.nombre = params.nombre;
      if (params.fecha) queryParams.fecha = params.fecha;

      const response = await api.get('', { params: queryParams });
      setConsultas(response.data);
    } catch (error) {
      console.error("Error cargando consultas:", error);
      mostrarMensaje("Error de conexión con el servidor", "error");
    } finally {
      setLoading(false);
    }
  };

  // Cargar al inicio
  useEffect(() => {
    cargarConsultas();
  }, []);

  // --- MANEJADORES ---
  const handleChangeForm = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleChangeBusqueda = (e) => {
    setBusqueda({ ...busqueda, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('', formulario);
      mostrarMensaje("¡Consulta registrada con éxito!");
      setFormulario({
        nombre_paciente: '',
        fecha_consulta: '',
        motivo_consulta: '',
        diagnostico: '',
        tratamiento: ''
      });
      cargarConsultas(busqueda);
    } catch (error) {
      console.error(error);
      mostrarMensaje("Error al registrar. Verifique los datos.", "error");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    cargarConsultas(busqueda);
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.")) {
      try {
        await api.delete(`${id}/`);
        mostrarMensaje("Registro eliminado correctamente.");
        cargarConsultas(busqueda);
      } catch (error) {
        console.error(error);
        mostrarMensaje("Error al eliminar.", "error");
      }
    }
  };

  const mostrarMensaje = (texto, tipo = "success") => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje(null), 4000);
  };

  // --- INTERFAZ GRÁFICA ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-medical-600 p-2 rounded-lg text-white">
                <Activity size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Salud Integral</h1>
                <p className="text-xs text-slate-500 font-medium">Gestión Clínica</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Sistema Operativo
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Notificaciones */}
        {mensaje && (
          <div className={`fixed bottom-4 right-4 max-w-md w-full p-4 rounded-lg shadow-lg border-l-4 flex items-start gap-3 animate-slide-in-right z-50 ${mensaje.tipo === 'error' ? 'bg-white border-red-500 text-red-700' : 'bg-white border-green-500 text-green-700'
            }`}>
            {mensaje.tipo === 'error' ? <AlertCircle className="shrink-0" /> : <CheckCircle2 className="shrink-0" />}
            <div className="flex-1">
              <p className="font-medium">{mensaje.tipo === 'error' ? 'Error' : 'Éxito'}</p>
              <p className="text-sm opacity-90">{mensaje.texto}</p>
            </div>
            <button onClick={() => setMensaje(null)} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* COLUMNA IZQUIERDA: FORMULARIO (4 columnas) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-2">
                <PlusCircle className="text-medical-600" size={20} />
                <h2 className="font-semibold text-slate-800">Nueva Consulta</h2>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <User size={16} className="text-slate-400" /> Paciente
                  </label>
                  <input
                    required
                    type="text"
                    name="nombre_paciente"
                    value={formulario.nombre_paciente}
                    onChange={handleChangeForm}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all placeholder:text-slate-400"
                    placeholder="Nombre completo"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Calendar size={16} className="text-slate-400" /> Fecha
                  </label>
                  <input
                    required
                    type="date"
                    name="fecha_consulta"
                    value={formulario.fecha_consulta}
                    onChange={handleChangeForm}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <FileText size={16} className="text-slate-400" /> Motivo
                  </label>
                  <textarea
                    required
                    name="motivo_consulta"
                    value={formulario.motivo_consulta}
                    onChange={handleChangeForm}
                    rows="2"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all placeholder:text-slate-400 resize-none"
                    placeholder="Descripción de síntomas..."
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Stethoscope size={16} className="text-slate-400" /> Diagnóstico
                  </label>
                  <input
                    required
                    type="text"
                    name="diagnostico"
                    value={formulario.diagnostico}
                    onChange={handleChangeForm}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all placeholder:text-slate-400"
                    placeholder="Diagnóstico médico"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                    <Pill size={16} className="text-slate-400" /> Tratamiento
                  </label>
                  <textarea
                    required
                    name="tratamiento"
                    value={formulario.tratamiento}
                    onChange={handleChangeForm}
                    rows="3"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:border-transparent transition-all placeholder:text-slate-400 resize-none"
                    placeholder="Indicaciones y medicamentos..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-medical-600 hover:bg-medical-700 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <PlusCircle size={18} /> Guardar Consulta
                </button>
              </form>
            </div>
          </div>

          {/* COLUMNA DERECHA: LISTADO (8 columnas) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Buscador */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1 w-full">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 ml-1">Buscar Paciente</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="text"
                      name="nombre"
                      value={busqueda.nombre}
                      onChange={handleChangeBusqueda}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:bg-white transition-all"
                      placeholder="Nombre del paciente..."
                    />
                  </div>
                </div>
                <div className="w-full md:w-48">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1 ml-1">Fecha</label>
                  <input
                    type="date"
                    name="fecha"
                    value={busqueda.fecha}
                    onChange={handleChangeBusqueda}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-medical-500 focus:bg-white transition-all"
                  />
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button
                    type="submit"
                    className="flex-1 md:flex-none bg-slate-800 hover:bg-slate-900 text-white font-medium py-2 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Search size={18} /> Buscar
                  </button>
                  <button
                    type="button"
                    onClick={() => { setBusqueda({ nombre: '', fecha: '' }); cargarConsultas({}); }}
                    className="px-4 py-2 text-slate-600 hover:text-medical-600 hover:bg-medical-50 rounded-lg transition-colors text-sm font-medium"
                  >
                    Limpiar
                  </button>
                </div>
              </form>
            </div>

            {/* Tabla */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                <h2 className="font-semibold text-slate-800 flex items-center gap-2">
                  <FileText className="text-medical-600" size={20} /> Historial de Consultas
                </h2>
                <span className="text-xs font-medium bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-500">
                  {consultas.length} registros
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold tracking-wider">
                      <th className="px-6 py-4">Fecha / Paciente</th>
                      <th className="px-6 py-4">Diagnóstico</th>
                      <th className="px-6 py-4">Tratamiento</th>
                      <th className="px-6 py-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="px-6 py-12 text-center text-slate-400">
                          <div className="flex flex-col items-center gap-2">
                            <div className="w-8 h-8 border-4 border-medical-200 border-t-medical-600 rounded-full animate-spin"></div>
                            <p>Cargando datos...</p>
                          </div>
                        </td>
                      </tr>
                    ) : consultas.length > 0 ? (
                      consultas.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-6 py-4 align-top">
                            <div className="flex flex-col">
                              <span className="text-xs font-semibold text-medical-600 bg-medical-50 px-2 py-0.5 rounded-md w-fit mb-1">
                                {c.fecha_consulta}
                              </span>
                              <span className="font-medium text-slate-900">{c.nombre_paciente}</span>
                              <span className="text-xs text-slate-500 mt-1 line-clamp-1" title={c.motivo_consulta}>
                                {c.motivo_consulta}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 align-top">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                              {c.diagnostico}
                            </span>
                          </td>
                          <td className="px-6 py-4 align-top text-sm text-slate-600">
                            <p className="line-clamp-2" title={c.tratamiento}>{c.tratamiento}</p>
                          </td>
                          <td className="px-6 py-4 align-top text-right">
                            <button
                              onClick={() => handleDelete(c.id)}
                              className="text-slate-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                              title="Eliminar registro"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                          <div className="flex flex-col items-center gap-3">
                            <div className="bg-slate-100 p-4 rounded-full">
                              <Search size={32} className="text-slate-400" />
                            </div>
                            <p className="font-medium">No se encontraron consultas</p>
                            <p className="text-sm text-slate-400">Intenta ajustar los filtros de búsqueda</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
