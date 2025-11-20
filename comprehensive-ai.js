class ComprehensiveAI {
    constructor() {
        this.responses = {
            // Programming
            'lambda': 'Lambda functions in Python are anonymous functions defined with the lambda keyword. Syntax: lambda arguments: expression. Example: square = lambda x: x**2',
            'function': 'Functions are reusable blocks of code. In Python: def function_name(parameters): return value',
            'python': 'Python is a high-level programming language known for simplicity and readability.',
            'javascript': 'JavaScript is a programming language for web development, both frontend and backend.',
            'html': 'HTML (HyperText Markup Language) is the standard markup language for creating web pages.',
            'css': 'CSS (Cascading Style Sheets) is used for styling and layout of web pages.',
            
            // Science
            'photosynthesis': 'Photosynthesis is the process by which plants convert sunlight, water, and CO2 into glucose and oxygen.',
            'gravity': 'Gravity is the force that attracts objects toward each other. On Earth, it pulls objects toward the center.',
            'atom': 'An atom is the basic unit of matter, consisting of protons, neutrons, and electrons.',
            'dna': 'DNA (Deoxyribonucleic acid) carries genetic information in living organisms.',
            
            // Math
            'algebra': 'Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols.',
            'calculus': 'Calculus is the mathematical study of continuous change, involving derivatives and integrals.',
            'geometry': 'Geometry is the branch of mathematics concerned with shapes, sizes, and properties of space.',
            'statistics': 'Statistics is the study of collecting, analyzing, and interpreting data.',
            
            // History
            'world war': 'World War II (1939-1945) was a global conflict involving most nations, ending with Allied victory.',
            'independence': 'India gained independence from British rule on August 15, 1947.',
            'renaissance': 'The Renaissance was a period of cultural rebirth in Europe from 14th to 17th century.',
            
            // Geography
            'capital': 'Capitals are the primary cities of countries. Examples: New Delhi (India), Paris (France), Tokyo (Japan).',
            'mountain': 'Mount Everest is the highest mountain in the world at 8,848 meters above sea level.',
            'ocean': 'The Pacific Ocean is the largest ocean, covering about 46% of Earth\'s water surface.',
            
            // Health
            'exercise': 'Regular exercise improves cardiovascular health, strengthens muscles, and boosts mental well-being.',
            'nutrition': 'Good nutrition involves eating balanced meals with fruits, vegetables, proteins, and whole grains.',
            'sleep': 'Adults need 7-9 hours of quality sleep per night for optimal health and cognitive function.',
            
            // Technology
            'artificial intelligence': 'AI is technology that enables machines to simulate human intelligence and decision-making.',
            'blockchain': 'Blockchain is a distributed ledger technology that maintains a secure, transparent record of transactions.',
            'internet': 'The Internet is a global network connecting billions of devices worldwide.',
            'smartphone': 'Smartphones are mobile devices that combine phone, computer, and internet capabilities.',
            
            // General Knowledge
            'climate change': 'Climate change refers to long-term shifts in global temperatures and weather patterns.',
            'democracy': 'Democracy is a system of government where citizens have the power to choose their representatives.',
            'economy': 'An economy is the system of production, distribution, and consumption of goods and services.',
            'culture': 'Culture encompasses the beliefs, customs, arts, and social behaviors of a particular group.',
            
            // Literature
            'shakespeare': 'William Shakespeare was an English playwright and poet, known for works like Hamlet and Romeo & Juliet.',
            'novel': 'A novel is a long fictional narrative that typically explores human experiences and emotions.',
            
            // Art
            'painting': 'Painting is the art of applying pigments to a surface to create visual representations or abstract works.',
            'music': 'Music is the art of combining sounds in time to produce beauty of form and emotional expression.'
        };
    }

    getResponse(query) {
        const lowerQuery = query.toLowerCase();
        
        // Check for exact keyword matches
        for (const [keyword, response] of Object.entries(this.responses)) {
            if (lowerQuery.includes(keyword)) {
                return response;
            }
        }
        
        // Topic-based responses
        if (lowerQuery.includes('what is') || lowerQuery.includes('what are')) {
            return "I can help explain topics in programming, science, math, history, geography, health, technology, and general knowledge. Please ask about specific topics.";
        }
        
        if (lowerQuery.includes('how to') || lowerQuery.includes('how do')) {
            return "I can guide you through various topics. Please specify what you'd like to learn about - programming, science, math, or other subjects.";
        }
        
        if (lowerQuery.includes('tell me about')) {
            return "I'd be happy to tell you about various topics! Please specify what subject interests you - science, technology, history, etc.";
        }
        
        return "I can help with programming, science, math, history, geography, health, technology, and general knowledge. What would you like to know?";
    }
}

module.exports = ComprehensiveAI;
