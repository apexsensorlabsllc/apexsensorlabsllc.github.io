# Battery-Powered Sensor 0x20

**Regular release** · Released 12 December 2026 · Works with Gateway **1.3.8**

---

## What's New

- **Taller doorways:** works with the Gateway's **Mounting** setting, including the **7 ft door**, **8 ft door** and **Auto (overhead)** choices. This needs Gateway [1.3.8](./gateway-1-3-8.md) or newer.

## Fixes

- **Walking through off-centre:** fewer missed counts when someone walks through near the side of the doorway.
- **People walking in quick succession:** catches someone who walks through just after the previous person, or who pauses near the doorway before walking through.
- **Already under the sensor:** counts someone who is already under the sensor when it wakes up.
- **Distance sensor pauses:** fixes the distance sensors occasionally stopping for a moment, which could make the sensor miss people.

---

## Known Issues

- **Stepping in and backing out:** someone who steps under the sensor and then backs out may be counted.
- **People walking very close together:** two people in contact, such as one following right behind the other, may count as one.

---

## How to Install

Update your Gateway to 1.3.8 first. Then connect the sensor to your computer and use the **Battery-Powered** install button on [Sensor Flashing](../crosswalk/sensor-flashing.md). Sensors don't update on their own.

!!! info "Were you on the Battery-Powered beta?"
    Install this version too, even if your sensor already shows 0x20. The beta had extra testing messages turned on, and this version doesn't.
