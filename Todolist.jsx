import React, { useState, useMemo } from 'react';
import './TodoList.css';

const TodoItem = React.memo(({ todo, toggleComplete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span className="todo-text">
        {todo.text}
      </span>
      <button 
        onClick={() => toggleComplete(todo.id)}
        className={`complete-button ${todo.completed ? 'undo' : 'complete'}`}
      >
        {todo.completed ? '미완료로' : '완료'}
      </button>
    </li>
  );
});

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };

    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const filteredTodos = useMemo(() => {
    if (!searchTerm) {
      return todos;
    }
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return todos.filter(todo =>
      todo.text.toLowerCase().includes(lowerCaseSearchTerm)
    );
  }, [todos, searchTerm]);

  return (
    <div className="todo-list-container">
      <h1>할 일 관리 앱 📝</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="새로운 할 일을 입력하세요"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleAddTodo();
            }
          }}
        />
        <button onClick={handleAddTodo}>
          추가
        </button>
      </div>
      
      <hr />

      <div className="search-area">
        <input
          type="text"
          placeholder="할 일 검색..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <ul className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleComplete={toggleComplete}
            />
          ))
        ) : (
          <p className="no-todos">할 일이 없거나 검색 결과가 없습니다.</p>
        )}
      </ul>
    </div>
  );
}

export default TodoList;