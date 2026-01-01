function ToDoItem({ todo }) {
  return (
    <div style={styles.item}>
      <input type="checkbox" />

      <span style={styles.text}>{todo.text}</span>

      <button style={styles.deleteBtn}>Delete</button>
    </div>
  );
}

const styles = {
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
  },
  text: {
    minWidth: "200px",
    textAlign: "left",
  },
  deleteBtn: {
    padding: "4px 8px",
    cursor: "pointer",
  },
};

export default ToDoItem;
