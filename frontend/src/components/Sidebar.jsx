function Sidebar({ activePage, setActivePage }) {
  const menuItems = [
    "Dashboard",
    "My Tasks",
    "Completed",
    "AI Assistant",
    "Settings"
  ];

  return (
    <div className="sidebar">
      <h2>TaskFlow</h2>

      <nav>
        {menuItems.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              console.log("Clicked:", item);
              setActivePage(item);
            }}
            className={activePage === item ? "active" : ""}
          >
            {item}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;