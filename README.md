# STP Rent a Car · Fleet and trip planning

Visitors can browse the [fleet](src/components/Fleet.tsx), explore [destinations](src/components/Destinations.tsx), and choose a vehicle, city, service, and travel dates in the [booking form](src/components/Booking.tsx).

[App.tsx](src/App.tsx) keeps the selection in shared React state so a vehicle picked from the fleet carries over to the form. [Trip data](src/data.ts) contains the catalog and date helpers.

## Local preview

Run these commands in the repository root, then open the local URL printed by the development server.

```sh
npm ci
npm run dev
```
