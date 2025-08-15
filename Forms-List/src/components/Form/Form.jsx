import { useState } from "react";
import "./Form.css"; // Importamos el CSS

const Form = () => {
    const [taskInput, setTaskInput] = useState('');
    const [urgency, setUrgency] = useState('Bajo');
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('All');

    const sendForm = (e) => {
        e.preventDefault();
        if (taskInput.trim() === '') return; 
        setTasks([...tasks, { name: taskInput, urgency }]);
        setTaskInput('');
        setUrgency('Bajo');
    };

    const handleDelete = (id) => {
        setTasks(tasks.filter((_, index) => id !== index));
    };

    const filteredTasks = tasks.filter(task => 
        filter === 'All' ? true : task.urgency === filter
    );

    return (
        <div className="todo-container">
            <h1 className="title">Basic ToDo</h1>

            {/* Filtro */}
            <div className="filter-container">
                <label>Filter: </label>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="All">All</option>
                    <option value="Bajo">Bajo</option>
                    <option value="Medio">Medio</option>
                    <option value="Alto">Alto</option>
                </select>
            </div>

            {/* Formulario */}
            <form onSubmit={sendForm} className="form-container">
                <input
                    onChange={(e) => setTaskInput(e.target.value)}
                    placeholder="Ingresa una tarea"
                    value={taskInput}
                />
                <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                >
                    <option value="Bajo">Bajo</option>
                    <option value="Medio">Medio</option>
                    <option value="Alto">Alto</option>
                </select>
                <button type="submit">Agregar</button>
            </form>

            {/* Lista de tareas filtrada */}
            <ul className="task-list">
                {filteredTasks.length > 0 && filteredTasks.map((task, index) => (
                    <li key={index} className={`task-item ${task.urgency.toLowerCase()}`}>
                        <span>{task.name}</span>
                        <span className="urgency-tag">{task.urgency}</span>
                        <button onClick={() => handleDelete(index)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Form;
