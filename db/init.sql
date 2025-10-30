CREATE TABLE foods (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    protein NUMERIC,
    carbs NUMERIC,
    fat NUMERIC,
    omega3 NUMERIC,
    omega6 NUMERIC,
    vitamin_a NUMERIC,
    vitamin_c NUMERIC,
    vitamin_d NUMERIC,
    calcium NUMERIC,
    iron NUMERIC,
    magnesium NUMERIC,
    potassium NUMERIC,
    sodium NUMERIC,
    zinc NUMERIC,
    fiber NUMERIC,
    sugar NUMERIC,
    cholesterol NUMERIC,
    calories NUMERIC
);

INSERT INTO foods (name, protein, carbs, fat, calories)
VALUES
('Chicken Breast', 31, 0, 3.6, 165),
('Rice', 2.7, 28, 0.3, 130),
('Avocado', 2, 9, 15, 160);
