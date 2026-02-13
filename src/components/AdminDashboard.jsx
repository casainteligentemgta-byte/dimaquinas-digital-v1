import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Users, FileImage, LayoutGrid, LogOut, Settings, BarChart, Package } from 'lucide-react';
import InventoryModule from './InventoryModule';
import ProjectsModule from './ProjectsModule';

const AdminDashboard = ({ onLogout }) => {
    const navigate = useNavigate();
    const [activeModule, setActiveModule] = useState(null);

    const handleLogout = () => {
        if (activeModule) {
            setActiveModule(null);
            return;
        }
        onLogout();
        navigate('/admin');
    };

    const modules = [
        { id: 'inventory', title: "Gestión de Inventario (MM)", icon: <Package size={24} />, description: "Control de stock, entradas y salidas (SAP Style)" },
        { id: 'projects', title: "Gestión de Obras", icon: <LayoutGrid size={24} />, description: "Control de proyectos, estados y avances" },
        { id: 'staff', title: "Staff", icon: <Users size={24} />, description: "Editar perfiles del equipo" },
        { id: 'media', title: "Media", icon: <FileImage size={24} />, description: "Biblioteca de imágenes y archivos" },
        { id: 'analytics', title: "Analíticas", icon: <BarChart size={24} />, description: "Estadísticas de visitas" },
        { id: 'settings', title: "Configuración", icon: <Settings size={24} />, description: "Ajustes del sitio" },
    ];

    const renderContent = () => {
        if (activeModule === 'inventory') {
            return <InventoryModule />;
        }
        if (activeModule === 'projects') {
            return <ProjectsModule />;
        }

        // Default Dashboard Interface
        return (
            <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {modules.map((mod, i) => (
                        <motion.div
                            key={i}
                            onClick={() => setActiveModule(mod.id)}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                padding: '2rem',
                                background: 'rgba(255,255,255,0.03)',
                                borderRadius: '8px',
                                border: '1px solid rgba(255,255,255,0.05)',
                                cursor: 'pointer'
                            }}
                            whileHover={{ y: -5, background: 'rgba(255,255,255,0.05)' }}
                        >
                            <div style={{ marginBottom: '1rem', color: 'var(--color-brand)' }}>{mod.icon}</div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{mod.title}</h3>
                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{mod.description}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Actividad Reciente</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[1, 2, 3].map((item) => (
                            <div key={item} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                                <span>Actualización de proyecto: <strong>Casa Lago</strong></span>
                                <span style={{ color: 'var(--color-text-muted)' }}>Hace 2 horas</span>
                            </div>
                        ))}
                    </div>
                </div>
            </>
        );
    };

    return (
        <div style={{ minHeight: '100vh', background: 'var(--color-bg-dark)', color: 'var(--color-text-primary)', display: 'flex' }}>
            {/* Sidebar */}
            <aside style={{ width: '250px', background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ marginBottom: '3rem', cursor: 'pointer' }} onClick={() => setActiveModule(null)}>
                    <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>ADMIN PANEL</p>
                    <h2 style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>DI MATTEO</h2>
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {modules.map((mod, i) => (
                        <div
                            key={i}
                            onClick={() => setActiveModule(mod.id)}
                            style={{
                                padding: '0.8rem',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '1rem',
                                background: activeModule === mod.id ? 'var(--color-brand)' : 'transparent',
                                color: activeModule === mod.id ? 'white' : 'var(--color-text-muted)'
                            }}
                        >
                            {mod.icon}
                            <span>{mod.title}</span>
                        </div>
                    ))}
                </nav>
                <button
                    onClick={handleLogout}
                    style={{
                        marginTop: 'auto',
                        padding: '1rem',
                        background: 'transparent',
                        color: 'var(--color-text-muted)',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        borderTop: '1px solid rgba(255,255,255,0.05)',
                        width: '100%',
                        paddingTop: '2rem',
                        position: 'absolute',
                        bottom: '2rem',
                        left: '2rem'
                    }}
                >
                    <LogOut size={16} />
                    Cerrar Sesión
                </button>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '3rem' }}>
                <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ fontSize: '2rem' }}>{activeModule ? modules.find(m => m.id === activeModule)?.title : 'Dashboard'}</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'black', fontWeight: 'bold' }}>AD</div>
                        <span>Admin User</span>
                    </div>
                </header>

                {renderContent()}

                {!activeModule && (
                    <div style={{ marginTop: '4rem', padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                        <h3 style={{ marginBottom: '1.5rem' }}>Actividad Reciente</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {[1, 2, 3].map((item) => (
                                <div key={item} style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '4px', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Actualización de proyecto: <strong>Casa Lago</strong></span>
                                    <span style={{ color: 'var(--color-text-muted)' }}>Hace 2 horas</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
