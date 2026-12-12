# Crosswalk Gateway 1.3.8

**Regular release** · Released 12 December 2026 · Works with all current Battery-Powered and Hardwired sensors, regular and beta

---

## What's New

- **Mounting setting:** each sensor gets a **Mounting** setting, for doorways taller than a standard door: **Standard (6'8" door)**, **7 ft door**, **8 ft door**, **Auto (overhead)**, and **Custom (advanced)**. It needs Battery-Powered sensor **0x1B** or newer, or Hardwired sensor **0x8B** or newer.
- **Auto (overhead):** the Gateway measures the distance from the sensor to the floor and sets it up for you. While it's measuring, walk through the doorway a few times (a Hardwired sensor finishes on its own within a few minutes). If you move the sensor, click **Recalibrate**.
- **Home Assistant:** the room count buttons are now named **Adjust Up** and **Adjust Down**. Buttons that are already set up keep their old names.

## Fixes

- **Router channel changes:** sensors keep working when your router changes its Wi-Fi channel. Before, they stopped reporting until the Gateway was restarted.
- **Adding back a removed sensor:** after you remove a sensor, click **Enable Pairing** and walk under it about 5 times. It rejoins as a new sensor.
- **New sensor banners:** the "new sensor" banner on the dashboard now goes away once the sensor is set up or removed, and has an **x** to close it.

---

## How to Install

Your Gateway installs regular versions over your home network. See [Updating Firmware](../crosswalk/gateway-updates.md).

!!! info "Were you on the Gateway beta?"
    If your Gateway already shows 1.3.8, it won't offer this update, because the version number is the same. To move to the regular release, install it over USB from [Gateway Flashing](../crosswalk/gateway-flashing.md).
