import { students } from "../data/student.js";
import AppError from "../utils/AppError.js";

export const getStudentById = (req, res, next) => {
    try {
        const id = Number(req.params.id)
        const student = students.find(s => s.id === id)
        if(!student) return next(new AppError(`No student found with ID ${id}`, 404))
        res.status(200).json({status: "success", data: student})
    } catch (err) {
        next(err)
    }
}

// POST new student
export const addStudent = (req, res, next) => {
    try {
        const { id, name, course } = req.body;

        if (!id || !name || !course) {
            return next(new AppError("Please provide id, name, and course", 400));
        }

        const exists = students.some(s => s.id === Number(id));
        if (exists) {
            return next(new AppError(`Student with ID ${id} already exists`, 409));
        }

        const newStudent = { id: Number(id), name, course };
        students.push(newStudent);

        res.status(201).json({
            status: "success",
            data: newStudent
        });
    } catch (err) {
        next(err);
    }
};

// DELETE student
export const deleteStudent = (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return next(new AppError(`No student found with ID ${id}`, 404));
        }

        const deletedStudent = students.splice(index, 1)[0];

        res.status(200).json({
            status: "success",
            message: `Student with ID ${id} deleted successfully`,
            deletedStudent
        });
    } catch (err) {
        next(err);
    }
};