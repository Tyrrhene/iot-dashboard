INSERT INTO devices (mac_address, name, type, ip_address, location, status) VALUES
('AA:BB:CC:DD:EE:01', 'Front Door Camera', 'security_camera', '192.168.1.50', 'entrance', 'on'),
('AA:BB:CC:DD:EE:02', 'Back Garden Camera', 'security_camera', '192.168.1.51', 'garden', 'on'),
('AA:BB:CC:DD:EE:03', 'Temperature Sensor', 'sensor', '192.168.1.52', 'living room', 'off'),
('AA:BB:CC:DD:EE:04', 'Hallway PIR Detector', 'pir_detector', '192.168.1.53', 'hallway', 'on'),
('AA:BB:CC:DD:EE:05', 'Front Garden Light', 'security_light', '192.168.1.54', 'front garden', 'off'),
('AA:BB:CC:DD:EE:06', 'Back Garden Light', 'security_light', '192.168.1.55', 'back garden', 'off')
ON CONFLICT (mac_address) DO NOTHING;