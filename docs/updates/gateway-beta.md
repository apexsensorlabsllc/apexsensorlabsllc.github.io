# Crosswalk Gateway Beta

**Current beta: 1.3.8** · Works with Battery-Powered sensor beta **0x20** and Hardwired sensor beta **0x8D**

Beta firmware lets you try new features before they're released. It's still being tested, so it may have bugs. Install it from the **Beta firmware** section of [Gateway Flashing](../crosswalk/gateway-flashing.md), and put **all** your sensors on the beta too.

---

## 1.3.8 · 28 November 2026

- **Auto (overhead) mounting:** a new **Mounting** choice. The Gateway measures the distance from the sensor to the floor and sets it up for you. While it's measuring, walk through the doorway a few times (a Hardwired sensor finishes on its own within a few minutes). If you move the sensor, click **Recalibrate**.
- **Adding back a removed sensor:** after you remove a sensor, click **Enable Pairing** and walk under it about 5 times. It rejoins as a new sensor.
- **Home Assistant:** the room count buttons are now named **Adjust Up** and **Adjust Down**. Buttons that are already set up keep their old names.
- **New sensor banners:** the "new sensor" banner on the dashboard now goes away once the sensor is set up or removed, and has an **x** to close it.

## 1.3.3 · 27 November 2026

- **Router channel fix:** sensors keep working when your router changes its Wi-Fi channel. Before, they stopped reporting until the Gateway was restarted.
- **7 ft door:** the **7 ft door** Mounting preset has been adjusted.

## 1.3.1 · 22 November 2026

- **Taller doorways:** the **7 ft door** and **8 ft door** Mounting presets have been adjusted to work with the new sensor beta.

## 1.3.0 · 20 November 2026

- **Mounting setting:** each sensor gets a **Mounting** setting, for doorways taller than a standard door: **Standard (6'8" door)**, **7 ft door**, **8 ft door**, and **Custom (advanced)**.

---

## Known Issues

- **7 ft door preset:** this preset hasn't been tested on a real 7 ft doorway yet. If counts are off, try **Auto (overhead)** instead.
- **"Update available: 1.2.13":** a beta Gateway offers the regular release as an update. Clicking **Install Update** takes it off the beta. See [Updating Firmware](../crosswalk/gateway-updates.md#beta-firmware).
