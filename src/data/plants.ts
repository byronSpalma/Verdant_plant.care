// Tillfällig mockdata. Byts mot data från backend senare.
export const photos = {
  hero: [
    "https://images.unsplash.com/photo-1637311252429-634d760e08b2?auto=format&fit=crop&w=1400&q=88",
    "https://images.unsplash.com/photo-1609762751666-4ba213fb0b5f?auto=format&fit=crop&w=1400&q=88",
    "https://images.unsplash.com/photo-1583753075968-1236ccb83c66?auto=format&fit=crop&w=1400&q=88",
  ],
  monstera:
    "https://images.unsplash.com/photo-1583753075968-1236ccb83c66?auto=format&fit=crop&w=700&q=86",
  fig: "https://images.unsplash.com/photo-1545165375-1b744b9ed444?auto=format&fit=crop&w=700&q=86",
  calathea:
    "https://images.unsplash.com/photo-1604866830513-d54766457f45?auto=format&fit=crop&w=700&q=86",
  pothos:
    "https://images.unsplash.com/photo-1610491064924-bd5fa1c96640?auto=format&fit=crop&w=700&q=86",
};

export type Plant = {
  name: string;
  species: string;
  photo: string;
  room: string;
  status: string;
  due: boolean;
};

export const plants: Plant[] = [
  { name: "Monstera", species: "Monstera deliciosa", photo: photos.monstera, room: "Living room", status: "Water today", due: true },
  { name: "Fiddle Leaf Fig", species: "Ficus lyrata", photo: photos.fig, room: "Bedroom", status: "In 2 days", due: false },
  { name: "Calathea", species: "Calathea orbifolia", photo: photos.calathea, room: "Home office", status: "In 4 days", due: false },
  { name: "Golden Pothos", species: "Epipremnum aureum", photo: photos.pothos, room: "Kitchen", status: "In 6 days", due: false },
];
