
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, MapPin, Calendar, User, PlusCircle, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const INITIAL_PROJECTS = [
    {
        id: 'OBRA-24-001',
        name: 'Casa Lago',
        location: 'Villarrica, Región de la Araucanía',
        client: 'Familia Mendoza',
        status: 'En Ejecución',
        progress: 65,
        manager: 'Arq. Andrea Di Matteo',
        startDate: '2023-11-15'
    },
    {
        id: 'OBRA-24-002',
        name: 'Loft Industrial',
        location: 'Barrio Italia, Santiago',
        client: 'Inversiones Urbanas SPA',
        status: 'Terminado',
        progress: 100,
        manager: 'Arq. Carlo Di Matteo',
        startDate: '2023-08-01'
    },
    {
        id: 'OBRA-24-003',
        name: 'Remodelación Oficinas Centrales',
        location: 'Las Condes, Santiago',
        client: 'TechCorp Chile',
        status: 'En Diseño',
        progress: 15,
        manager: 'Arq. Carla Di Matteo',
        startDate: '2024-02-01'
    },
];

const STATUS_COLORS = {
    'En Diseño': 'var(--color-text-muted)',
    'En Ejecución': '#81c784', // Greenish
    'Terminado': '#64b5f6', // Blueish
    'Detenido': '#e57373', // Reddish
};

const ProjectsModule = () => {
    const [projects, setProjects] = useState(INITIAL_PROJECTS);
    const [view, setView] = useState('LIST'); // LIST or CREATE

    // Form State
    const [newName, setNewName] = useState('');
    const [newLocation, setNewLocation] = useState('');
    const [newClient, setNewClient] = useState('');
    const [newStatus, setNewStatus] = useState('En Diseño');
    const [newManager, setNewManager] = useState('');

    const handleCreateProject = (e) => {
        e.preventDefault();
        const newId = `OBRA-24-00${projects.length + 1}`;
        const newProject = {
            id: newId,
            name: newName,
            location: newLocation,
            client: newClient,
            status: newStatus,
            progress: 0,
            manager: newManager,
            startDate: new Date().toISOString().split('T')[0]
        };

        setProjects([...projects, newProject]);
        setView('LIST');
        setNewName('');
        setNewLocation('');
        setNewClient('');
        alert(`Proyecto ${newId} creado exitosamente.`);
    };

    return (
        <div style={{ color: 'var(--color-text-primary)' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Gestión de Obras</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Administración de proyectos y estados de avance</p>
                </div>
                <button
                    onClick={() => setView(view === 'LIST' ? 'CREATE' : 'LIST')}
                    style={{
                        padding: '0.8rem 1.5rem',
                        background: view === 'LIST' ? 'var(--color-brand)' : 'transparent',
                        border: `1px solid ${view === 'LIST' ? 'var(--color-brand)' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: '4px',
                        color: 'white',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    {view === 'LIST' ? <PlusCircle size={18} /> : <AlertCircle size={18} />}
                    {view === 'LIST' ? 'Nueva Obra' : 'Cancelar'}
                </button>
            </header>

            <AnimatePresence mode="wait">
                {view === 'LIST' ? (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}
                    >
                        {projects.map((project, i) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: '8px',
                                    padding: '1.5rem',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        background: 'rgba(255,255,255,0.1)',
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '4px',
                                        fontFamily: 'var(--font-mono)'
                                    }}>
                                        {project.id}
                                    </span>
                                    <span style={{
                                        fontSize: '0.7rem',
                                        color: STATUS_COLORS[project.status] || 'white',
                                        border: `1px solid ${STATUS_COLORS[project.status] || 'white'}`,
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '10px'
                                    }}>
                                        {project.status.toUpperCase()}
                                    </span>
                                </div>
                                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>{project.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                                    <MapPin size={14} />
                                    {project.location}
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                                        <span>Avance</span>
                                        <span>{project.progress}%</span>
                                    </div>
                                    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
                                        <div style={{
                                            width: `${project.progress}%`,
                                            height: '100%',
                                            background: STATUS_COLORS[project.status] || 'white',
                                            borderRadius: '2px'
                                        }} />
                                    </div>
                                </div>

                                <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'grid', gap: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <User size={14} />
                                        {project.manager}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Building2 size={14} />
                                        {project.client}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <Calendar size={14} />
                                        Inicio: {project.startDate}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div
                        key="create"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{ maxWidth: '600px', margin: '0 auto', background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '8px' }}
                    >
                        <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Registrar Nueva Obra</h3>
                        <form onSubmit={handleCreateProject}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Nombre del Proyecto</label>
                                <input
                                    type="text"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    placeholder="EJ: Residencia Los Ríos"
                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Ubicación</label>
                                    <input
                                        type="text"
                                        value={newLocation}
                                        onChange={(e) => setNewLocation(e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        required
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Cliente</label>
                                    <input
                                        type="text"
                                        value={newClient}
                                        onChange={(e) => setNewClient(e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        required
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Jefe de Obra (Manager)</label>
                                    <input
                                        type="text"
                                        value={newManager}
                                        onChange={(e) => setNewManager(e.target.value)}
                                        placeholder="EJ: Arq. Juan Pérez"
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Estado Inicial</label>
                                    <select
                                        value={newStatus}
                                        onChange={(e) => setNewStatus(e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    >
                                        <option value="En Diseño">En Diseño</option>
                                        <option value="En Ejecución">En Ejecución</option>
                                        <option value="Terminado">Terminado</option>
                                    </select>
                                </div>
                            </div>
                            <button
                                type="submit"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'var(--color-brand)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: '0.5rem'
                                }}
                            >
                                <PlusCircle size={20} />
                                Crear Obra
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsModule;
