import { useState } from "react"


const StudentForm = ({ saveStudent, editingStudent }) => {
    const [name, setName] = useState(editingStudent?.name ?? "")
    const [age, setAge] = useState(editingStudent?.age ?? "")
    const [major, setMajor] = useState(editingStudent?.major ?? "")

    const handleSubmit = (e) => {
        e.preventDefault()
        saveStudent({
            id: editingStudent?.id, 
            name, 
            age, 
            major
        })
        setName("")
        setAge("")
        setMajor("")
      

    }
    return (
        <form className="card shadow p-4" onSubmit={handleSubmit}>
            <h5>{editingStudent ?
                "Update Student" :
                "Add Student"}</h5>
            <div className="row">
                <div className="col">
                    <input type="text" placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control" required />
                </div>
                <div className="col">
                    <input type="number" placeholder="Age"
                     value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="form-control" required />
                </div>
                <div className="col">

                    <input type="text" placeholder="Major"
                    value={major}
                        onChange={(e) => setMajor(e.target.value)}
                        className="form-control" required />
                </div>
                <div className="col">
                    <button
                        className="btn 
                    btn-primary w-100">Save</button>
                </div>

            </div>
        </form>
    )
}

export default StudentForm