const supabase = require('../config/supabaseClient');

class CityController {
    // Get all cities
    static async index(req, res) {
        try {
            const { data: cities, error } = await supabase
                .from('cities')
                .select('*')
                .order('name', { ascending: true });

            if (error) throw error;
            return res.status(200).json(cities);
        } catch (error) {
            console.error('Error fetching cities:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    // Get a single city
    static async show(req, res) {
        try {
            const { id } = req.params;
            const { data: city, error } = await supabase
                .from('cities')
                .select('*')
                .eq('id', id)
                .single();

            if (error) throw error;
            if (!city) return res.status(404).json({ error: 'City not found' });

            return res.status(200).json(city);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Create a new city
    static async store(req, res) {
        try {
            const { name, iata_code } = req.body;

            if (!name || !iata_code) {
                return res.status(400).json({ error: 'Name and IATA code are required' });
            }

            const { data: newCity, error } = await supabase
                .from('cities')
                .insert([{ name, iata_code: iata_code.toUpperCase() }])
                .select()
                .single();

            if (error) throw error;
            return res.status(201).json(newCity);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Update an existing city
    static async update(req, res) {
        try {
            const { id } = req.params;
            const { name, iata_code } = req.body;
            
            const updates = {};
            if (name) updates.name = name;
            if (iata_code) updates.iata_code = iata_code.toUpperCase();

            const { data: updatedCity, error } = await supabase
                .from('cities')
                .update(updates)
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            if (!updatedCity) return res.status(404).json({ error: 'City not found' });

            return res.status(200).json(updatedCity);
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }

    // Delete a city
    static async destroy(req, res) {
        try {
            const { id } = req.params;

            const { error } = await supabase
                .from('cities')
                .delete()
                .eq('id', id);

            if (error) {
                // Handle foreign key constraint violation
                if (error.code === '23503') {
                     return res.status(400).json({ error: 'Cannot delete city because it is referenced by existing flights.' });
                }
                throw error;
            }

            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    }
}

module.exports = CityController;
