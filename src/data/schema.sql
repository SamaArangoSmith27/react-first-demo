-- Create the category table if it does not already exist
CREATE TABLE IF NOT EXISTS category (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

-- Seed initial categories safely (skips if they already exist)
INSERT INTO category (name)
VALUES ('fruits'), ('vegetables'), ('dairy')
ON CONFLICT (name) DO NOTHING;

-- Create the product table with a foreign key to category
CREATE TABLE IF NOT EXISTS product (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    stocked BOOLEAN NOT NULL DEFAULT FALSE,
    category_id INTEGER NOT NULL REFERENCES category(id) ON DELETE RESTRICT
);

-- Index the foreign key for faster joins and deletes
CREATE INDEX IF NOT EXISTS idx_product_category_id ON product(category_id);
