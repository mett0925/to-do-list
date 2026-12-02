import React, { useEffect, useRef, useState } from "react";
import "./TodoEditor.css";
import { useTodoStore } from "../context/todo/TodoContext";
const TodoEditor = () => {
  const { createTodo } = useTodoStore();
  const [content, setContent] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const onSubmit = () => {
    if (content.trim()) {
      createTodo(content);
      setContent("");
    }
    inputRef.current?.focus();
  };

  const onKeyDown = (e) => {
    // 한글 조합 중 Enter는 두 번 들어오므로 무시
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      onSubmit();
    }
  };

  return (
    <div className="Editor">
      <input
        type="text"
        ref={inputRef}
        value={content}
        onKeyDown={onKeyDown}
        onChange={(e) => setContent(e.target.value)}
        placeholder="새로운 Todo..."
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
};

export default TodoEditor;
