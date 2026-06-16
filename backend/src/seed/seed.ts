import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Customer from '../models/Customer';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/matchmaker';

const namesMale = ['Rahul', 'Amit', 'Vikram', 'Rohan', 'Suresh', 'Karan', 'Arjun', 'Siddharth', 'Aditya', 'Ravi'];
const namesFemale = ['Priya', 'Neha', 'Riya', 'Anjali', 'Pooja', 'Sneha', 'Kriti', 'Divya', 'Swati', 'Megha'];
const lastNames = ['Sharma', 'Singh', 'Gupta', 'Jain', 'Patel', 'Kumar', 'Verma', 'Yadav', 'Rao', 'Das'];
const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Ahmedabad'];
const religions = ['Hindu', 'Muslim', 'Sikh', 'Christian', 'Jain'];
const castes = [
  'Agarwal', 'Arora', 'Baniya', 'Brahmin - Bhumihar', 'Brahmin - Gaur', 
  'Brahmin - Iyer', 'Brahmin - Kanyakubj', 'Brahmin - Saraswat', 'Brahmin - Saryuparin',
  'Gupta', 'Iyer', 'Jat', 'Kamma', 'Kapu', 'Kayastha', 'Khatri', 'Lingayat',
  'Maratha', 'Menon', 'Nair', 'Patel', 'Rajput', 'Reddy', 'SC', 'ST', 'Sindhi',
  'Sonar', 'Sutar', 'Thakur', 'Vaisya', 'Vanniyar', 'Yadav', 'None'
];
const colleges = ['IIT', 'NIT', 'DU', 'MU', 'VIT', 'BITS Pilani', 'Local College'];
const degrees = ['B.Tech', 'B.Sc', 'B.Com', 'B.A.', 'MBA', 'M.Tech'];
const companies = ['TCS', 'Infosys', 'Google', 'Microsoft', 'Amazon', 'StartUp', 'Self-Employed', 'Wipro'];
const designations = ['Software Engineer', 'Manager', 'Analyst', 'Consultant', 'Business Owner', 'Teacher'];
const preferences = ['Yes', 'No', 'Maybe'] as const;

function randomElement<T>(arr: T[] | readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] as T;
}

function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const generateProfiles = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Customer.deleteMany({});
    console.log('Cleared existing customers');

    const profiles = [];

    for (let i = 0; i < 100; i++) {
      const isMale = i < 50; // 50 males, 50 females
      const gender = isMale ? 'Male' : 'Female';
      const firstName = isMale ? randomElement(namesMale) : randomElement(namesFemale);
      const lastName = randomElement(lastNames);
      
      const age = randomNumber(22, 38);
      // Generate realistic DOB
      const dateOfBirth = new Date();
      dateOfBirth.setFullYear(dateOfBirth.getFullYear() - age);
      dateOfBirth.setMonth(randomNumber(0, 11));
      dateOfBirth.setDate(randomNumber(1, 28));

      const height = isMale ? randomNumber(165, 185) : randomNumber(150, 175);
      
      profiles.push({
        firstName,
        lastName,
        gender,
        dateOfBirth,
        age,
        height,
        country: 'India',
        city: randomElement(cities),
        
        undergradCollege: randomElement(colleges),
        degree: randomElement(degrees),
        
        income: randomNumber(500000, 3000000), // 5L to 30L
        currentCompany: randomElement(companies),
        designation: randomElement(designations),
        
        siblings: randomNumber(0, 3),
        languagesKnown: ['English', 'Hindi', randomElement(['Marathi', 'Tamil', 'Telugu', 'Gujarati', 'Punjabi'])],
        
        caste: randomElement(castes),
        religion: randomElement(religions),
        wantKids: randomElement(preferences),
        openToRelocate: randomElement(preferences),
        openToPets: randomElement(preferences),
        maritalStatus: randomElement(['Never Married', 'Divorced', 'Widowed', 'Awaiting Divorce'])
      });
    }

    await Customer.insertMany(profiles);
    console.log('Successfully inserted 100 dummy profiles!');
    
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

generateProfiles();
