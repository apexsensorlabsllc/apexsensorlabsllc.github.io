# Hardwired Sensor Beta

**Current beta: 0x8E** · Works with Gateway [1.3.8](./gateway-1-3-8.md)

Beta firmware lets you try new features before they're released. It's still being tested, so it may have bugs. Install it from the **Beta firmware** section of [Sensor Flashing](../crosswalk/sensor-flashing.md). The **Mounting** settings need Gateway 1.3.8 or newer.

---

## 0x8E · 12 December 2026

- **Fewer missed counts:** fixes the distance sensors occasionally stopping for a moment, which could make the sensor miss people.
- **Both sides at once:** counts someone even when both halves of the sensor see them at the same moment.

## 0x8D · 22 November 2026

- **Walking through off-centre:** fewer missed counts when someone walks through near the side of the doorway.
- **Taller doorways:** works with the Gateway's **7 ft door** and **8 ft door** Mounting presets. A new setting takes effect within about a minute.

## 0x8B · 20 November 2026

- **Detection distance:** the Gateway can set how far the sensor looks, for doorways taller than a standard door.

---

## Known Issues

- **Stepping in and backing out:** someone who steps under the sensor and then backs out may be counted.
- **People walking very close together:** two people in contact may count as one.
