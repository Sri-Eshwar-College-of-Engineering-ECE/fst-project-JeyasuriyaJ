import React from 'react'

function Header({ setIsAdding, query, setQuery }) {
    return (
        <header className="page-header">
            <div>
                <p className="eyebrow">Employee management</p>
                <h1>Team Central</h1>
                <p className="subtitle">Modern employee records, payroll totals, and edit controls in one dashboard.</p>
            </div>
            <div className="header-actions">
                <label className="search-box">
                    <input
                        type="search"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        placeholder="Search by name, email, or salary"
                    />
                </label>
                <button onClick={() => setIsAdding(true)} className="button primary">Add Employee</button>
            </div>
        </header>
    )
}

export default Header