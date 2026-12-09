function StudentCard({ Name, Email, Age, course }) {
    return (
        <div className="mt-4 w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-2 hover:border-slate-700 transition">

            <h2 className="text-xl font-bold">{Name}</h2>
            <p>Email: {Email}</p>
            <p>Age: {Age}</p>
            <p>Course: {course}</p>

        </div>
    )
}

export default StudentCard;