import React, { useState, useEffect } from 'react'
import { Button } from './ui/button'
import {
    getAllStudents,
    createStudent,
    updateStudentById,
    deleteStudentById
} from '../services/StudentApi'

function Students() {

    const [students, setStudents] = useState([])

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    })

    const [editId, setEditId] = useState(null)

    // Fetch all students
    const fetchStudents = async () => {
        try {
            const data = await getAllStudents()
            setStudents(data)
        } catch (error) {
            console.error("Error fetching students:", error)
        }
    }

    useEffect(() => {
        fetchStudents()
    }, [])

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    // Add or update student
    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const studentData = {
                ...formData,
                age: Number(formData.age)
            }

            if (editId) {
                await updateStudentById(editId, studentData)
                console.log("Student updated successfully")
            } else {
                await createStudent(studentData)
                console.log("Student created successfully")
            }

            setFormData({
                name: "",
                email: "",
                department: "",
                age: ""
            })

            setEditId(null)

            fetchStudents()

        } catch (error) {
            console.error("Error submitting form:", error)
        }
    }

    // Cancel editing
    const handleCancel = () => {
        setFormData({
            name: "",
            email: "",
            department: "",
            age: ""
        })

        setEditId(null)
    }

    // Edit student
    const handleEdit = (s) => {
        setFormData({
            name: s.name,
            email: s.email,
            department: s.department,
            age: s.age
        })

        setEditId(s._id)
    }

    // Delete student
    const handleDelete = async (id) => {
        try {
            await deleteStudentById(id)
            console.log("Deleted Successfully")
            fetchStudents()
        } catch (error) {
            console.error("Error in deleting:", error)
        }
    }

    return (
        <div className='container p-5'>

            <h1>Enter Student Values</h1>

            <h2>{editId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    type="text"
                    placeholder='Name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    name="email"
                    type="email"
                    placeholder='Email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    name="department"
                    type="text"
                    placeholder='Department'
                    value={formData.department}
                    onChange={handleChange}
                    required
                />

                <br />

                <input
                    name="age"
                    type="number"
                    placeholder='Age'
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="50"
                    required
                />

                <br />

                <Button type="submit">
                    {editId ? "Update Student" : "Add Student"}
                </Button>

                {editId && (
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={handleCancel}
                    >
                        Cancel
                    </Button>
                )}

            </form>

            <hr />

            <h2>Students List</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((s) => (
                        <tr key={s._id}>

                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.department}</td>
                            <td>{s.age}</td>

                            <td>
                                <Button
                                    type="button"
                                    onClick={() => handleEdit(s)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    type="button"
                                    variant="destructive"
                                    onClick={() => handleDelete(s._id)}
                                >
                                    Delete
                                </Button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    )
}

export default Students