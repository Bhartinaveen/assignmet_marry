import Customer, { ICustomer } from '../models/Customer';
import MatchAnalysis from '../models/MatchAnalysis';
import { getSmartRanking, getMatchExplanation, getPersonalizedIntro } from './aiService';

export const calculateBasicScore = (customer: ICustomer, match: ICustomer): number => {
    let score = 0;

    // Opposite gender check
    if (customer.gender === match.gender) return 0;

    // Male matching criteria
    if (customer.gender === 'Male') {
        if (match.age < customer.age) score += 20; // Younger
        if (match.religion === customer.religion) score += 20; // Same religion
        if (match.city === customer.city) score += 15; // Same city
        if (match.wantKids === customer.wantKids) score += 20; // Kids preference matches
        if (match.degree === customer.degree || match.undergradCollege === customer.undergradCollege) score += 10; // Education match
        if (match.income <= customer.income) score += 10; // Earn less or equal
        if (match.height < customer.height) score += 5; // Shorter
    } else {
        // Female matching criteria
        if (match.age >= customer.age) score += 20; // Older or equal
        if (match.religion === customer.religion) score += 20; // Same religion
        if (match.income >= customer.income) score += 20; // Earn more or equal
        if (match.city === customer.city) score += 15; // Same city
        if (match.wantKids === customer.wantKids) score += 15; // Kids preference matches
        if (match.openToRelocate === customer.openToRelocate) score += 10; // Relocation match
    }

    return score;
};

export const getSuggestedMatches = async (customerId: string) => {
    const customer = await Customer.findById(customerId);
    if (!customer) throw new Error("Customer not found");

    // Fetch pool of opposite gender
    const oppositeGender = customer.gender === 'Male' ? 'Female' : 'Male';
    const potentialMatches = await Customer.find({ gender: oppositeGender, _id: { $ne: customer._id } });

    // Calculate basic scores
    const scoredMatches = potentialMatches.map(match => ({
        match,
        basicScore: calculateBasicScore(customer, match)
    })).filter(m => m.basicScore > 40); // Initial threshold filter

    // Sort by basic score descending
    scoredMatches.sort((a, b) => b.basicScore - a.basicScore);

    // AI Processing for top 4 matches to STRICTLY obey Gemini's 15 Requests Per Minute Free Tier limit
    // If we process more, Google will block the IP with a 429 Too Many Requests error.
    const topMatches = scoredMatches.slice(0, 4);

    const enhancedMatches = [];
    
    for (const m of topMatches) {
        const id1 = customer._id.toString();
        const id2 = m.match._id.toString();
        const pairId = id1 < id2 ? `${id1}_${id2}` : `${id2}_${id1}`;
        
        // Check cache first
        const cached = await MatchAnalysis.findOne({ pairId });
        if (cached) {
            enhancedMatches.push({
                customer: m.match,
                matchPercentage: cached.matchPercentage,
                explanation: cached.explanation,
                intro: cached.intro,
                strengths: cached.strengths,
                risks: cached.risks
            });
            continue;
        }

        // Cache miss: Use Gemini for all fields in one call
        const aiAnalysis = await getSmartRanking(customer, m.match);

        const result = {
            customer: m.match,
            matchPercentage: aiAnalysis.score || m.basicScore, // Use AI score if available
            explanation: aiAnalysis.explanation || "Could not generate explanation.",
            intro: aiAnalysis.intro || "Could not generate personalized introduction.",
            strengths: aiAnalysis.strengths || [],
            risks: aiAnalysis.risks || []
        };

        // Save to cache ONLY if there was no error from the AI
        if (!aiAnalysis.error) {
            MatchAnalysis.create({
                pairId,
                matchPercentage: result.matchPercentage,
                explanation: result.explanation,
                intro: result.intro,
                strengths: result.strengths,
                risks: result.risks
            }).catch(err => console.error('Failed to cache match analysis:', err));
        }

        enhancedMatches.push(result);
        
        // Small delay to ensure we don't hit rate limits on free tier
        await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Sort again based on AI enhanced score
    enhancedMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);

    return enhancedMatches;
};
