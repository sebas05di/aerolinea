const supabase = require('../config/supabaseClient');

class FlightController {
    // Get all flights with optional filters (used for public side)
    static async index(req, res) {
        try {
            const { origin_id, destination_id, date } = req.query;

            let query = supabase
                .from('flights')
                .select(`
                    id, 
                    departure_date, 
                    price, 
                    stock,
                    origin:cities!origin_id (id, name, iata_code),
                    destination:cities!destination_id (id, name, iata_code)
                `);

            if (origin_id) {
                query = query.eq('origin_id', origin_id);
            }
            if (destination_id) {
                query = query.eq('destination_id', destination_id);
            }
            if (date) {
                // Assuming date is in 'YYYY-MM-DD' format
                const startOfDay = `${date}T00:00:00.000Z`;
                const endOfDay = `${date}T23:59:59.999Z`;
                query = query.gte('departure_date', startOfDay).lte('departure_date', endOfDay);
            }

            const { data: flights, error } = await query;

            if (error) throw error;

            return res.status(200).json(flights);
        } catch (error) {
            console.error('Error fetching flights:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    // Get a single flight by ID
    static async show(req, res) {
        try {
            const { id } = req.params;
            const { data: flight, error } = await supabase
                .from('flights')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            if (!flight) return res.status(404).json({ error: 'Flight not found' });

            return res.status(200).json(flight);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Create a new flight (Admin)
    static async store(req, res) {
        try {
            const { origin_id, destination_id, departure_date, price, stock } = req.body;

            // Basic validation
            if (!origin_id || !destination_id || !departure_date || !price || stock === undefined) {
                return res.status(400).json({ error: 'All fields are required' });
            }
            if (origin_id === destination_id) {
                return res.status(400).json({ error: 'Origin and destination must be different' });
            }

            const { data: newFlight, error } = await supabase
                .from('flights')
                .insert([{ origin_id, destination_id, departure_date, price, stock }])
                .select()
                .single();

            if (error) throw error;

            return res.status(201).json(newFlight);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Update an existing flight (Admin)
    static async update(req, res) {
        try {
            const { id } = req.params;
            const updates = req.body;

            if (updates.origin_id && updates.destination_id && updates.origin_id === updates.destination_id) {
                return res.status(400).json({ error: 'Origin and destination must be different' });
            }

            const { data: updatedFlight, error } = await supabase
                .from('flights')
                .update(updates)
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            if (!updatedFlight) return res.status(404).json({ error: 'Flight not found' });

            return res.status(200).json(updatedFlight);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Delete a flight (Admin)
    static async destroy(req, res) {
        try {
            const { id } = req.params;

            const { error } = await supabase
                .from('flights')
                .delete()
                .eq('id', id);

            if (error) throw error;

            return res.status(204).send(); // No content
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

module.exports = FlightController;
