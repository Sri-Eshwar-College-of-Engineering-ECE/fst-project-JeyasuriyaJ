import React from 'react';

function Navbar({ darkMode, setDarkMode, currentView, employees }) {

    const handleExportCSV = () => {
        if (!employees?.length) return;
        const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Salary', 'Date'];
        const rows = employees.map(e =>
            [e.id, e.firstName, e.lastName, e.email, e.salary, e.date].join(',')
        );
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'employees.csv';
        a.click();
        URL.revokeObjectURL(url);
    };

    const views = { dashboard: 'Dashboard', add: 'Add Employee', edit: 'Edit Employee' };

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <span className="navbar-logo">👥</span>
                <span className="navbar-title">Team Central</span>
            </div>

            <div className="navbar-breadcrumb">
                <span className="breadcrumb-root">Employee Management</span>
                <span className="breadcrumb-sep">›</span>
                <span className="breadcrumb-current">{views[currentView] || 'Dashboard'}</span>
            </div>

            <div className="navbar-actions">
                {currentView === 'dashboard' && (
                    <button className="button secondary navbar-btn" onClick={handleExportCSV} title="Export to CSV">
                        ⬇ Export CSV
                    </button>
                )}
                <button
                    className="button secondary navbar-btn icon-btn"
                    onClick={() => setDarkMode(d => !d)}
                    title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                    {darkMode ? '☀️' : '🌙'}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
