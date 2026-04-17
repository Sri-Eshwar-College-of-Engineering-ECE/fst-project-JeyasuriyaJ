import React, { useState, useEffect } from 'react'
import Swal from 'sweetalert2';

import Header from './Header';
import List from './List';
import Add from './Add';
import Edit from './Edit';

import { employeesData } from '../../data';

const currencyFormatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0
});

function Dashboard({ setCurrentView, setAppEmployees }) {

    const [employees, setEmployees] = useState(employeesData);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [isAdding, setIsAdding] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [query, setQuery] = useState('');

    useEffect(() => {
        setAppEmployees(employees);
    }, [employees, setAppEmployees]);

    useEffect(() => {
        if (isAdding) setCurrentView('add');
        else if (isEditing) setCurrentView('edit');
        else setCurrentView('dashboard');
    }, [isAdding, isEditing, setCurrentView]);

    const handleEdit = (id) => {
        const [employee] = employees.filter(employee => employee.id === id);
        setSelectedEmployee(employee);
        setIsEditing(true);
    }

    const handleDelete = (id) => {
        Swal.fire({
            icon: 'warning',
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
            cancelButtonText: 'No, cancel!',
        }).then(result => {
            if (result.value) {
                const [employee] = employees.filter(employee => employee.id === id);
                Swal.fire({
                    icon: 'success',
                    title: 'Deleted!',
                    text: `${employee.firstName} ${employee.lastName}'s data has been deleted.`,
                    showConfirmButton: false,
                    timer: 1500,
                });
                setEmployees(employees.filter(employee => employee.id !== id));
            }
        });
    }

    const filteredEmployees = employees.filter(employee => {
        const search = query.toLowerCase();
        return [employee.firstName, employee.lastName, employee.email, employee.salary, employee.date]
            .join(' ')
            .toLowerCase()
            .includes(search);
    });

    const totalPayroll = employees.reduce((sum, employee) => sum + Number(employee.salary), 0);
    const averageSalary = employees.length ? totalPayroll / employees.length : 0;

    return (
        <div className='container'>
            <Header
                setIsAdding={setIsAdding}
                query={query}
                setQuery={setQuery}
            />

            {!isAdding && !isEditing && (
                <>
                    <div className="summary-grid">
                        <div className="summary-card">
                            <span className="summary-label">Total employees</span>
                            <h2>{employees.length}</h2>
                            <p>All active team members.</p>
                        </div>
                        <div className="summary-card">
                            <span className="summary-label">Total payroll</span>
                            <h2>{currencyFormatter.format(totalPayroll)}</h2>
                            <p>Combined compensation total.</p>
                        </div>
                        <div className="summary-card">
                            <span className="summary-label">Average salary</span>
                            <h2>{currencyFormatter.format(Math.round(averageSalary))}</h2>
                            <p>Average salary of the team.</p>
                        </div>
                    </div>
                    <List
                        employees={filteredEmployees}
                        handleEdit={handleEdit}
                        handleDelete={handleDelete}
                        query={query}
                    />
                </>
            )}
            {isAdding && (
                <Add
                    employees={employees}
                    setEmployees={setEmployees}
                    setIsAdding={setIsAdding}
                />
            )}
            {isEditing && (
                <Edit
                    employees={employees}
                    selectedEmployee={selectedEmployee}
                    setEmployees={setEmployees}
                    setIsEditing={setIsEditing}
                />
            )}
        </div>
    )
}

export default Dashboard;
