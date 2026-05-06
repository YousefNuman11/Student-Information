const StudentList = ({ students, deleteStudent, editStudent }) => {



    return (
        <div className="card shadow">
            <div className="card-body">
                <h5>Students List</h5>
                <div className="row g-3">
                    {students.length === 0 ? (
                        <div className="col-12">
                            <div className="alert alert-light border text-center mb-0">
                                No students yet.
                            </div>
                        </div>
                    ) : (
                        students.map((s) => (
                            <div className="col-12 col-md-6 col-lg-4" key={s.id}>
                                <div className="card h-100 border-0 shadow-sm">
                                    <div className="card-body">
                                        <h5 className="card-title mb-3">{s.name}</h5>
                                        <p className="card-text mb-2"><strong>Age:</strong> {s.age}</p>
                                        <p className="card-text mb-3"><strong>Major:</strong> {s.major}</p>
                                        <div className="d-flex gap-2">
                                            <button
                                                onClick={() => editStudent(s)}
                                                className="btn btn-warning btn-sm"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => deleteStudent(s.id)}
                                                className="btn btn-danger btn-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    )
}

export default StudentList