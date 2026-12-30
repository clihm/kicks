CREATE TABLE IF NOT EXISTS products(id TEXT PRIMARY KEY,name TEXT NOT NULL,type TEXT,category TEXT,price INTEGER NOT NULL CHECK(price>0),image TEXT,tag TEXT,description TEXT,sort INTEGER);
CREATE TABLE IF NOT EXISTS orders(reference TEXT PRIMARY KEY,customer TEXT NOT NULL,items TEXT NOT NULL,total INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS subscribers(email TEXT PRIMARY KEY,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
INSERT OR IGNORE INTO products VALUES
('ridge90','Air Ridge 90','Daily running trainer','Running',190000,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85','NEW DROP','A dependable everyday trainer with a cushioned ride for steady miles and long days.',0),
('highpost88','Highpost 88','Basketball high-top','Basketball',215000,'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=85','BEST SELLER','A supportive court-inspired silhouette made for quick changes of direction.',1),
('strandlow','Strand Low','Everyday low profile','Lifestyle',137000,'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85','EVERYDAY','A clean low-profile shoe that fits easily into an everyday rotation.',2),
('trailform','Trailform XT','Outdoor trail shoe','Outdoor',205000,'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85','TRAIL','A versatile outdoor shoe with a stable feel for mixed terrain.',3),
('paceflex','Paceflex 2','Lightweight running shoe','Running',172000,'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85','NEW DROP','A lightweight option for daily movement and shorter training sessions.',4),
('courtline','Courtline Pro','Performance basketball','Basketball',236000,'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=900&q=85','COURT','A court-ready profile with a secure fit and responsive feel.',5),
('everyday01','Everyday 01','Classic lifestyle sneaker','Lifestyle',130000,'https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85','ESSENTIAL','A simple everyday sneaker with a timeless shape.',6),
('ridgewalk','Ridgewalk Mid','Outdoor mid-cut shoe','Outdoor',222000,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85','OUTDOOR','A supportive mid-cut option for walks and outdoor days.',7);
UPDATE products SET image=replace(image,'37bADDab0fa2','37baddab0fa2');
