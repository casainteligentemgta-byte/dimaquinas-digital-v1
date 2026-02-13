
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardList, ArrowRightLeft, PlusCircle, MinusCircle, History, Package } from 'lucide-react';

// Mock Initial Data simulating SAP Material Master
const INITIAL_MATERIALS = [
    { id: 'MAT-001', description: 'Cemento Polpaico 25kg', unit: 'SACO', stock: 150, location: 'BOD01', price: 4500 },
    { id: 'MAT-002', description: 'Arena Gruesa', unit: 'M3', stock: 12, location: 'BOD01', price: 18000 },
    { id: 'MAT-003', description: 'Ladrillo Fiscal', unit: 'UN', stock: 5000, location: 'OBRA-01', price: 350 },
    { id: 'MAT-004', description: 'Fierro Estriado 10mm', unit: 'BARRA', stock: 300, location: 'BOD01', price: 6200 },
];

const MOVEMENTS_TYPES = {
    '101': { code: '101', name: 'Entrada de Mercancía', type: 'IN', description: 'Recepción de proveedor o producción' },
    '261': { code: '261', name: 'Salida a Proyecto', type: 'OUT', description: 'Consumo para orden/proyecto' },
    '311': { code: '311', name: 'Traslado', type: 'TRANSFER', description: 'Traspaso entre almacenes' },
};

