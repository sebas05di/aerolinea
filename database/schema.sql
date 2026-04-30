-- schema.sql
-- Create cities table
CREATE TABLE cities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    iata_code VARCHAR(3) NOT NULL UNIQUE
);

-- Create flights table
CREATE TABLE flights (
    id SERIAL PRIMARY KEY,
    origin_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
    destination_id INTEGER NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
    departure_date TIMESTAMP WITH TIME ZONE NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    -- Ensure origin and destination are not the same
    CONSTRAINT chk_different_cities CHECK (origin_id != destination_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE flights ENABLE ROW LEVEL SECURITY;

-- Create basic policies (adjust as needed for actual Auth integration)
-- Allow public read access
CREATE POLICY "Allow public read access on cities" ON cities FOR SELECT USING (true);
CREATE POLICY "Allow public read access on flights" ON flights FOR SELECT USING (true);

-- For admin operations, you would typically check auth.uid() or a specific role
CREATE POLICY "Allow authenticated full access on cities" ON cities FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated full access on flights" ON flights FOR ALL USING (auth.role() = 'authenticated');
