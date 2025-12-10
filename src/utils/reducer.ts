
export function taskReducer(state: any[], action: any) {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];
    case "TOGGLE":
      return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t);
    case "DELETE":
      return state.filter(t => t.id !== action.payload);
    case "EDIT":
      return state.map(t => t.id === action.payload.id ? { ...t, text: action.payload.text } : t);
    case "REORDER":
      const arr = [...state];
      const [removed] = arr.splice(action.payload.source.index, 1);
      arr.splice(action.payload.destination.index, 0, removed);
      return arr;
    default:
      return state;
  }
}
