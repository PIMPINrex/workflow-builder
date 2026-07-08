function Sidebar({ addStep }) {
    return (
        <aside className="sidebar">
            <h2>Workflow Studio</h2>

            <p>Build and manage approval workflows.</p>

            <button onClick={addStep}>+ Add Step</button>

            <button>Import Workflow</button>

            <button>Export JSON</button>

            <button>⚙ Settings</button>
        </aside>
    );
}

export default Sidebar;