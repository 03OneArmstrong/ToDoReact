import { useState } from 'react'

function Component() {

    const [inputValor, setInputValor] = useState('')
    const [lista, setLista] = useState([])
    const [listaFiltrada, setListaFiltrada] = useState([])
    const [filtroActivo, setFiltroActivo] = useState('todos')
    const [filtrar, setFiltrar] = useState([
        { id: 1, nombre: 'Todos', marcar: false, valor: 'todos' },
        { id: 2, nombre: 'Hechos', marcar: false, valor: true },
        { id: 3, nombre: 'No hechos', marcar: false, valor: false }
    ])

    // Inicializar el id
    let id = lista.at(-1)?.id ?? 0

    const agregarTarea = () => {
        if (inputValor.trim() === '') {
            alert('Debes rellenar el espacio para poder guardar una tarea')
            return;
        }

        const nueva = { id: id + 1, nombre: inputValor, hecho: false }

        setLista((prev) => [...prev, nueva])
        setListaFiltrada(prev => [...prev, nueva])
        setInputValor('')
        console.log(lista);
    }

    const eliminarTarea = (id) => {
        setLista((prev) => prev.filter((obj) => obj.id !== id))
        setListaFiltrada((prev) => prev.filter((obj) => obj.id !== id))
    }

    const marcarTarea = (id) => {
        setLista((obj) => obj.map((obj) => obj.id === id ? { ...obj, hecho: !obj.hecho } : obj))
        setListaFiltrada((obj) => obj.map((obj) => obj.id === id ? { ...obj, hecho: !obj.hecho } : obj))
    }

    const marcarCheck = (id, valor) => {
        setFiltrar((prev) => prev.map((obj) => ({
            ...obj,
            marcar: obj.id === id
        })))
        setFiltroActivo(valor)
    }

    const filtrarDatos = () => {
        if (filtroActivo === 'todos') {
            setListaFiltrada(lista)
        } else {
            setListaFiltrada(lista.filter((obj) => obj.hecho === filtroActivo))
        }
    }

    return (
        <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', alignItems: 'center', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', border: '1px solid', padding: '30px', borderRadius: '8px' }}>
                    <input type="text"
                        value={inputValor}
                        onChange={(e) => setInputValor(e.target.value)}
                    />
                    <button onClick={agregarTarea}>Añadir</button>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', alignItems: 'center' }}>

                        {filtrar.map((obj) => (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '5px', alignItems: 'center' }}
                                key={obj.id}>
                                <input type="checkbox"
                                    id={obj.id}
                                    checked={obj.marcar}
                                    onChange={() => marcarCheck(obj.id, obj.valor)}
                                />
                                <p>{obj.nombre}</p>
                            </div>
                        ))}
                        <button onClick={filtrarDatos}>Filtrar</button>
                    </div>

                </div>
                {lista.length > 0 &&
                    <div style={{ border: '1px solid', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <ul style={{ margin: '10px', padding: '10px' }}>
                            {listaFiltrada.map((obj) => (
                                <li
                                    style={{ listStyleType: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                                    key={obj.id}>
                                    <p style={{ textDecoration: obj.hecho ? 'line-through' : 'none' }}>Nombre: {obj.nombre}</p>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', alignItems: 'center' }}>
                                        <button onClick={() => eliminarTarea(obj.id)}>Eliminar</button>
                                        <button onClick={() => marcarTarea(obj.id)}>Marcar</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                }
            </div>
        </>
    )
}

export default Component
