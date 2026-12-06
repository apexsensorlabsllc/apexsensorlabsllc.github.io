# Crosswalk Gateway 1.2.13

**Regular release** · Released 17 November 2026 · Works with Battery-Powered sensor **0x1A** and Hardwired sensor **0x8A**

---

## What's New

- **Easier pairing:** **Enable Pairing** replaces the 60-second pairing window. Pairing stays on while you add as many sensors as you like, until you turn it off (or 30 minutes pass).
- **Real times:** "Last Seen" and "Last Changed" now show the correct date and time in Home Assistant, instead of January 1970. There's nothing to set up.
- **Smoother Wi-Fi setup:** the setup page no longer shows "Load failed" after you connect, and it shows the Gateway's number address as well as `apex.local`.
- **Home Assistant restarts:** the Gateway sends all its data again whenever Home Assistant restarts.
- **For MQTT users:** timestamp topics have a new format, and pairing can be turned on or off over MQTT. See the [MQTT Reference](../crosswalk/gateway-mqtt.md).

---

## Known Issues

- **Sensors can stop reporting after your router changes Wi-Fi channel.** Restart the Gateway to fix it. See [Sensors Stopped Reporting](../crosswalk/gateway-troubleshooting.md#sensors-stopped-reporting). Fixed in the [beta](./gateway-beta.md).
- **A sensor you remove from the dashboard can't be added back.** If you need to add one back, contact [support](../support.md). Fixed in the [beta](./gateway-beta.md).

---

## How to Install

Your Gateway installs regular versions over your home network. See [Updating Firmware](../crosswalk/gateway-updates.md).
