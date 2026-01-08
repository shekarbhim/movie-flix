const SidebarToggle = ({ collapsed, setCollapsed }) => {
  return (
    <button
      className={`toggle-btn ${collapsed ? "collapsed" : ""}`}
      onClick={() => setCollapsed(!collapsed)}
      aria-label="Toggle sidebar"
    >
      {collapsed ? "»" : "«"}
    </button>
  );
};

export default SidebarToggle;
