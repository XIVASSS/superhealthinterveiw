const express = require('express');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());
app.use("/api", routes);

//hardcode vehicles
const vehicles = [
    {
        id: 1,
        name: 'Hyndai Car', type: 'SUV',
        pricePerDay: 2500, 
        
    },
    {
        id: 2,
        name: 'honda city Car',
        price: 3550, type: 'Sedan', 
        
    },
    {
        id: 3,
        name: 'mercedes Car',
        price: 12200,
        type: 'Luxury sedan', 
        
    },
];

//get all vehicles
app.get('/vehicles', (req, res) => {
    res.json(vehicles);
});

//book a vehicle
app.post('/book/vehicle/:id', (req, res) => {
    const vehicleId = parseInt(req.params.id);
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle) {
        return res.status(404).json({ message: 'Vehicle not found' });
    }
    vehicle.available = false;
    res.json({ message: 'Vehicle booked successfully' });

if(!vehicle.available){
    return res.status(400).json({ message: 'Vehicle is not available' });
}});

app.post('/check-availability/:id', (req, res) => {
    const vehicleId = parseInt(req.params.id);
    const {startDate, endDate} = req.body;

    const newStart = new Date(startDate);
    const newEnd = new Date(endDate);

    const vehicleBookings = bookings.filter(b => b.vehicleId === vehicleId);

    for(let booking of vehicleBookings){
        const existingStart = new Date(booking.startDate);
        const existingEnd = new Date(booking.endDate);

        if(newStart <= existingEnd && newEnd >= existingStart){
            return res.json({available: false});

            
        }}
         res.json({ message: 'Vehicle is available', available: true });
});





//get all bookings
app.get('/bookings', (req, res) => {
    res.json(bookings);

});



//get a booking by id
app.get('/bookings/:id', (req, res) => {
    const booking = bookings.find(b => b.id === parseInt(req.params.id));
    if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
    }});
app.listen(5000 ,()=>{
    console.log('Server is running on http://localhost:5000');
});
