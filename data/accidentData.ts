export interface AccidentRecord {
  id: number;
  date: string;
  time: string;
  location: string;
  vehicleType: string;
  cause: string;
  injuries: number;
  severity: "Low" | "Medium" | "High";
}

export const accidentData: AccidentRecord[] = [
  { id: 1, date: "2024-01-05", time: "08:30", location: "Downtown", vehicleType: "Car", cause: "Speeding", injuries: 2, severity: "Medium" },
  { id: 2, date: "2024-01-12", time: "17:45", location: "Highway 101", vehicleType: "Truck", cause: "Distracted Driving", injuries: 3, severity: "High" },
  { id: 3, date: "2024-01-18", time: "22:10", location: "Suburb Area", vehicleType: "Motorcycle", cause: "Drunk Driving", injuries: 1, severity: "High" },
  { id: 4, date: "2024-02-03", time: "06:15", location: "Downtown", vehicleType: "Car", cause: "Red Light Violation", injuries: 0, severity: "Low" },
  { id: 5, date: "2024-02-14", time: "14:30", location: "Industrial Zone", vehicleType: "Truck", cause: "Speeding", injuries: 4, severity: "High" },
  { id: 6, date: "2024-02-22", time: "09:00", location: "School Zone", vehicleType: "Car", cause: "Distracted Driving", injuries: 1, severity: "Medium" },
  { id: 7, date: "2024-03-01", time: "11:45", location: "Highway 101", vehicleType: "Bus", cause: "Weather Conditions", injuries: 5, severity: "High" },
  { id: 8, date: "2024-03-10", time: "16:20", location: "Downtown", vehicleType: "Motorcycle", cause: "Speeding", injuries: 1, severity: "Medium" },
  { id: 9, date: "2024-03-18", time: "07:00", location: "Suburb Area", vehicleType: "Car", cause: "Fatigue", injuries: 2, severity: "Medium" },
  { id: 10, date: "2024-03-25", time: "20:30", location: "Highway 101", vehicleType: "Car", cause: "Drunk Driving", injuries: 3, severity: "High" },
  { id: 11, date: "2024-04-02", time: "13:15", location: "Downtown", vehicleType: "Bicycle", cause: "Red Light Violation", injuries: 1, severity: "Low" },
  { id: 12, date: "2024-04-08", time: "18:45", location: "Industrial Zone", vehicleType: "Truck", cause: "Mechanical Failure", injuries: 0, severity: "Low" },
  { id: 13, date: "2024-04-15", time: "23:00", location: "Highway 101", vehicleType: "Car", cause: "Speeding", injuries: 2, severity: "High" },
  { id: 14, date: "2024-04-22", time: "10:30", location: "School Zone", vehicleType: "Car", cause: "Distracted Driving", injuries: 2, severity: "Medium" },
  { id: 15, date: "2024-05-01", time: "15:00", location: "Suburb Area", vehicleType: "Motorcycle", cause: "Speeding", injuries: 1, severity: "Medium" },
  { id: 16, date: "2024-05-10", time: "08:00", location: "Downtown", vehicleType: "Bus", cause: "Weather Conditions", injuries: 3, severity: "Medium" },
  { id: 17, date: "2024-05-18", time: "19:30", location: "Highway 101", vehicleType: "Car", cause: "Fatigue", injuries: 2, severity: "High" },
  { id: 18, date: "2024-05-25", time: "12:00", location: "Industrial Zone", vehicleType: "Truck", cause: "Speeding", injuries: 1, severity: "Medium" },
  { id: 19, date: "2024-06-03", time: "21:15", location: "Downtown", vehicleType: "Car", cause: "Drunk Driving", injuries: 4, severity: "High" },
  { id: 20, date: "2024-06-10", time: "06:45", location: "School Zone", vehicleType: "Bicycle", cause: "Red Light Violation", injuries: 1, severity: "Low" },
  { id: 21, date: "2024-06-18", time: "14:00", location: "Highway 101", vehicleType: "Car", cause: "Distracted Driving", injuries: 2, severity: "Medium" },
  { id: 22, date: "2024-06-25", time: "09:30", location: "Suburb Area", vehicleType: "Car", cause: "Mechanical Failure", injuries: 0, severity: "Low" },
  { id: 23, date: "2024-07-04", time: "17:00", location: "Downtown", vehicleType: "Motorcycle", cause: "Speeding", injuries: 3, severity: "High" },
  { id: 24, date: "2024-07-12", time: "11:00", location: "Industrial Zone", vehicleType: "Truck", cause: "Fatigue", injuries: 2, severity: "Medium" },
  { id: 25, date: "2024-07-20", time: "22:45", location: "Highway 101", vehicleType: "Car", cause: "Drunk Driving", injuries: 5, severity: "High" },
  { id: 26, date: "2024-07-28", time: "07:30", location: "School Zone", vehicleType: "Car", cause: "Speeding", injuries: 1, severity: "Medium" },
  { id: 27, date: "2024-08-05", time: "16:00", location: "Downtown", vehicleType: "Car", cause: "Weather Conditions", injuries: 0, severity: "Low" },
  { id: 28, date: "2024-08-13", time: "13:30", location: "Suburb Area", vehicleType: "Bus", cause: "Distracted Driving", injuries: 4, severity: "High" },
  { id: 29, date: "2024-08-20", time: "20:00", location: "Highway 101", vehicleType: "Car", cause: "Speeding", injuries: 2, severity: "Medium" },
  { id: 30, date: "2024-08-28", time: "10:00", location: "Industrial Zone", vehicleType: "Motorcycle", cause: "Red Light Violation", injuries: 1, severity: "Medium" },
];

export function getTimeCategory(time: string): string {
  const hour = parseInt(time.split(":")[0]);
  if (hour >= 5 && hour < 9) return "Early Morning";
  if (hour >= 9 && hour < 12) return "Morning";
  if (hour >= 12 && hour < 15) return "Afternoon";
  if (hour >= 15 && hour < 18) return "Evening";
  if (hour >= 18 && hour < 21) return "Night";
  return "Late Night";
}

export function aggregateByField<T extends string>(data: AccidentRecord[], field: keyof AccidentRecord): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  data.forEach((d) => {
    const key = String(d[field]);
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function aggregateByTimeOfDay(data: AccidentRecord[]): { name: string; value: number }[] {
  const order = ["Early Morning", "Morning", "Afternoon", "Evening", "Night", "Late Night"];
  const counts: Record<string, number> = {};
  order.forEach((o) => (counts[o] = 0));
  data.forEach((d) => {
    const cat = getTimeCategory(d.time);
    counts[cat] = (counts[cat] || 0) + 1;
  });
  return order.map((name) => ({ name, value: counts[name] }));
}

export function aggregateInjuriesByLocation(data: AccidentRecord[]): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  data.forEach((d) => {
    counts[d.location] = (counts[d.location] || 0) + d.injuries;
  });
  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
