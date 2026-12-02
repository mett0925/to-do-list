import { ACTIONS } from "./actions";

export const createTodoActions = (dispatch, idRef) => ({
  createTodo: (content) =>
    dispatch({
      type: ACTIONS.CREATE,
      todo: {
        id: idRef.current++,
        isDone: false,
        content,
        date: new Date().getTime(),
      },
    }),
  toggleTodo: (id) => dispatch({ type: ACTIONS.TOGGLE, id }),
  updateTodo: (targetId, updates) =>
    dispatch({ type: ACTIONS.UPDATE, targetId, updates }),
  deleteTodo: (id) => dispatch({ type: ACTIONS.DELETE, id }),
});
