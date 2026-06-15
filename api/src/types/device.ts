export interface Device {
  id: number;
  mac_address: string;
  name: string;
  type: string;
  ip_address: string;
  location: string;
  status: string;
  created_at: Date;
  updated_at: Date;
}
