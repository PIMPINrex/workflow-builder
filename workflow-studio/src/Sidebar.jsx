import { APP_VERSION } from "./config";
function Sidebar({ addStep, onReset, onExport, onImport }) {
    return (
        <aside className="sidebar">
            <h2>Workflow Studio</h2>

            <p>Build and manage approval workflows.</p>

            <button onClick={addStep}>+ Add Step</button>

            <button onClick={onImport}>
                Import Workflow
            </button>

            <button onClick={onExport}>
                Export JSON
            </button>

            <button>⚙ Settings</button>

            <button
                className="sidebar-reset-btn"
                onClick={onReset}
            >
                Reset Workflow
            </button>

            <div className="sidebar-footer">
                <span>Workflow Studio</span>
                <span className="app-version">
                    v{APP_VERSION}
                </span>
            </div>
        </aside>
    );
}

export default Sidebar;