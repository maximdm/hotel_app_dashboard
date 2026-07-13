import { PrismaClient, Role, RoomType, RoomStatus, BookingStatus, PaymentMethod, TaskStatus, TaskPriority } from "../lib/generated/prisma/client";

const prisma = new PrismaClient();

function getDateStr(daysOffset: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d;
}

async function main() {
  // Clean existing data
  await prisma.housekeepingTask.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.guest.deleteMany();
  await prisma.room.deleteMany();
  await prisma.user.deleteMany();

  // ── Users ──────────────────────────────────────
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Maxim Bartos",
        email: "maxim@hotelstop.com",
        password: "$2b$10$placeholder_hash_admin",
        role: Role.ADMIN,
        avatar: "https://i.pravatar.cc/150?img=12",
        phone: "+1-555-0100",
      },
    }),
    prisma.user.create({
      data: {
        name: "Sarah Chen",
        email: "sarah@hotelstop.com",
        password: "$2b$10$placeholder_hash_manager",
        role: Role.MANAGER,
        avatar: "https://i.pravatar.cc/150?img=4",
        phone: "+1-555-0101",
      },
    }),
    prisma.user.create({
      data: {
        name: "David Kim",
        email: "david@hotelstop.com",
        password: "$2b$10$placeholder_hash_recep",
        role: Role.RECEPTIONIST,
        avatar: "https://i.pravatar.cc/150?img=3",
        phone: "+1-555-0102",
      },
    }),
    prisma.user.create({
      data: {
        name: "Maria Garcia",
        email: "maria@hotelstop.com",
        password: "$2b$10$placeholder_hash_house",
        role: Role.HOUSEKEEPER,
        avatar: "https://i.pravatar.cc/150?img=5",
        phone: "+1-555-0103",
      },
    }),
    prisma.user.create({
      data: {
        name: "James Wilson",
        email: "james@hotelstop.com",
        password: "$2b$10$placeholder_hash_house2",
        role: Role.HOUSEKEEPER,
        avatar: "https://i.pravatar.cc/150?img=8",
        phone: "+1-555-0104",
      },
    }),
  ]);

  const [admin, manager, receptionist, housekeeper1, housekeeper2] = users;

  // ── Rooms ──────────────────────────────────────
  const rooms = await Promise.all([
    prisma.room.create({
      data: {
        number: "101", floor: 1, type: RoomType.STANDARD, status: RoomStatus.AVAILABLE,
        price: 120, capacity: 2, amenities: ["WiFi", "Coffee"], image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "102", floor: 1, type: RoomType.STANDARD, status: RoomStatus.OCCUPIED,
        price: 120, capacity: 2, amenities: ["WiFi", "Coffee"], image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "201", floor: 2, type: RoomType.DELUXE, status: RoomStatus.AVAILABLE,
        price: 250, capacity: 2, amenities: ["WiFi", "Coffee", "Bath"], image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "202", floor: 2, type: RoomType.DELUXE, status: RoomStatus.MAINTENANCE,
        price: 250, capacity: 2, amenities: ["WiFi", "Coffee", "Bath"], image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "301", floor: 3, type: RoomType.SUITE, status: RoomStatus.OCCUPIED,
        price: 450, capacity: 3, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "302", floor: 3, type: RoomType.SUITE, status: RoomStatus.AVAILABLE,
        price: 450, capacity: 3, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "401", floor: 4, type: RoomType.SUITE, status: RoomStatus.RESERVED,
        price: 450, capacity: 3, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "501", floor: 5, type: RoomType.PRESIDENTIAL, status: RoomStatus.AVAILABLE,
        price: 800, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=600&h=400&fit=crop",
      },
    }),
    prisma.room.create({
      data: {
        number: "502", floor: 5, type: RoomType.PRESIDENTIAL, status: RoomStatus.OCCUPIED,
        price: 800, capacity: 4, amenities: ["WiFi", "Coffee", "Bath", "Star"], image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=600&h=400&fit=crop",
      },
    }),
  ]);

  const [room101, room102, room201, room202, room301, room302, room401, room501, room502] = rooms;

  // ── Guests ─────────────────────────────────────
  const guests = await Promise.all([
    prisma.guest.create({
      data: {
        name: "John Doe", email: "john.doe@email.com", phone: "+1-555-1001",
        avatar: "https://i.pravatar.cc/150?img=1", nationality: "American",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Jane Smith", email: "jane.smith@email.com", phone: "+44-555-1002",
        avatar: "https://i.pravatar.cc/150?img=2", nationality: "British",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Mike Johnson", email: "mike.j@email.com", phone: "+1-555-1003",
        avatar: "https://i.pravatar.cc/150?img=3", nationality: "American",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Sarah Wilson", email: "sarah.w@email.com", phone: "+61-555-1004",
        avatar: "https://i.pravatar.cc/150?img=4", nationality: "Australian",
      },
    }),
    prisma.guest.create({
      data: {
        name: "David Brown", email: "david.b@email.com", phone: "+49-555-1005",
        avatar: "https://i.pravatar.cc/150?img=5", nationality: "German",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Emily Davis", email: "emily.d@email.com", phone: "+1-555-1006",
        avatar: "https://i.pravatar.cc/150?img=6", nationality: "American",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Carlos Rivera", email: "carlos.r@email.com", phone: "+34-555-1007",
        avatar: "https://i.pravatar.cc/150?img=7", nationality: "Spanish",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Priya Patel", email: "priya.p@email.com", phone: "+91-555-1008",
        avatar: "https://i.pravatar.cc/150?img=8", nationality: "Indian",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Robert Chen", email: "robert.c@email.com", phone: "+86-555-1009",
        avatar: "https://i.pravatar.cc/150?img=13", nationality: "Chinese",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Lisa Wong", email: "lisa.w@email.com", phone: "+852-555-1010",
        avatar: "https://i.pravatar.cc/150?img=14", nationality: "Hong Kong",
      },
    }),
    prisma.guest.create({
      data: {
        name: "James Miller", email: "james.m@email.com", phone: "+1-555-1011",
        avatar: "https://i.pravatar.cc/150?img=15", nationality: "American",
      },
    }),
    prisma.guest.create({
      data: {
        name: "Omar Hassan", email: "omar.h@email.com", phone: "+971-555-1012",
        avatar: "https://i.pravatar.cc/150?img=12", nationality: "Emirati",
      },
    }),
  ]);

  const [gJohn, gJane, gMike, gSarah, gDavid, gEmily, gCarlos, gPriya, gRobert, gLisa, gJames, gOmar] = guests;

  // ── Bookings ───────────────────────────────────
  await Promise.all([
    prisma.booking.create({
      data: {
        bookingId: "BK-1041", status: BookingStatus.CONFIRMED,
        checkIn: getDateStr(0), checkOut: getDateStr(3), amount: 1250,
        paymentMethod: PaymentMethod.CREDIT_CARD, specialRequests: "Late checkout requested",
        guestId: gJohn.id, roomId: room401.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1042", status: BookingStatus.CHECKED_IN,
        checkIn: getDateStr(-1), checkOut: getDateStr(1), amount: 480,
        paymentMethod: PaymentMethod.PAYPAL,
        guestId: gJane.id, roomId: room102.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1043", status: BookingStatus.PENDING,
        checkIn: getDateStr(1), checkOut: getDateStr(6), amount: 3200,
        paymentMethod: PaymentMethod.BANK_TRANSFER,
        guestId: gMike.id, roomId: room501.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1044", status: BookingStatus.CONFIRMED,
        checkIn: getDateStr(0), checkOut: getDateStr(2), amount: 890,
        paymentMethod: PaymentMethod.CREDIT_CARD, specialRequests: "Extra pillows",
        guestId: gSarah.id, roomId: room201.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1045", status: BookingStatus.CANCELLED,
        checkIn: getDateStr(2), checkOut: getDateStr(6), amount: 1680,
        paymentMethod: PaymentMethod.DEBIT_CARD,
        guestId: gDavid.id, roomId: room302.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1046", status: BookingStatus.CHECKED_IN,
        checkIn: getDateStr(-2), checkOut: getDateStr(0), amount: 720,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        guestId: gEmily.id, roomId: room301.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1047", status: BookingStatus.CONFIRMED,
        checkIn: getDateStr(0), checkOut: getDateStr(3), amount: 1350,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        guestId: gCarlos.id, roomId: room201.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1048", status: BookingStatus.CONFIRMED,
        checkIn: getDateStr(0), checkOut: getDateStr(2), amount: 960,
        paymentMethod: PaymentMethod.PAYPAL, specialRequests: "Airport shuttle needed",
        guestId: gPriya.id, roomId: room302.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1049", status: BookingStatus.PENDING,
        checkIn: getDateStr(4), checkOut: getDateStr(11), amount: 5600,
        paymentMethod: PaymentMethod.BANK_TRANSFER,
        guestId: gRobert.id, roomId: room501.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1050", status: BookingStatus.PENDING,
        checkIn: getDateStr(5), checkOut: getDateStr(7), amount: 480,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        guestId: gLisa.id, roomId: room101.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1051", status: BookingStatus.CONFIRMED,
        checkIn: getDateStr(5), checkOut: getDateStr(10), amount: 2100,
        paymentMethod: PaymentMethod.DEBIT_CARD,
        guestId: gJames.id, roomId: room401.id,
      },
    }),
    prisma.booking.create({
      data: {
        bookingId: "BK-1052", status: BookingStatus.CHECKED_IN,
        checkIn: getDateStr(-3), checkOut: getDateStr(0), amount: 1080,
        paymentMethod: PaymentMethod.CREDIT_CARD,
        guestId: gOmar.id, roomId: room502.id,
      },
    }),
  ]);

  // ── Housekeeping Tasks ─────────────────────────
  await Promise.all([
    prisma.housekeepingTask.create({
      data: {
        task: "Deep Clean", status: TaskStatus.TO_CLEAN, priority: TaskPriority.HIGH,
        notes: "Guest checked out, full deep clean required",
        roomId: room202.id, staffId: housekeeper1.id,
      },
    }),
    prisma.housekeepingTask.create({
      data: {
        task: "Standard Clean", status: TaskStatus.IN_PROGRESS, priority: TaskPriority.MEDIUM,
        roomId: room101.id, staffId: housekeeper1.id,
      },
    }),
    prisma.housekeepingTask.create({
      data: {
        task: "Towel Replacement", status: TaskStatus.TO_CLEAN, priority: TaskPriority.LOW,
        roomId: room301.id, staffId: housekeeper2.id,
      },
    }),
    prisma.housekeepingTask.create({
      data: {
        task: "Turnover Clean", status: TaskStatus.CLEAN, priority: TaskPriority.MEDIUM,
        completed: new Date(), roomId: room102.id, staffId: housekeeper2.id,
      },
    }),
    prisma.housekeepingTask.create({
      data: {
        task: "Inspection", status: TaskStatus.INSPECTION, priority: TaskPriority.HIGH,
        notes: "Post-renovation inspection for room 202",
        roomId: room202.id, staffId: housekeeper1.id,
      },
    }),
    prisma.housekeepingTask.create({
      data: {
        task: "Mini-bar Restock", status: TaskStatus.TO_CLEAN, priority: TaskPriority.LOW,
        roomId: room502.id, staffId: housekeeper2.id,
      },
    }),
  ]);

  console.log("Database seeded successfully!");
  console.log(`  Users: ${users.length}`);
  console.log(`  Rooms: ${rooms.length}`);
  console.log(`  Guests: ${guests.length}`);
  console.log(`  Bookings: 12`);
  console.log(`  Tasks: 6`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
