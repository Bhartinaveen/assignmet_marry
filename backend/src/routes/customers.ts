import express from 'express';
import Customer from '../models/Customer';

const router = express.Router();

// Get all customers (for dashboard)
router.get('/', async (req, res) => {
    try {
        const customers = await Customer.find().select('-__v');
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// Get single customer details
router.get('/:id', async (req, res) => {
    try {
        const customer = await Customer.findById(req.params.id);
        if (!customer) return res.status(404).json({ message: 'Customer not found' });
        res.json(customer);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

export default router;
