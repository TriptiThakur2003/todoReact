function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>To-Do List App</h1>
    </header>
  );
}

const styles = {
  header: {
    padding: "16px",
    backgroundColor: "#1e293b",
    textAlign: "center",
  },
  title: {
    color: "#ffffff",
    margin: 0,
  },
};

export default Header;
