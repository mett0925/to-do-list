import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from "react";
import { mockData } from "./mockData";
import { todoReducer } from "./reducer";
import { loadTodos, saveTodos } from "./storage";
import { createTodoActions } from "./useTodoActions";
const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  // 첫 렌더 전에 불러와야 저장 effect가 빈 배열로 덮어쓰지 않음
  const [todos, dispatch] = useReducer(
    todoReducer,
    null,
    () => loadTodos() ?? mockData,
  );
  const idRef = useRef(null);
  if (idRef.current === null) {
    idRef.current = todos.reduce((max, t) => Math.max(max, t.id), -1) + 1;
  }

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const actions = createTodoActions(dispatch, idRef);
  return (
    <TodoContext.Provider value={{ todos, ...actions }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodoStore = () => {
  const v = useContext(TodoContext);
  if (!v) throw new Error("useTodoStore must be used within TodoProvider");

  return v;
};
