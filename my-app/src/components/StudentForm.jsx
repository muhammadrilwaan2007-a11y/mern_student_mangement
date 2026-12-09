import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import studentSchema from '../lib/studentSchema';

const StudentForm = ({ addOn }) => {

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(studentSchema)
    });

    const Submit = (data) => {
        addOn(data);
        reset();
    };

    return (
        <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <form onSubmit={handleSubmit(Submit)} className="flex flex-col gap-4">

                <div className="flex flex-col gap-1">
                    <input
                        {...register("Name")}
                        type="text"
                        placeholder="Enter Name"
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                    {errors.Name && (
                        <p className="text-xs text-red-400">{errors.Name.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <input
                        {...register("Email")}
                        type="email"
                        placeholder="Enter Email"
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                    {errors.Email && (
                        <p className="text-xs text-red-400">{errors.Email.message}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <input
                        {...register("Age", { valueAsNumber: true })}
                        type="number"
                        placeholder="Enter Age"
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3.5 py-2 text-sm text-white"
                    />
                    {errors.Age && (
                        <p className="text-xs text-red-400">{errors.Age.message}</p>
                    )}
                </div>

                <div className="flex items-center gap-3 pt-1">
                    <select
                        {...register("course")}
                        className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
                    >
                        <option value="MERN">MERN</option>
                        <option value="MEAN">MEAN</option>
                        <option value="DJANGO">DJANGO</option>
                        <option value="FLUTTER">FLUTTER</option>
                    </select>

                    <button
                        type="submit"
                        className="bg-white text-black font-medium rounded-lg px-5 py-2 text-sm"
                    >
                        Submit
                    </button>
                </div>

            </form>
        </div>
    );
};

export default StudentForm;