import { useState, useEffect } from 'react';
import { Trash2, CheckCircle, Circle, Plus, ListTodo } from 'lucide-react';

const API_URL = "http://127.0.0.1:8000/todos";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const [filter, setFilter] = useState("all"); // 'all', 'active', 'completed'

  useEffect(() => { fetchTodos(); }, []);

  const fetchTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTodos(data);
  };

  const addTodo = async (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, completed: false }),
    });
    if (res.ok) { setTask(""); fetchTodos(); }
  };

  const toggleTodo = async (todo) => {
    await fetch(`${API_URL}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...todo, completed: !todo.completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  const filteredTodos = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <ListTodo size={28} />
            <h1 className="text-2xl font-bold tracking-tight">Task Master</h1>
          </div>
          <p className="text-indigo-100 text-sm">Organize your work, one byte at a time.</p>
        </div>

        {/* Input Section */}
        <form onSubmit={addTodo} className="p-6 border-b border-slate-100 flex gap-2">
          <input 
            type="text" 
            value={task} 
            onChange={(e) => setTask(e.target.value)} 
            placeholder="What's the plan?"
            className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors">
            <Plus size={24} />
          </button>
        </form>

        {/* Filters */}
        <div className="flex justify-center gap-4 py-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {['all', 'active', 'completed'].map((f) => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`${filter === f ? 'text-indigo-600 underline decoration-2 underline-offset-4' : 'hover:text-slate-800'}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List Section */}
        <div className="max-h-[400px] overflow-y-auto">
          {filteredTodos.length === 0 ? (
            <div className="p-10 text-center text-slate-400">
              <p>No tasks found here!</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-50">
              {filteredTodos.map(todo => (
                <li key={todo.id} className="group flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                  <div 
                    className="flex items-center gap-3 cursor-pointer flex-1"
                    onClick={() => toggleTodo(todo)}
                  >
                    {todo.completed ? 
                      <CheckCircle className="text-emerald-500" size={20} /> : 
                      <Circle className="text-slate-300 group-hover:text-indigo-400" size={20} />
                    }
                    <span className={`${todo.completed ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
                      {todo.task}
                    </span>
                  </div>
                  <button 
                    onClick={() => deleteTodo(todo.id)} 
                    className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Info */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between text-xs text-slate-500">
          <span>{todos.filter(t => !t.completed).length} tasks remaining</span>
          <span>FastAPI Backend ⚡</span>
        </div>
      </div>
    </div>
  );
}

export default App;