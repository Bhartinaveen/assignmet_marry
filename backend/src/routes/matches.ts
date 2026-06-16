import express from 'express';
import { getSuggestedMatches } from '../services/matchingService';

const router = express.Router();

// Get matches for a customer
router.get('/:customerId', async (req, res) => {
    try {
        const matches = await getSuggestedMatches(req.params.customerId);
        res.json(matches);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching matches', error: (error as any).message });
    }
});

// Mock send match email
router.post('/send', (req, res) => {
    const { customerId, matchId, introMessage } = req.body;
    
    // In a real app, this would send an email.
    console.log(`Sending match email to customer ${customerId} about match ${matchId}`);
    console.log(`Message: ${introMessage}`);

    res.json({ message: 'Match sent successfully' });
});

export default router;
