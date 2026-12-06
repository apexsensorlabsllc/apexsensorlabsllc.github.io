# Battery-Powered Sensor Beta

**Current beta: 0x20** · Works with Gateway beta **1.3.8**

Beta firmware lets you try new features before they're released. It's still being tested, so it may have bugs. Install it from the **Beta firmware** section of [Sensor Flashing](../crosswalk/sensor-flashing.md), and put your Gateway on the beta too.

---

## 0x20 · 6 December 2026

- **Fewer missed counts:** fixes the distance sensors occasionally stopping for a moment, which could make the sensor miss people.

## 0x1F · 28 November 2026

- **People walking in quick succession:** catches someone who walks through just after the previous person, or who pauses near the doorway before walking through.
- **Already under the sensor:** counts someone who is already under the sensor when it wakes up.

## 0x1D · 22 November 2026

- **Walking through off-centre:** fewer missed counts when someone walks through near the side of the doorway.
- **Taller doorways:** works with the Gateway's **7 ft door** and **8 ft door** Mounting presets.

## 0x1B · 20 November 2026

- **Detection distance:** the Gateway can set how far the sensor looks, for doorways taller than a standard door.

---

## Known Issues

- **Stepping in and backing out:** someone who steps under the sensor and then backs out may be counted.
- **People walking very close together:** two people in contact may count as one.
