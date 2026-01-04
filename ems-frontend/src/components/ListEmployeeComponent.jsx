import React, { useEffect, useState } from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' })

    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [])

    function getAllEmployees() {
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.error(error);
        })
    }

    function addNewEmployee() {
        navigator('/add-employee')
    }

    function updateEmployee(id) {
        navigator(`/edit-employee/${id}`)
    }

    function removeEmployee(id) {
        deleteEmployee(id).then((response) => {
            getAllEmployees();
        }).catch(error => {
            console.error(error);
        })
    }

    // Sorting Logic
    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    // Filter & Sort Employees
    const filteredEmployees = employees.filter(employee => {
        const term = searchTerm.toLowerCase();
        return (
            employee.firstName.toLowerCase().includes(term) ||
            employee.lastName.toLowerCase().includes(term) ||
            employee.email.toLowerCase().includes(term) ||
            (employee.departmentName && employee.departmentName.toLowerCase().includes(term))
        );
    }).sort((a, b) => {
        if (!sortConfig.key) return 0;

        let aValue = a[sortConfig.key] || '';
        let bValue = b[sortConfig.key] || '';

        if (typeof aValue === 'string') aValue = aValue.toLowerCase();
        if (typeof bValue === 'string') bValue = bValue.toLowerCase();

        if (aValue < bValue) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
    });

    const getSortIndicator = (key) => {
        if (sortConfig.key !== key) return ' ↕';
        return sortConfig.direction === 'ascending' ? ' ↑' : ' ↓';
    };

    return (
        <div className='container'>
            <h2 className='text-center'>Employee Hub</h2>

            <div className="row mb-4 align-items-center">
                <div className="col-md-8">
                    <div className="search-container">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search employees by name, email, or department..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="col-md-4 text-end">
                    <button className='btn btn-primary btn-lg' onClick={addNewEmployee}>
                        + Add New Member
                    </button>
                </div>
            </div>

            <div className="glass-panel p-4">
                <table className='table'>
                    <thead>
                        <tr>
                            <th onClick={() => requestSort('id')}>ID {getSortIndicator('id')}</th>
                            <th onClick={() => requestSort('firstName')}>First Name {getSortIndicator('firstName')}</th>
                            <th onClick={() => requestSort('lastName')}>Last Name {getSortIndicator('lastName')}</th>
                            <th onClick={() => requestSort('email')}>Email {getSortIndicator('email')}</th>
                            <th onClick={() => requestSort('departmentName')}>Department {getSortIndicator('departmentName')}</th>
                            <th onClick={() => requestSort('salary')}>Salary {getSortIndicator('salary')}</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredEmployees.map(employee =>
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.firstName}</td>
                                    <td>{employee.lastName}</td>
                                    <td>{employee.email}</td>
                                    <td><span className="badge bg-info text-dark">{employee.departmentName || 'N/A'}</span></td>
                                    <td>${employee.salary}</td>
                                    <td>
                                        <button className='btn btn-info btn-sm me-2' onClick={() => updateEmployee(employee.id)}>Edit</button>
                                        <button className='btn btn-danger btn-sm' onClick={() => removeEmployee(employee.id)}>Remove</button>
                                    </td>
                                </tr>
                            )
                        }
                        {filteredEmployees.length === 0 &&
                            <tr>
                                <td colSpan="7" className="text-center py-4">No employees found.</td>
                            </tr>
                        }
                    </tbody>
                </table>
            </div>
            <div className="text-end mt-3 text-muted" style={{ fontSize: '0.8rem' }}>
                <p>Total Records: {filteredEmployees.length}</p>
            </div>
        </div>
    )
}

export default ListEmployeeComponent
