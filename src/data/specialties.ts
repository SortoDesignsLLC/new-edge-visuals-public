export type SpecialtyStatus = 'confirmed' | 'preparing';

// Confirm availability with the studio before enabling quotes.
export const specialtyServices: { id: string; title: string; benefit: string; status: SpecialtyStatus }[] = [
  { id: 'twilight-photography', title: 'Twilight Photography', benefit: 'Exterior photos at dusk.', status: 'preparing' },
  { id: 'virtual-tours', title: '3D Virtual Tours', benefit: 'Self-guided room tours.', status: 'preparing' },
  { id: 'floor-plans', title: '2D Floor Plans', benefit: 'Room layouts at a glance.', status: 'preparing' },
  { id: 'drone-media', title: 'Drone Photography & Video', benefit: 'The lot and neighborhood from above.', status: 'preparing' },
  { id: 'virtual-staging', title: 'Virtual Staging', benefit: 'Digital furniture for empty rooms.', status: 'preparing' },
];
