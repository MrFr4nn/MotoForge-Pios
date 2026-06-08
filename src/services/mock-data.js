// Mock data for development
export const mockEvents = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    name: 'Balkan Drift Championship 2026',
    competitionType: 'Drifting',
    location: 'Split, HR',
    date: '2026-06-15T09:00:00Z',
    maxCapacity: 120,
    registrationStart: '2026-05-01T00:00:00Z',
    registrationEnd: '2026-06-10T23:59:59Z',
    eligibleVehicleTypes: [0, 1, 4, 5]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    name: 'Alpine Hillclimb Sprint',
    competitionType: 'Hillclimb',
    location: 'Samobor, HR',
    date: '2026-07-22T08:00:00Z',
    maxCapacity: 85,
    registrationStart: '2026-05-10T00:00:00Z',
    registrationEnd: '2026-07-15T23:59:59Z',
    eligibleVehicleTypes: [0, 4, 5]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    name: 'Motorcycle Grand Prix',
    competitionType: 'Road Racing',
    location: 'Rijeka, HR',
    date: '2026-08-10T10:00:00Z',
    maxCapacity: 150,
    registrationStart: '2026-05-20T00:00:00Z',
    registrationEnd: '2026-08-03T23:59:59Z',
    eligibleVehicleTypes: [1, 3]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    name: 'SUV Cross Country Rally',
    competitionType: 'Rally',
    location: 'Plitvice Lakes, HR',
    date: '2026-09-05T07:00:00Z',
    maxCapacity: 100,
    registrationStart: '2026-06-01T00:00:00Z',
    registrationEnd: '2026-08-30T23:59:59Z',
    eligibleVehicleTypes: [4, 5]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    name: 'Quarter Mile Drag Racing',
    competitionType: 'Drag Racing',
    location: 'Zagreb, HR',
    date: '2026-06-28T16:00:00Z',
    maxCapacity: 200,
    registrationStart: '2026-05-01T00:00:00Z',
    registrationEnd: '2026-06-20T23:59:59Z',
    eligibleVehicleTypes: [0, 6]
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    name: 'Street Circuit Grand Prix',
    competitionType: 'Circuit Racing',
    location: 'Varaždin, HR',
    date: '2026-07-19T09:00:00Z',
    maxCapacity: 180,
    registrationStart: '2026-05-15T00:00:00Z',
    registrationEnd: '2026-07-10T23:59:59Z',
    eligibleVehicleTypes: [0, 1]
  }
];

export const mockVehicles = [
  {
    id: '550e8400-e29b-41d4-a716-446655440010',
    make: 'BMW',
    model: 'M3',
    year: 2023,
    engineDisplacement: 3000,
    type: 0
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440011',
    make: 'Yamaha',
    model: 'YZF-R1',
    year: 2022,
    engineDisplacement: 998,
    type: 1
  }
];

export const mockUser = {
  id: '550e8400-e29b-41d4-a716-446655440099',
  firstName: 'Ivan',
  lastName: 'Horvat',
  email: 'ivan.horvat@example.com',
  role: 'PARTICIPANT'
};

export const mockNotifications = [];

export default {
  mockEvents,
  mockVehicles,
  mockUser,
  mockNotifications
};
