// src/routes/aprendiz.routes.js
import { Router } from 'express';

import {
    createAprendiz,
    getAprendices,
    getAprendizById,
    updateAprendiz,
    deleteAprendiz
} from '../controllers/aprendiz.controller.js';

import {
    createAprendizValidator,
    updateAprendizValidator,
    idValidator
} from '../validators/aprendiz.validator.js';

const router = Router();

router.post('/', createAprendizValidator, createAprendiz);
router.get('/', getAprendices);
router.get('/:id', idValidator, getAprendizById);
router.put('/:id', updateAprendizValidator, updateAprendiz);
router.delete('/:id', idValidator, deleteAprendiz);

export default router;