// Vehicle Types enum - mapira Swagger VehicleType (0-7)
export const VEHICLE_TYPES = {
  AUTO: 0,
  MOTORCYCLE: 1,
  TRUCK: 2,
  QUAD: 3,
  ATV: 4,
  SCOOTER: 5,
  BUS: 6,
  VAN: 7
}

export const VEHICLE_TYPE_LABELS = {
  0: 'Auto',
  1: 'Motorcikl',
  2: 'Kamion',
  3: 'Quad',
  4: 'ATV',
  5: 'Skuter',
  6: 'Autobus',
  7: 'Kombi'
}

export const COMPETITION_TYPES = [
  'Drifting',
  'Hillclimb',
  'Road Racing',
  'Rally',
  'Drag Racing',
  'Circuit Racing',
  'Ice Racing',
  'Off-Road'
]

export const REGISTRATION_STATUSES = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  WITHDRAWN: 'WITHDRAWN'
}

export const REGISTRATION_STATUS_LABELS = {
  PENDING: 'Na čekanju',
  APPROVED: 'Odobreno',
  REJECTED: 'Odbijeno',
  WITHDRAWN: 'Povučeno'
}

export const REGISTRATION_STATUS_COLORS = {
  PENDING: '#FFC107',
  APPROVED: '#4CAF50',
  REJECTED: '#F44336',
  WITHDRAWN: '#9E9E9E'
}

export const USER_ROLES = {
  GUEST: 'GUEST',
  PARTICIPANT: 'PARTICIPANT',
  ORGANIZER: 'ORGANIZER',
  ADMIN: 'ADMIN'
}

export const USER_ROLE_LABELS = {
  GUEST: 'Gost',
  PARTICIPANT: 'Sudionik',
  ORGANIZER: 'Organizator',
  ADMIN: 'Administrator'
}
