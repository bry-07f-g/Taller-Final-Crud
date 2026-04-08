//dni, nombre, apellido, fecha_contratacion, salario, departamento

import { validationResult } from "express-validator";
import Aprendiz from "../models/Aprendiz.js";

const handleValidation = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return true;
    }
    return false;
};

/** Crear aprendiz */
export const createAprendiz = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        // Normaliza campos opcionales a string vacío
        const payload = {
            dni: req.body.dni,
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            fecha_contratacion: req.body.fecha_contratacion, // ✅ sin ''
            salario: req.body.salario, // ✅ número
            departamento: req.body.departamento ?? '',
        };

        const created = await Aprendiz.create(payload);
        res.status(201).json(created);

    } catch (err) {
        // Manejo de duplicados
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Duplicado',
                fields: err.keyValue
            });
        }
        next(err);
    }
};

/** Listar aprendices */
export const getAprendices = async (req, res, next) => {
    try {
        const { q, page = 1, limit = 20 } = req.query;

        const filter = q
            ? {
                $or: [
                    { dni: new RegExp(q, 'i') },
                    { nombre: new RegExp(q, 'i') },
                    { apellido: new RegExp(q, 'i') },
                ]
            }
            : {};

        const skip = (Number(page) - 1) * Number(limit);

        const [items, total] = await Promise.all([
            Aprendiz.find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(Number(limit)),
            Aprendiz.countDocuments(filter)
        ]);

        res.json({
            items,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit))
        });

    } catch (err) {
        next(err);
    }
};

/** Obtener por ID */
export const getAprendizById = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const item = await Aprendiz.findById(req.params.id);
        if (!item) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        res.json(item);

    } catch (err) {
        next(err);
    }
};

/** Actualizar */
export const updateAprendiz = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const payload = {
            ...req.body
        };

        const updated = await Aprendiz.findByIdAndUpdate(
            req.params.id,
            payload,
            { new: true, runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({ message: 'Empleado no encontrado' });
        }

        res.json(updated);

    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'Duplicado',
                fields: err.keyValue
            });
        }
        next(err);
    }
};

export const deleteAprendiz = async (req, res, next) => {
 try {
    if (handleValidation(req, res)) return;
    const deleted = await Aprendiz.findByIdAndDelete(req.params.id);
    
    if (!deleted) return res.status(404).json({ message: 'Empleado noe ncontrado' });
    res.json({ message: 'Eliminado correctamente' });
    } catch (err) {
    next(err);
 }
};