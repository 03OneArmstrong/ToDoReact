import { useState } from 'react'

function Component() {

    const [inputValor, setInputValor] = useState('')
    const [lista, setLista] = useState([])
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

        setLista((prev) => [...prev, { id: id + 1, nombre: inputValor, hecho: false }])
        setInputValor('')
        console.log(lista);
    }

    const eliminarTarea = (id) => {
        setLista((prev) => prev.filter((obj) => obj.id !== id))
    }

    const marcarTarea = (id) => {
        setLista((obj) => obj.map((obj) => obj.id === id ? { ...obj, hecho: !obj.hecho } : obj))
    }

    const marcarCheck = (id) => {
        setFiltrar((prev) => prev.map((obj) => obj.id === id ? {...obj, marcar: !obj.marcar}: obj))
    }

    const filtrarDatos = (objeto) => {
        setLista((prev) => prev.filter((obj) => objeto.valor === obj.hecho ))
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

                    {filtrar.map((obj, index) => (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '5px', alignItems: 'center' }}
                            key={index}>
                            <input type="checkbox"
                                id={obj.id}
                                checked={obj.marcar}
                                onChange={() => marcarCheck(obj.id)}
                            />
                            <p>{obj.nombre}</p>
                            <button onClick={() => filtrarDatos(obj)}>Filtrar</button>
                        </div>
                    ))}
                    </div>

                </div>
                {lista.length > 0 &&
                    <div style={{ border: '1px solid', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <ul style={{ margin: '10px', padding: '10px' }}>
                            {lista.map((obj) => (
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
