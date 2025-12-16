DROP TABLE IF EXISTS market_data;

CREATE TABLE market_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL,  -- 'cold', 'hot', 'scrap'
    date TEXT NOT NULL,
    json_data TEXT NOT NULL, -- 存储完整的数据点 JSON 字符串
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 插入一些初始数据以防为空
INSERT INTO market_data (category, date, json_data) VALUES 
('cold', '2023-12-01', '[{"name":"华东地区","value":4200},{"name":"华北地区","value":4150},{"name":"华南地区","value":4280}]'),
('hot', '2023-12-01', '[{"name":"HRC Index","value":3800},{"name":"East China","value":3750},{"name":"North China","value":3720}]'),
('scrap', '2023-12-01', '[{"name":"重废","value":2800},{"name":"中废","value":2650},{"name":"统料","value":2400}]');