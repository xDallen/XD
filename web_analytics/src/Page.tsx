import { TrendingUp, Building, Shield, ChevronRight, ChevronDown, Eye, Settings, Bell, Calendar, LayoutGrid, Users, User, Headphones, MessageSquare, Target, Download, UserPlus, GraduationCap, Code, Search, SquarePen, Ban, Trash2, AlertTriangle, X, Camera, Calendar as CalendarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Page() {
  const [openDropdown, setOpenDropdown] = useState<number | null>(null)
  const [activeAreaTab, setActiveAreaTab] = useState("1");
  const [activeSectionTab, setActiveSectionTab] = useState("1");
  const [activeViewTab, setActiveViewTab] = useState("1");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("todos");
  const [status, setStatus] = useState("todos");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleDropdown = (id: number | null) => {
    setOpenDropdown(prev => prev === id ? null : id);
  }

  const items = [
    {
      id: 1,
      label: 'Inicio',
      icon: LayoutGrid
    },
    {
      id: 1,
      label: 'Calendario',
      icon: Calendar
    },
    {
      id: 1,
      label: 'Notificaciones',
      icon: Bell
    },
    {
      id: 2,
      label: 'CRM',
      icon: Users
    },
    {
      id: 3,
      label: 'Gestión Interna',
      icon: Building
    },
    {
      id: 4,
      label: 'Analítica Web',
      icon: TrendingUp
    },
    {
      id: 4,
      label: 'Auditoría',
      icon: Shield
    },
    {
      id: 4,
      label: 'Permisos',
      icon: Shield
    },
    {
      id: 4,
      label: 'Config. Facial',
      icon: Eye
    },
    {
      id: 4,
      label: 'Configuración',
      icon: Settings
    },
  ]

  const areaTabs = [
    {id: "1", label:"Recursos Humanos", icon: Building},
    {id: "2", label:"Soporte", icon: Headphones},
    {id: "3", label:"Comunidad", icon: MessageSquare},
  ]

  const sectionTabs = [
    {id: "1", label:"Personal", icon: Users},
    {id: "2", label:"Desempeño", icon: TrendingUp},
    {id: "3", label:"Objetivos", icon: Target},
    {id: "4", label:"Auditoría", icon: Shield},
  ]

  const viewTabs = [
    {id: "1", label:"Galería de Fotos"},
    {id: "2", label:"Tabla Detallada"},
  ]

  const API_URL = 'http://localhost/web_analytics_api/api.php';

  const [empleadosData, setEmpleadosData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState({
    nombre: '', email: '', telefono: '', tipo: 'Instructor', 
    departamento: '', puesto: '', fecha_contratacion: '', estado: 'activo'
  });

  const fetchEmpleados = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setEmpleadosData(data); 
    } catch (error) {
      console.error("Error al obtener empleados:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmpleados();
  }, []);

  // Maneja los cambios en los inputs del modal
  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };  

  // Envía los datos a la base de datos
  const handleSubmit = async () => {
    if (!formData.nombre || !formData.email) {
      alert("Nombre y email son obligatorios");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        fetchEmpleados(); // Recargar la tabla con el nuevo empleado
        setIsModalOpen(false); // Cerrar el modal
        // Opcional: limpiar el formData aquí
      }
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  const handleDelete = async (id: any) => {
    if (window.confirm("¿Seguro que deseas eliminar este empleado?")) {
      try {
        const response = await fetch(`${API_URL}?id=${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          fetchEmpleados(); // Recargar la tabla tras eliminar
        }
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  const inputClasses = "w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-sm text-neutral-700 bg-white placeholder:text-neutral-400";
  const labelClasses = "block text-sm font-medium text-neutral-700 mb-1";

  return (
    <main className="flex flex-row min-h-screen p-4">

      {/* SIDEBAR */}
      <div className="bg-sky-100/25 flex flex-col w-2xs text-neutral-600">
        <div>

          <div className='p-3 flex flex-col gap-1'>
            <h1 className='font-bold text-lg'>Dashboard</h1>
            <p className='text-xs'>Panel de Administración</p>
          </div>

          <hr className='text-gray-300/50' />

          {/* DROPDOWN BUTTON */}
          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          onClick={() => toggleDropdown(1)}>
            PANEL
            {openDropdown === 1 ? <ChevronDown size={20} /> : <ChevronRight size={20} />}    
          </button>

          {/* OPTIONS */}
          {openDropdown === 1 && (
            items
              .filter(item => item.id === 1)
              .map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className='flex items-center gap-3 p-2 border-2 border-sky-200/0 cursor-pointer hover:text-sky-500 hover:bg-sky-100 hover:border-2 hover:border-sky-200 hover:rounded-xl'
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </div>
                );
              })
          )}

          <hr className='text-gray-300' />

          {/* DROPDOWN BUTTON */}
          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          onClick={() => toggleDropdown(2)}>
            COMERCIAL (CRM) 
            {openDropdown === 2 ? <ChevronDown size={20} /> : <ChevronRight size={20} />}    
          </button>

          {/* OPTIONS */}
          {openDropdown === 2 && (
            items
              .filter(item => item.id === 2)
              .map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className='flex items-center gap-3 p-2 border-2 border-sky-200/0 cursor-pointer hover:text-sky-500 hover:bg-sky-100 hover:border-2 hover:border-sky-200 hover:rounded-xl'
                  >
                    <Icon size={20}  />
                    <span>{item.label}</span>
                  </div>
                );
              })
          )}

          <hr className='text-gray-300' />

          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          >
            OPERACIONES / PROYECTOS
            <ChevronRight size={20} />
          </button>

          <hr className='text-gray-300' />

          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          >
            FINANZAS
            <ChevronRight size={20} />
          </button>

          <hr className='text-gray-300' />

          {/* DROPDOWN BUTTON */}
          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          onClick={() => toggleDropdown(3)}>
            GESTIÓN INTERNA (RRHH & OPS) 
            {openDropdown === 3 ? <ChevronDown size={20} /> : <ChevronRight size={20} />}    
          </button>

          {/* OPTIONS */}
          {openDropdown === 3 && (
            items
              .filter(item => item.id === 3)
              .map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className='flex items-center gap-3 p-2 border-2 border-sky-200/0 cursor-pointer hover:text-sky-500 hover:bg-sky-100 hover:border-2 hover:border-sky-200 hover:rounded-xl'
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </div>
                );
              })
          )}

          <hr className='text-gray-300' />

          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          >
            DOCUMENTACIÓN
            <ChevronRight size={20} />
          </button>

          <hr className='text-gray-300' />

          <button 
          className='flex justify-between text-sm w-full p-3 cursor-pointer hover:bg-neutral-200'
          onClick={() => toggleDropdown(4)}>
            SISTEMA Y SEGURIDAD 
            {openDropdown === 4 ? <ChevronDown size={20} /> : <ChevronRight size={20} />}    
          </button>

          {openDropdown === 4 && (
            items
              .filter(item => item.id === 4)
              .map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className='flex items-center gap-3 p-2 border-2 border-sky-200/0 cursor-pointer hover:text-sky-500 hover:bg-sky-100 hover:border-2 hover:border-sky-200 hover:rounded-xl'
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </div>
                );
              })
          )}
          
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="flex-1 p-4">
          <h1 className='font-bold text-2xl'>Gestión Interna (RRHH & Ops)</h1>
          <p className='text-neutral-600 text-sm'>Recursos humanos, soporte al cliente y comunidad</p>

          {/* AREA TABS */}
          <div className='mt-4 flex gap-5'>
            {
              areaTabs
                .map((tab) => {
                  const Icon = tab.icon;

                  return (
                    <button 
                      key={tab.label}
                      className={`flex items-center gap-2 p-2 hover: cursor-pointer ${
                        activeAreaTab === tab.id ? "text-sky-500 border-b-2 border-sky-500" : "text-neutral-600"
                      }`}
                      onClick={() => setActiveAreaTab(tab.id)}
                    >
                      <Icon size={20} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })
            }
          </div>

          {/* SECTION TABS */}
          <div className='mt-4 flex gap-5'>
            {
              sectionTabs
                .map((tab) => {
                  const Icon = tab.icon;

                  return (
                    <button 
                      key={tab.label}
                      className={`flex items-center gap-2 py-2 px-20 hover: cursor-pointer ${
                        activeSectionTab === tab.id ? "text-sky-500 border-b-2 border-sky-500" : "text-neutral-600"
                      }`}
                      onClick={() => setActiveSectionTab(tab.id)}
                    >
                      <Icon size={20} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })
            }
          </div>
          {activeSectionTab === "4" ? (
            <div className="mt-6 flex flex-col gap-6">
            {/* AUDITORÍA */}
              
              <div className='flex items-center justify-between'>
                <div>
                  <h1 className='font-bold text-2xl flex items-center gap-2 text-neutral-800'>
                    <AlertTriangle className="text-orange-500" size={28} strokeWidth={2.5} />
                    Auditoría de Registros Duplicados
                  </h1>
                  <p className='text-neutral-500 text-sm mt-1'>Registro de intentos de registro con rostros duplicados detectados</p>
                </div>

                <button className='flex gap-2 items-center font-medium text-sm py-2 px-4 text-sky-600 border border-sky-200 bg-white rounded-md hover:bg-sky-50 transition cursor-pointer'>
                  <Download size={18}/>
                  Exportar CSV
                </button>
              </div>

              {/* CARDS */}
              <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-2'>
                
                <div className="flex flex-col bg-white px-6 py-6 rounded-xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center gap-2 text-neutral-700 mb-4">
                    <AlertTriangle size={18} className="text-neutral-500" />
                    <span className="font-semibold text-sm">Total de Intentos</span>
                  </div>
                  <p className="text-3xl font-bold text-neutral-800">0</p>
                  <p className="text-xs text-neutral-400 mt-2">Intentos de registro duplicado</p>
                </div>

                <div className="flex flex-col bg-white px-6 py-6 rounded-xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center gap-2 text-neutral-700 mb-4">
                    <User size={18} className="text-neutral-500" />
                    <span className="font-semibold text-sm">Empleados Afectados</span>
                  </div>
                  <p className="text-3xl font-bold text-neutral-800">0</p>
                  <p className="text-xs text-neutral-400 mt-2">Empleados con intentos de duplicado</p>
                </div>

                <div className="flex flex-col bg-white px-6 py-6 rounded-xl border border-neutral-200 shadow-sm">
                  <div className="flex items-center gap-2 text-neutral-700 mb-4">
                    <Shield size={18} className="text-neutral-500" />
                    <span className="font-semibold text-sm">Similitud Promedio</span>
                  </div>
                  <p className="text-3xl font-bold text-neutral-800">N/A</p>
                  <p className="text-xs text-neutral-400 mt-2">Promedio de similitud detectada</p>
                </div>

              </div>

              {/* TABLE CONTAINER */}
              <div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6 mt-2 flex flex-col gap-5">
                
                <div>
                  <h2 className="font-bold text-lg text-neutral-800">Registro de Intentos</h2>
                  <p className="text-sm text-neutral-500 mt-1">Historial completo de intentos de registro con rostros duplicados</p>
                </div>

                {/* SEARCH BAR */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Buscar por nombre, email o administrador..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-sky-100 text-sm transition"
                  />
                </div>

                {/* TABLE */}
                <div className="border border-neutral-200 rounded-lg overflow-hidden">
                  <div className="grid grid-cols-6 px-4 py-3 text-xs font-semibold text-neutral-700 bg-neutral-50 border-b border-neutral-200">
                    <span>Fecha y Hora</span>
                    <span>Empleado Duplicado</span>
                    <span>Similitud</span>
                    <span>Intento de Registro</span>
                    <span>Admin Responsable</span>
                    <span className="text-right">Detalles</span>
                  </div>
                  
                  <div className="flex items-center justify-center py-10 text-sm text-neutral-400 bg-white">
                    No hay intentos de duplicados registrados
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <>
              {/* PERSONAL */}
              <div className='flex items-center justify-between'>

                <div>
                  <h1 className='font-bold text-2xl mt-4'>Recursos Humanos</h1>
                  <p className='text-neutral-600 text-sm'>Gestión de personal y empleados</p>
                </div>

                {/* BUTTONS */}
                <div className='flex gap-2'>
                  <button className='flex gap-2 items-center font-bold py-2 px-4 bg-sky-100/50 text-sky-500 border border-sky-500 rounded-md cursor-pointer'>
                    < Download size={20}/>
                    Exportar
                  </button>
                  <button 
                    className='flex gap-2 items-center font-bold py-2 px-4 bg-sky-600 text-white rounded-md cursor-pointer'
                    onClick={() => setIsModalOpen(true)}
                  >
                    < UserPlus size={20}/>
                    Agregar empleado
                  </button>
                </div>
              </div>
              {/* CARDS */}

              <div className='grid grid-cols-5 gap-6 mt-6'>

                <div className="flex justify-between items-center bg-white px-6 py-10 rounded-lg border border-neutral-300">
                  <div className="flex flex-col">
                    <p className="text-sm text-neutral-500">Total Personal</p>
                    <p className="text-3xl font-bold mt-1">3</p>
                  </div>
                  <Users size={32} className="text-sky-500" />
                </div>

                <div className="flex justify-between items-center bg-white px-6 py-10 rounded-lg border border-neutral-300">
                  <div className="flex flex-col">
                    <p className="text-sm text-neutral-500">Instructores</p>
                    <p className="text-3xl font-bold mt-1">2</p>
                  </div>
                  <GraduationCap size={32} className="text-sky-500" />
                </div>

                <div className="flex justify-between items-center bg-white px-6 py-10 rounded-lg border border-neutral-300">
                  <div className="flex flex-col">
                    <p className="text-sm text-neutral-500">Desarrolladores</p>
                    <p className="text-3xl font-bold mt-1">0</p>
                  </div>
                  <Code size={32} className="text-sky-500" />
                </div>

                <div className="flex justify-between items-center bg-white px-6 py-10 rounded-lg border border-neutral-300">
                  <div className="flex flex-col">
                    <p className="text-sm text-neutral-500">Administradores</p>
                    <p className="text-3xl font-bold mt-1">1</p>
                  </div>
                  <Shield size={32} className="text-sky-500" />
                </div>

                <div className="flex justify-between items-center bg-white px-6 py-10 rounded-lg border border-neutral-300">
                  <div className="flex flex-col">
                    <p className="text-sm text-neutral-500">Asist. Administrativos</p>
                    <p className="text-3xl font-bold mt-1">0</p>
                  </div>
                  <Users size={32} className="text-sky-500" />
                </div>

              </div>

              {/* VIEW TABS */}
              <div className='mt-4 flex gap-5'>
                {
                  viewTabs
                    .map((tab) => {

                      return (
                        <button 
                          key={tab.label}
                          className={`flex items-center gap-2 py-2 px-20 hover: cursor-pointer ${
                            activeViewTab === tab.id ? "text-sky-500 border-b-2 border-sky-500" : "text-neutral-600"
                          }`}
                          onClick={() => setActiveViewTab(tab.id)}
                        >
                          <span>{tab.label}</span>
                        </button>
                      );
                    })
                }
              </div>

              <div className="w-full bg-white shadow-md rounded-xl p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  {/* SEARCH INPUT */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Buscar por nombre, email o puesto..."
                      className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm"
                    />
                  </div>

                  {/* TYPE SELECT */}
                  <div className="relative">
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full py-2 pl-3 pr-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm bg-white appearance-none"
                    >
                      <option value="todos">Todos los tipos</option>
                      <option value="administrador">Administrador</option>
                      <option value="instructor">Instructor</option>
                    </select>

                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                  </div>

                  {/* STATUS SELECT */}
                  <div className="relative">
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full py-2 pl-3 pr-10 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm bg-white appearance-none"
                    >
                      <option value="todos">Todos los estados</option>
                      <option value="activo">Activo</option>
                      <option value="inactivo">Inactivo</option>
                    </select>

                    <ChevronDown
                      size={18}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                  </div>
                </div>
              </div>

              {/* TABLE */}
              {activeViewTab === "1" && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {empleadosData.map((emp) => (
                    <div
                      key={emp.id}
                      className="bg-white border border-neutral-200 rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition"
                    >
                      {/* AVATAR */}
                      <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-sky-100 flex items-center justify-center text-3xl font-bold text-sky-600 uppercase">
                          {emp.nombre ? emp.nombre.charAt(0) : '?'}
                        </div>
                        {/* STATE */}
                        <span className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-white ${emp.estado === 'activo' ? 'bg-green-500' : 'bg-red-500'}`} />
                      </div>

                      {/* NAME */}
                      <h3 className="mt-4 font-semibold text-neutral-700">
                        {emp.nombre}
                      </h3>

                      {/* TYPE */}
                      <span
                        className={`mt-2 px-3 py-1 text-xs rounded-full flex items-center gap-1 capitalize
                          ${emp.tipo === "Administrador" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}
                        `}
                      >
                        {emp.tipo === "Administrador" ? <Shield size={14} /> : <GraduationCap size={14} />}
                        {emp.tipo}
                      </span>

                      {/* POSITION */}
                      <p className="mt-2 text-sm text-neutral-500">
                        {emp.puesto || 'N/A'}
                      </p>

                      {/* DEPARTMENT */}
                      <p className="text-xs text-neutral-400">
                        {emp.departamento || 'N/A'}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeViewTab === "2" && (
                <div className="mt-6 bg-white rounded-xl border border-neutral-200 overflow-hidden">
                  
                  <div className="grid grid-cols-7 px-6 py-3 text-xs font-semibold text-neutral-500 bg-neutral-50">
                    <span>Nombre</span>
                    <span>Email</span>
                    <span>Tipo</span>
                    <span>Puesto</span>
                    <span>Departamento</span>
                    <span>Estado</span>
                    <span className="text-center">Acciones</span>
                  </div>

                  {empleadosData.map((emp) => (
                    <div
                      key={emp.id}
                      className="grid grid-cols-7 px-6 py-4 items-center text-sm border-t border-neutral-100 hover:bg-neutral-50 transition"
                    >
                      {/* NAME */}
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 shrink-0 rounded-full bg-neutral-100 flex items-center justify-center">
                          <User size={18} className="text-neutral-500" />
                        </div>
                        <span className="font-medium text-neutral-700 truncate">
                          {emp.nombre}
                        </span>
                      </div>

                      {/* EMAIL */}
                      <span className="text-neutral-600 truncate pr-2">{emp.email}</span>

                      {/* TYPE */}
                      <span
                        className={`px-3 py-1 text-xs rounded-full w-fit capitalize flex items-center gap-1
                          ${emp.tipo === "Administrador" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-600"}
                        `}
                      >
                        {emp.tipo === "Administrador" ? <Shield size={14} /> : <GraduationCap size={14} />}
                        {emp.tipo}
                      </span>

                      {/* POSITION */}
                      <span className="text-neutral-600 truncate pr-2">{emp.puesto || 'N/A'}</span>

                      {/* DEPARTMENT */}
                      <span className="text-neutral-600 truncate pr-2">{emp.departamento || 'N/A'}</span>

                      {/* STATE */}
                      <span className={`px-3 py-1 text-xs rounded-full w-fit capitalize ${emp.estado === 'activo' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                        {emp.estado}
                      </span>

                      {/* ACTIONS */}
                      <div className="flex justify-center gap-4">
                        <Eye size={18} className="cursor-pointer text-neutral-400 hover:text-sky-500 transition" />
                        <SquarePen size={18} className="cursor-pointer text-neutral-400 hover:text-amber-500 transition" />
                        <Ban size={18} className="cursor-pointer text-neutral-400 hover:text-red-500 transition" />
                        {/* BOTÓN ELIMINAR CONECTADO AQUÍ */}
                        <Trash2 
                          size={18} 
                          className="cursor-pointer text-red-500 hover:text-red-700 transition" 
                          onClick={() => handleDelete(emp.id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
          
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-hidden">
          
          <div 
            className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()} 
          >
            
            <div className="flex justify-between items-center p-6 border-b border-neutral-200 sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold text-neutral-800">Agregar Nuevo Empleado</h2>
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-full p-1 transition cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            {/* MODAL */}
            <div className="p-6 space-y-8">
              
              <div>
                <h3 className="font-bold text-lg text-neutral-800 mb-4 pb-2 border-b border-neutral-100">Información del Usuario</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClasses}>Nombre Completo *</label>
                    <input 
                      type="text" 
                      name="nombre" 
                      value={formData.nombre} 
                      onChange={handleInputChange} 
                      placeholder="Ej: Juan Pérez García" 
                      className={inputClasses} 
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Correo Electrónico *</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      placeholder="juan.perez@empresa.com" 
                      className={inputClasses} 
                    />
                  </div>
                  <div>
                    <label className={labelClasses}>Teléfono</label>
                    <input 
                      type="tel" 
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="+51 999 999 999" 
                      className={inputClasses} 
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-neutral-800 mb-4 pb-2 border-b border-neutral-100">Foto de Perfil</h3>
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="w-32 h-32 rounded-full bg-neutral-100 border-4 border-dashed border-neutral-200 flex items-center justify-center text-neutral-400">
                    <Camera size={40} strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-sky-50 text-sky-600 border border-sky-200 rounded-lg font-medium hover:bg-sky-100 transition w-fit cursor-pointer">
                      <Camera size={18} />
                      Capturar Foto con Reconocimiento Facial
                    </button>
                    <p className="text-xs text-neutral-500">Opcional: Captura la foto del empleado con verificación biométrica</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg text-neutral-800 mb-4 pb-2 border-b border-neutral-100">Información Laboral</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div>
                    <label className={labelClasses}>Tipo de Empleado *</label>
                    <div className="relative">
                      <select 
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleInputChange}
                        className={`${inputClasses} appearance-none cursor-pointer pr-10 text-neutral-600`}
                      >
                        <option value="Administrador">Administrador</option>
                        <option value="Instructor">Instructor</option>
                        <option value="Desarrollador">Desarrollador</option>
                        <option value="Asistente Administrativo">Asistente Administrativo</option>
                      </select>
                      <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Departamento</label>
                    <div className="relative">
                      <select 
                        name="departamento"
                        value={formData.departamento}
                        onChange={handleInputChange}
                        className={`${inputClasses} appearance-none cursor-pointer pr-10 text-neutral-600`}
                      >
                        <option value="" disabled>Seleccionar departamento</option>
                        <option value="Administración">Administración</option>
                        <option value="Recursos Humanos">Recursos Humanos</option>
                        <option value="Tecnología de la Información">Tecnología de la Información</option>
                        <option value="Desarrollo">Desarrollo</option>
                        <option value="Educación">Educación</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Ventas">Ventas</option>
                        <option value="Soporte Técnico">Soporte Técnico</option>
                        <option value="Operaciones">Operaciones</option>
                        <option value="Finanzas">Finanzas</option>
                      </select>
                      <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Puesto / Posición</label>
                    <div className="relative">
                      <select 
                        name="puesto"
                        value={formData.puesto}
                        onChange={handleInputChange}
                        className={`${inputClasses} appearance-none cursor-pointer pr-10 text-neutral-600`}
                      >
                        <option value="" disabled>Seleccionar puesto</option>
                        <option value="Instructor Senior">Instructor Senior</option>
                        <option value="Instructor Junior">Instructor Junior</option>
                        <option value="Coordinador de Contenidos">Coordinador de Contenidos</option>
                        <option value="Especialista en Formación">Especialista en Formación</option>
                      </select>
                      <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                  <div>
                    <label className={labelClasses}>Fecha de Contratación</label>
                    <div className="relative">
                       <input 
                          type="text" 
                          name="fecha_contratacion"
                          value={formData.fecha_contratacion}
                          onChange={handleInputChange}
                          placeholder="dd/mm/aaaa" 
                          className={`${inputClasses} pr-10 cursor-pointer`} 
                          onFocus={(e) => e.target.type = 'date'} 
                          onBlur={(e) => e.target.type = 'text'} 
                        />
                       <CalendarIcon size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                  
                  <div>
                    <label className={labelClasses}>Estado *</label>
                    <div className="relative">
                      <select 
                        name="estado"
                        value={formData.estado}
                        onChange={handleInputChange}
                        className={`${inputClasses} appearance-none cursor-pointer pr-10 text-neutral-600`}
                      >
                        <option value="activo">Activo</option>
                        <option value="inactivo">Inactivo</option>
                      </select>
                      <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* MODAL FOOTER */}
            <div className="flex justify-end gap-3 p-6 border-t border-neutral-200 bg-neutral-50/50 sticky bottom-0 rounded-b-xl z-10">
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="px-4 py-2 border border-neutral-300 text-neutral-700 rounded-lg font-medium hover:bg-neutral-100 transition cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSubmit}
                className="px-6 py-2 bg-sky-600 text-white rounded-lg font-medium hover:bg-sky-700 transition shadow-sm cursor-pointer"
              >
                Agregar Empleado
              </button>
            </div>

          </div>
        </div>
      )}
    </main>
  )
}
