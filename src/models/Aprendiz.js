//dni, nombre, apellido, fecha_contratacion, salario, departamento
import { Schema, model } from "mongoose";

const aprendizSchema = new Schema({
    dni: {
        type: String,
        required: true,
        trim: true,
        maxlength: 30,
        unique: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120,
    },
    apellido: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120,
    },
    fecha_contratacion: {
        type: Date,
        required: true
    },
    salario: {
        type: Number,
        required: true,
        min: 0
    },
    departamento: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120,
    }
    },
    { timestamps: true }
);

export default model('Aprendiz', aprendizSchema);