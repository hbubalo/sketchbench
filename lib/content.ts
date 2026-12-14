import { asset } from "./base";

// Every fact on the page lives here once (taste-skill copy.md: one fact, one wording).
// Board specs are the makers' published figures for each board.

export const SITE = {
  name: "Sketchbench",
  title: "Sketchbench: an Arduino board guide for beginners",
  description:
    "Compare six Arduino boards, wire four first projects and learn how a sketch reaches the board, written for people who have never held one.",
  mainAction: "Find your board",
  mainHref: "#boards",
};

export type Photo = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
};

const img = (id: string, w: number, h: number, alt: string, max = 1280): Photo => ({
  src: asset(`/assets/img/photo-${id}.webp`),
  srcSet: [`-500.webp 500w`, `-960.webp 960w`, `.webp ${max}w`].map((v) => asset(`/assets/img/photo-${id}${v}`)).join(", "),
  width: w,
  height: h,
  alt,
});

export const PHOTOS = {
  uno: img("f160257958", 1280, 1219, "An Uno board wired to a blue temperature and humidity sensor"),
  nano: img("f103442226", 1280, 1455, "A Nano board with its USB socket at the top, on a white table"),
  mega: img("f35850081", 1024, 770, "The long Mega 2560 board with its double row of pins along one edge", 1024),
  blink: img("f160723613", 1280, 1707, "A red LED lit on a small breadboard mounted on top of an Uno"),
  matrix: img("f68669491", 1280, 848, "Yellow letters scrolling across an LED matrix wired to a board"),
  robot: img("f128680526", 1280, 1707, "A hand holding a two-wheel robot car with a board and battery on its deck"),
  fan: img("f113364742", 1280, 1707, "A student project with a fan, three LEDs and a small text display"),
  bench: img("f32628639", 1280, 853, "A home electronics bench with a breadboard, an oscilloscope and drawers of parts"),
};

export type Board = {
  id: string;
  name: string;
  chip: string;
  clock: string;
  flash: string;
  ram: string;
  pins: string;
  logic: string;
  wireless: string;
  /** the maker's datasheet (PDF), opened from the board's row in the compare table */
  datasheet: string;
};

const DS = (sku: string) => `https://docs.arduino.cc/resources/datasheets/${sku}-datasheet.pdf`;

export const BOARDS: Board[] = [
  { id: "uno-r3", name: "Uno R3", chip: "ATmega328P", clock: "16 MHz", flash: "32 KB", ram: "2 KB", pins: "14 digital, 6 analog", logic: "5 V", wireless: "None", datasheet: DS("A000066") },
  { id: "uno-r4-minima", name: "Uno R4 Minima", chip: "Renesas RA4M1", clock: "48 MHz", flash: "256 KB", ram: "32 KB", pins: "14 digital, 6 analog", logic: "5 V", wireless: "None", datasheet: DS("ABX00080") },
  { id: "uno-r4-wifi", name: "Uno R4 WiFi", chip: "RA4M1 + ESP32-S3", clock: "48 MHz", flash: "256 KB", ram: "32 KB", pins: "14 digital, 6 analog", logic: "5 V", wireless: "Wi-Fi, Bluetooth LE", datasheet: DS("ABX00087") },
  { id: "nano-every", name: "Nano Every", chip: "ATmega4809", clock: "20 MHz", flash: "48 KB", ram: "6 KB", pins: "14 digital, 8 analog", logic: "5 V", wireless: "None", datasheet: DS("ABX00028") },
  { id: "nano-esp32", name: "Nano ESP32", chip: "ESP32-S3", clock: "240 MHz", flash: "16 MB", ram: "512 KB", pins: "14 digital, 8 analog", logic: "3.3 V", wireless: "Wi-Fi, Bluetooth LE", datasheet: DS("ABX00083") },
  { id: "mega-2560", name: "Mega 2560", chip: "ATmega2560", clock: "16 MHz", flash: "256 KB", ram: "8 KB", pins: "54 digital, 16 analog", logic: "5 V", wireless: "None", datasheet: DS("A000067") },
];

export const SPEC_COLUMNS: { key: keyof Board; label: string }[] = [
  { key: "chip", label: "Chip" },
  { key: "clock", label: "Clock" },
  { key: "flash", label: "Flash" },
  { key: "ram", label: "RAM" },
  { key: "pins", label: "Pins" },
  { key: "logic", label: "Logic" },
  { key: "wireless", label: "Wireless" },
];

export const LINEUP = [
  {
    name: "Uno",
    facts: "ATmega328P · 14 digital pins · 5 V",
    line: "The board most tutorials are written for. It plugs into USB and takes add-on shields on top.",
    photo: PHOTOS.uno,
  },
  {
    name: "Nano",
    facts: "45 × 18 mm · fits a breadboard",
    line: "The Uno’s pins on a board small enough to sit in a breadboard or inside a case.",
    photo: PHOTOS.nano,
  },
  {
    name: "Mega 2560",
    facts: "54 digital pins · 256 KB flash",
    line: "For builds with many inputs and outputs: LED walls, 3D printers, robots with six motors.",
    photo: PHOTOS.mega,
  },
];

export const PROJECTS = [
  { title: "Blink an LED on pin 13", parts: "Uno, LED, 220 Ω resistor", photo: PHOTOS.blink },
  { title: "Scroll text on an LED matrix", parts: "Uno, LED matrix panel, 5 V supply", photo: PHOTOS.matrix },
  { title: "Switch a fan by temperature", parts: "Uno, DHT11 sensor, fan, transistor", photo: PHOTOS.fan },
  { title: "Drive a two-wheel robot car", parts: "Uno, L298N driver, two DC motors", photo: PHOTOS.robot },
];

export const FAQ = [
  {
    q: "Do I need to solder?",
    a: "Not for a first board. The Uno takes jumper wires straight into its headers, and a breadboard holds the rest. Buy Nano boards with the headers already fitted.",
  },
  {
    q: "Are clone boards fine to learn on?",
    a: "Yes. Uno and Nano clones run the same sketches. Many use a CH340 USB chip, which needs a driver on some older computers.",
  },
  {
    q: "What is the difference between 3.3 V and 5 V?",
    a: "The pins’ working voltage. The Uno and Mega use 5 V; the Nano ESP32 uses 3.3 V, and 5 V on its pins can damage it.",
  },
  {
    q: "Which software do I need?",
    a: "The Arduino IDE 2, free for Windows, macOS and Linux. It writes, checks and uploads sketches over USB.",
  },
  {
    q: "How do I power a finished project?",
    a: "From a USB power bank, or from 7 to 12 V on the Uno’s barrel jack. Motors need their own supply.",
  },
];
