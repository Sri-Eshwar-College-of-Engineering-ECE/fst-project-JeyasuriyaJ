import React from 'react'

function List({ employees, handleEdit, handleDelete, query }) {

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0
    });

    return (
        <section className='table-section'>
            <div className='table-header'>
                <div>
                    <h2>Employee records</h2>
                    <p>{employees.length} record{employees.length === 1 ? '' : 's'} {query ? `matched "${query}"` : 'found'}.</p>
                </div>
            </div>
            <div className='contain-table'>
                <table className='striped-table'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Salary</th>
                            <th>Joined</th>
                            <th colSpan={2} className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.length > 0 ? (
                            employees.map((employee, i) => (
                                <tr key={employee.id}>
                                    <td>{i + 1}</td>
                                    <td>
                                        <strong>{employee.firstName} {employee.lastName}</strong>
                                    </td>
                                    <td>{employee.email}</td>
                                    <td><span className="pill">{formatter.format(employee.salary)}</span></td>
                                    <td>{employee.date}</td>
                                    <td className="text-right">
                                        <button
                                            onClick={() => handleEdit(employee.id)}
                                            className="button secondary"
                                        >
                                            Edit
                                        </button>
                                    </td>
                                    <td className="text-left">
                                        <button
                                            onClick={() => handleDelete(employee.id)}
                                            className="button danger"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="empty-state">
                                    No employees found. Try a different search term.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default List