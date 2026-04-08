//dni, nombre, apellido, fecha_contratacion, salario, departamento

import { body, param } from "express-validator";

export const idValidator = [
    param('id').isMongoId().withMessage('ID no valida'),
];

export const createAprendizValidator = [
    body('dni')
        .trim().notEmpty().withMessage('El DNI es obligatorio')
        .isLength({ max: 30 }).withMessage('Documento demasiado largo'),
    body('nombre')
        .trim().notEmpty().withMessage('El nombre es obligatorio')
        .isLength({ max: 120 }).withMessage('Nombre demasiado largo'),
    body('apellido')
        .trim().notEmpty().withMessage('El apellido es obligatorio')
        .isLength({ max: 120 }).withMessage('Apellido demasiado largo'),
    body('fecha_contratacion')
        .notEmpty().withMessage('La fecha de contratación es obligatoria')
        .isISO8601().withMessage('La fecha debe tener formato válido (YYYY-MM-DD)')
        .toDate(),
    body('salario')
        .trim().notEmpty().withMessage('El salario es obligatorio')
        .isFloat({ min: 0 }).withMessage('El salario debe ser un número válido'),
    body('departamento')
        .trim().notEmpty().withMessage('El departamento es obligatorio')
        .isLength({ max: 120 }).withMessage('epartamento demasiado largo'),
];

export const updateAprendizValidator = [
    ...idValidator,
    body('dni')
        .optional()
        .trim()
        .isLength({ max: 30 }).withMessage('Documento demasiado largo'),
    body('nombre')
        .optional()
        .trim()
        .isLength({ max: 120 }).withMessage('Nombre demasiado largo'),
    body('apellido')
        .optional()
        .trim()
        .isLength({ max: 120 }).withMessage('Apellido demasiado largo'),
    body('fecha_contratacion')
        .optional()
        .isISO8601()
        .withMessage('Formato inválido (YYYY-MM-DD)')
        .toDate(),
    body('salario')
        .optional()
        .isFloat({ min: 0 }).withMessage('El salario debe ser un número válido'),
    body('departamento')
        .optional()
        .trim()
        .isLength({ max: 120 }).withMessage('Departamento demasiado largo'),
]