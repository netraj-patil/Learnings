from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 1. The Data Model
class Todo(BaseModel):
    id: Optional[int] = None
    task: str
    completed: bool = False

# 2. In-memory "Database"
todo_db = []
id_counter = 1

# 3. Routes
@app.get("/todos", response_model=List[Todo])
async def get_todos():
    return todo_db

@app.post("/todos", response_model=Todo)
async def create_todo(todo: Todo):
    global id_counter
    todo.id = id_counter
    todo_db.append(todo)
    id_counter += 1
    return todo

@app.put("/todos/{todo_id}", response_model=Todo)
async def update_todo(todo_id: int, updated_todo: Todo):
    for index, todo in enumerate(todo_db):
        if todo.id == todo_id:
            # Update the task or completion status
            todo_db[index].task = updated_todo.task
            todo_db[index].completed = updated_todo.completed
            return todo_db[index]
    raise HTTPException(status_code=404, detail="Todo not found")

@app.delete("/todos/{todo_id}")
async def delete_todo(todo_id: int):
    for index, todo in enumerate(todo_db):
        if todo.id == todo_id:
            todo_db.pop(index)
            return {"message": "Task deleted successfully"}
    raise HTTPException(status_code=404, detail="Todo not found")