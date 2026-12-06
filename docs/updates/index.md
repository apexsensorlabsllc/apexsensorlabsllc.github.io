# Latest Versions

What's new in each version of the Crosswalk Gateway and Crosswalk Sensor firmware. Pick a version on the left to see what changed.

| Product | Regular | Beta |
| :--- | :--- | :--- |
| **Crosswalk Gateway** | [1.2.13](./gateway-1-2-13.md) | [1.3.8](./gateway-beta.md) |
| **Battery-Powered Sensor** | [0x1A](./battery-0x1a.md) | [0x20](./battery-beta.md) |
| **Hardwired Sensor** | [0x8A](./hardwired-0x8a.md) | [0x8D](./hardwired-beta.md) |

!!! warning "Regular and beta don't mix"
    The Gateway and all your sensors must be on the **regular** firmware, or **all** on the **beta**. A beta Gateway doesn't work with regular sensors, and a regular Gateway doesn't work with beta sensors.

---

## Finding Your Version

- **Gateway:** open `http://apex.local`, go to **Settings**, and look in the **Firmware** section.
- **Sensors:** open the **Sensors** tab on the same dashboard. Each sensor's card shows its version next to **Firmware**, for example **0x1A**.

---

## How to Update

- **Gateway:** regular versions install over your home network. See [Updating Firmware](../crosswalk/gateway-updates.md). Betas are installed over USB from [Gateway Flashing](../crosswalk/gateway-flashing.md).
- **Sensors:** connect the sensor to your computer and use the install button on [Sensor Flashing](../crosswalk/sensor-flashing.md). Sensors don't update on their own.
