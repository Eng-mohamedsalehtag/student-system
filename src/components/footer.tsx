function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "10px",
        backgroundColor: "#f0f0f0",
      }}
    >
      <p>
        Copyright &copy; {new Date().getFullYear()} Student Management System
      </p>
    </footer>
  );
}

export default Footer;