const InventoryModule = () => {
    const [materials, setMaterials] = useState(INITIAL_MATERIALS);
    const [movements, setMovements] = useState([]);
    const [activeTab, setActiveTab] = useState('MMBE'); // MMBE (Stock), MIGO (Movements), MM01 (Create)

    // Form State for MIGO
    const [movementType, setMovementType] = useState('101');
    const [selectedMaterial, setSelectedMaterial] = useState('');
    const [quantity, setQuantity] = useState('');
    const [storageLoc, setStorageLoc] = useState('BOD01');
    const [destStorageLoc, setDestStorageLoc] = useState(''); // Only for 311
    const [reference, setReference] = useState(''); // Order ID or Project ID

    // Form State for MM01
    const [newMatDesc, setNewMatDesc] = useState('');
    const [newMatUnit, setNewMatUnit] = useState('UN');
    const [newMatPrice, setNewMatPrice] = useState('');
    const [newMatLoc, setNewMatLoc] = useState('BOD01');

    const handleCreateMaterial = (e) => {
        e.preventDefault();
        if (!newMatDesc || !newMatPrice) return;

        const newId = `MAT-00${materials.length + 1}`;
        const newMaterial = {
            id: newId,
            description: newMatDesc,
            unit: newMatUnit,
            stock: 0, // SAP starts with 0 stock until MIGO 101/561
            location: newMatLoc,
            price: parseFloat(newMatPrice)
        };

        setMaterials([...materials, newMaterial]);

        // Reset and notify
        setNewMatDesc('');
        setNewMatPrice('');
        alert(`Material ${newId} creado exitosamente.`);
        setActiveTab('MMBE');
    };

    const handleTransaction = (e) => {
        e.preventDefault();

        if (!selectedMaterial || !quantity) return;

        const qty = parseFloat(quantity);
        const matIndex = materials.findIndex(m => m.id === selectedMaterial);

        if (matIndex === -1) return;

        const newMaterials = [...materials];
        const currentMat = newMaterials[matIndex];
        const movDef = MOVEMENTS_TYPES[movementType];

        // Validation for stock availability
        if ((movDef.type === 'OUT' || movDef.type === 'TRANSFER') && currentMat.stock < qty) {
            alert('Error: Stock insuficiente para realizar esta operación (SAP Message: M7 021)');
            return;
        }

        // Logic based on Movement Type
        if (movDef.type === 'IN') {
            // 101: Increase stock
            newMaterials[matIndex] = { ...currentMat, stock: currentMat.stock + qty };
        } else if (movDef.type === 'OUT') {
            // 261: Decrease stock
            newMaterials[matIndex] = { ...currentMat, stock: currentMat.stock - qty };
        } else if (movDef.type === 'TRANSFER') {
            // 311: Decrease from source, Increase in dest
            newMaterials[matIndex] = { ...currentMat, stock: currentMat.stock - qty };

            // Allow creating/finding the destination stock
            const distinctMat = materials.find(m => m.id === selectedMaterial && m.location === destStorageLoc);
            if (distinctMat) {
                // If it exists in array (complex state), update it. 
                // Note: Simplified for demo. In real app, we update by ID+Loc key.
                // Here we just updated the source. Let's find dest index if we use flat list.
                // For this demo, let's just push a new line if not found or update if found.
                // But since state update is async/complex with objects, let's simplify:
                // We just cloned 'materials' to 'newMaterials'. We updated 'currentMat' inside 'newMaterials'.

                const destIndex = newMaterials.findIndex(m => m.id === selectedMaterial && m.location === destStorageLoc);
                if (destIndex !== -1) {
                    newMaterials[destIndex] = { ...newMaterials[destIndex], stock: newMaterials[destIndex].stock + qty };
                } else {
                    newMaterials.push({ ...currentMat, location: destStorageLoc || 'DEST', stock: qty });
                }
            } else {
                newMaterials.push({ ...currentMat, location: destStorageLoc || 'DEST', stock: qty });
            }
        }

        // Generate Material Document
        const docId = `49000${Math.floor(Math.random() * 100000)}`;
        const newMovement = {
            docId,
            date: new Date().toLocaleDateString(),
            type: movementType,
            matId: selectedMaterial,
            matDesc: currentMat.description,
            qty,
            unit: currentMat.unit,
            loc: storageLoc,
            destLoc: destStorageLoc,
            ref: reference,
            user: 'ADMIN' // Hardcoded user
        };

        setMaterials(newMaterials);
        setMovements([newMovement, ...movements]);

        // Reset Form
        setQuantity('');
        setReference('');
        alert(`Documento de Material ${docId} contabilizado exitosamente.`);
    };

    return (
        <div style={{ color: 'var(--color-text-primary)' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Gestión de Materiales (MM)</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Control de inventarios y movimientos logísticos</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                        onClick={() => setActiveTab('MMBE')}
                        style={{
                            padding: '0.8rem 1.5rem',
                            background: activeTab === 'MMBE' ? 'var(--color-brand)' : 'transparent',
                            border: `1px solid ${activeTab === 'MMBE' ? 'var(--color-brand)' : 'rgba(255,255,255,0.1)'}`,
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <Package size={16} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
                        Stock (MMBE)
                    </button>
                    <button
                        onClick={() => setActiveTab('MIGO')}
                        style={{
                            padding: '0.8rem 1.5rem',
                            background: activeTab === 'MIGO' ? 'var(--color-brand)' : 'transparent',
                            border: `1px solid ${activeTab === 'MIGO' ? 'var(--color-brand)' : 'rgba(255,255,255,0.1)'}`,
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <ArrowRightLeft size={16} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
                        Movimientos (MIGO)
                    </button>
                    <button
                        onClick={() => setActiveTab('MM01')}
                        style={{
                            padding: '0.8rem 1.5rem',
                            background: activeTab === 'MM01' ? 'var(--color-brand)' : 'transparent',
                            border: `1px solid ${activeTab === 'MM01' ? 'var(--color-brand)' : 'rgba(255,255,255,0.1)'}`,
                            borderRadius: '4px',
                            color: 'white',
                            cursor: 'pointer'
                        }}
                    >
                        <PlusCircle size={16} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
                        Crear (MM01)
                    </button>
                </div>
            </header>

            <AnimatePresence mode="wait">
                {activeTab === 'MMBE' && (
                    <motion.div
                        key="mmbe"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '8px' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Stock Actual</h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                            <thead>
                                <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)' }}>
                                    <th style={{ padding: '1rem' }}>Material</th>
                                    <th style={{ padding: '1rem' }}>Descripción</th>
                                    <th style={{ padding: '1rem' }}>Almacén</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Stock Libre Util.</th>
                                    <th style={{ padding: '1rem' }}>UMB</th>
                                    <th style={{ padding: '1rem', textAlign: 'right' }}>Valor Unit.</th>
                                </tr>
                            </thead>
                            <tbody>
                                {materials.map((mat, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '1rem', fontFamily: 'var(--font-mono)' }}>{mat.id}</td>
                                        <td style={{ padding: '1rem' }}>{mat.description}</td>
                                        <td style={{ padding: '1rem' }}>{mat.location}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>{mat.stock}</td>
                                        <td style={{ padding: '1rem' }}>{mat.unit}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>${mat.price.toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </motion.div>
                )}

                {activeTab === 'MIGO' && (
                    <motion.div
                        key="migo"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}
                    >
                        {/* Transaction Form */}
                        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '8px' }}>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Registrar Movimiento</h3>
                            <form onSubmit={handleTransaction}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Clase de Movimiento</label>
                                        <select
                                            value={movementType}
                                            onChange={(e) => setMovementType(e.target.value)}
                                            style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        >
                                            {Object.values(MOVEMENTS_TYPES).map(type => (
                                                <option key={type.code} value={type.code}>{type.code} - {type.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Referencia (Orden/Proyecto)</label>
                                        <input
                                            type="text"
                                            value={reference}
                                            onChange={(e) => setReference(e.target.value)}
                                            placeholder={movementType === '261' ? 'EJ: PROY-2024-XA' : 'EJ: OC-88902'}
                                            style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Material</label>
                                    <select
                                        value={selectedMaterial}
                                        onChange={(e) => {
                                            setSelectedMaterial(e.target.value);
                                            // Auto-select source location based on material if possible, or default
                                            const mat = materials.find(m => m.id === e.target.value);
                                            if (mat) setStorageLoc(mat.location);
                                        }}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    >
                                        <option value="">Seleccionar Material...</option>
                                        {/* Show unique material descriptions, simpler for demo */}
                                        {Array.from(new Set(materials.map(m => m.id))).map(id => {
                                            const mat = materials.find(m => m.id === id);
                                            return <option key={id} value={id}>{mat.description} ({mat.id})</option>
                                        })}
                                    </select>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Cantidad</label>
                                        <input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(e.target.value)}
                                            style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Almacén {movementType === '311' ? 'Origen' : ''}</label>
                                        <input
                                            type="text"
                                            value={storageLoc}
                                            onChange={(e) => setStorageLoc(e.target.value)}
                                            style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                        />
                                    </div>
                                    {movementType === '311' && (
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Almacén Destino</label>
                                            <input
                                                type="text"
                                                value={destStorageLoc}
                                                onChange={(e) => setDestStorageLoc(e.target.value)}
                                                placeholder="EJ: OBRA-02"
                                                style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                            />
                                        </div>
                                    )}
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
                                    {movementType === '101' ? <PlusCircle size={20} /> : movementType === '261' ? <MinusCircle size={20} /> : <ArrowRightLeft size={20} />}
                                    Contabilizar
                                </button>
                            </form>

                            <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                <p><strong>Nota:</strong> {MOVEMENTS_TYPES[movementType].description}</p>
                            </div>
                        </div>

                        {/* Recent History Side-panel */}
                        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
                            <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><History size={16} /> Últimos Documentos</h4>
                            {movements.length === 0 ? (
                                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', fontStyle: 'italic' }}>No hay movimientos recientes.</p>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {movements.slice(0, 5).map((mov, i) => (
                                        <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.8rem' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                                                <span style={{ fontWeight: 'bold', color: 'white' }}>Doc. {mov.docId}</span>
                                                <span
                                                    style={{
                                                        background: mov.type === '101' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(244, 67, 54, 0.2)',
                                                        color: mov.type === '101' ? '#81c784' : '#e57373',
                                                        padding: '2px 6px',
                                                        borderRadius: '2px'
                                                    }}
                                                >
                                                    {mov.type}
                                                </span>
                                            </div>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{mov.matDesc}</p>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                                {mov.type === '101' ? '+' : '-'}{mov.qty} {mov.unit} &middot; {mov.loc} {mov.type === '311' ? `→ ${mov.destLoc}` : ''}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'MM01' && (
                    <motion.div
                        key="mm01"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        style={{ background: 'rgba(255,255,255,0.02)', padding: '2rem', borderRadius: '8px', maxWidth: '600px', margin: '0 auto' }}
                    >
                        <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Crear Maestro Material (MM01)</h3>
                        <form onSubmit={handleCreateMaterial}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Descripción del Material</label>
                                <input
                                    type="text"
                                    value={newMatDesc}
                                    onChange={(e) => setNewMatDesc(e.target.value)}
                                    placeholder="EJ: Pintura Blanca Látex 5Gl"
                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    required
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Unidad de Medida</label>
                                    <select
                                        value={newMatUnit}
                                        onChange={(e) => setNewMatUnit(e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    >
                                        <option value="UN">UN - Unidad</option>
                                        <option value="GL">GL - Galón</option>
                                        <option value="LT">LT - Litro</option>
                                        <option value="KG">KG - Kilo</option>
                                        <option value="M3">M3 - Metro Cúbico</option>
                                        <option value="M2">M2 - Metro Cuadrado</option>
                                        <option value="TIR">TIRA - Tira</option>
                                        <option value="SAC">SACO - Saco</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Almacén por defecto</label>
                                    <input
                                        type="text"
                                        value={newMatLoc}
                                        onChange={(e) => setNewMatLoc(e.target.value)}
                                        style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    />
                                </div>
                            </div>

                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Precio Unitario Estimado (CLP)</label>
                                <input
                                    type="number"
                                    value={newMatPrice}
                                    onChange={(e) => setNewMatPrice(e.target.value)}
                                    placeholder="EJ: 15000"
                                    style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px', color: 'white' }}
                                    required
                                />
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
                                Crear Maestro de Material
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default InventoryModule;
