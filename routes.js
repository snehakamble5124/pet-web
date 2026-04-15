import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Product, Order, Service, Booking, Pet, Event, Ticket } from './models.js';

const router = express.Router();

// Middleware to mock Auth (Simplifying for demo, usually expecting Bearer token)
const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretpetstorekey123');
            req.user = await User.findById(decoded.id).select('-password');
            next();
        } else {
            res.status(401).json({ message: 'Not authorized, no token' });
        }
    } catch (error) {
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

// --- AUTH ---
router.post('/auth/register', async (req, res) => {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({ name, email, password: hashedPassword });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'supersecretpetstorekey123', { expiresIn: '30d' });
    res.status(201).json({ _id: user._id, name: user.name, email: user.email, token });
});

router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'supersecretpetstorekey123', { expiresIn: '30d' });
        res.json({ _id: user._id, name: user.name, email: user.email, token });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
});

// --- SEED DATA ---
router.post('/seed', async (req, res) => {
    await Product.deleteMany({});
    await Service.deleteMany({});
    await Event.deleteMany({});
    
    await Product.insertMany([
        { name: 'Royal Canin Max', description: 'Complete feed for large dogs.', price: 3400, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400', category: 'food' },
        { name: 'Whiskas Ocean Fish', description: 'Nutritious cat food.', price: 1200, image: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400', category: 'food' },
        { name: 'Kong Classic Dog Toy', description: 'Durable rubber chew toy.', price: 950, image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=400', category: 'toys' },
        { name: 'Interactive Cat Feather', description: 'Stimulating feather wand.', price: 450, image: 'https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=400', category: 'toys' },
        { name: 'Adjustable Dog Harness', description: 'Comfortable & padded harness.', price: 1500, image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400', category: 'accessories' },
        { name: 'Premium Cat Tree', description: 'Multi-level scratching post.', price: 8900, image: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=400', category: 'accessories' },
        { name: 'Flea & Tick Shampoo', description: 'Veterinary formulated wellness shampoo.', price: 650, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0c7?w=400', category: 'grooming' },
        { name: 'Winter Pet Sweater', description: 'Cozy woolen sweater for small dogs.', price: 850, image: 'https://images.unsplash.com/photo-1537151641189-e685b67326c5?w=400', category: 'clothes' }
    ]);

    await Service.insertMany([
        { name: 'Premium Dog Spa', description: 'Includes deep cleansing, conditioning, breed styling, ear cleaning, and nail trim.', price: 2500, category: 'Grooming' },
        { name: 'Feline Grooming Package', description: 'Gentle waterless bath, detangling, coat conditioning, and claw trimming.', price: 1800, category: 'Grooming' },
        { name: 'Luxury Pet Resort', description: '24/7 care, large play areas, customized feeding, and daily webcam updates.', price: 1500, category: 'Boarding' },
        { name: 'Puppy Training Academy', description: '6-week program addressing obedience, potty training, and positive reinforcement.', price: 8000, category: 'Training' },
        { name: 'At-Home Vet Clinic', description: 'Routine checkups, vaccinations, and consultation done in the comfort of your home.', price: 1200, category: 'Veterinary' },
        { name: 'Dog Walking Service', description: 'Professionally planned 1-hour active walks across safe neighborhood trails.', price: 400, category: 'Walking' }
    ]);

    await Event.insertMany([
        { title: 'National Dog Show 2026', description: 'The grandest stage for pedigree dogs to showcase agility and elegance. Register your pet or just come watch!', date: new Date('2026-06-15'), price: 500, image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=400' },
        { title: 'Mega Pet Adoption Drive', description: 'Over 200 adorable rescued dogs and cats looking for their forever homes. Adopt, dont shop.', date: new Date('2026-06-18'), price: 0, image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400' },
        { title: 'Feline Welfare Symposium', description: 'Expert led panels on cat health, behavioral training, and advanced nutrition.', date: new Date('2026-07-02'), price: 1200, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400' },
        { title: 'Paws & Paint Workshop', description: 'A fun afternoon painting portraits of your pets with guidance from local artists.', date: new Date('2026-07-20'), price: 850, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400' }
    ]);

    res.json({ message: 'Data seeded successfully' });
});

// --- PRODUCTS ---
router.get('/products', async (req, res) => {
    const products = await Product.find({});
    res.json(products);
});

router.post('/orders', protect, async (req, res) => {
    const { items, totalPrice } = req.body;
    if (items && items.length === 0) return res.status(400).json({ message: 'No items in order' });
    const order = new Order({ user: req.user._id, items, totalPrice });
    await order.save();
    res.status(201).json(order);
});

router.get('/orders/myorders', protect, async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('items.product');
    res.json(orders);
});

// --- SERVICES ---
router.get('/services', async (req, res) => {
    const services = await Service.find({});
    res.json(services);
});

router.post('/bookings', protect, async (req, res) => {
    const { service, date } = req.body;
    const booking = new Booking({ user: req.user._id, service, date });
    await booking.save();
    res.status(201).json(booking);
});

router.get('/bookings/mybookings', protect, async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id }).populate('service');
    res.json(bookings);
});

// --- PROFILE & PET HEALTH ---
router.get('/pets', protect, async (req, res) => {
    const pets = await Pet.find({ user: req.user._id });
    res.json(pets);
});

router.post('/pets', protect, async (req, res) => {
    const { name, species, breed } = req.body;
    const pet = new Pet({ user: req.user._id, name, species, breed, healthRecords: [] });
    await pet.save();
    res.status(201).json(pet);
});

router.post('/pets/:id/health', protect, async (req, res) => {
    const { description, vetName, date } = req.body;
    const pet = await Pet.findById(req.params.id);
    if (!pet || pet.user.toString() !== req.user._id.toString()) {
        return res.status(404).json({ message: 'Pet not found' });
    }
    pet.healthRecords.push({ description, vetName, date });
    await pet.save();
    res.json(pet);
});

// --- EVENTS ---
router.get('/events', async (req, res) => {
    const events = await Event.find({});
    res.json(events);
});

router.post('/tickets', protect, async (req, res) => {
    const { event, quantity } = req.body;
    const ticket = new Ticket({ user: req.user._id, event, quantity });
    await ticket.save();
    res.status(201).json(ticket);
});

export default router;
