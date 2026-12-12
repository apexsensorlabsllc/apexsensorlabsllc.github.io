# Step 1: Flashing Your Sensor

The Crosswalk Sensor is the part that goes on your door. You need to flash it before you mount it.

!!! tip "Why we Flash First"
    To ensure you have the absolute latest features and the most secure, privacy-focused version of our local software, we start every setup by quickly updating the device's firmware. This ensures your sensor is running the most battery-efficient version of our code.

!!! info "Browser Requirement"
    You **must** use **Google Chrome** or **Microsoft Edge** on a **Windows PC or Mac** to flash your device. We do not support other browsers for flashing.

    **Reading this on your phone?** Open **docs.apexsensorlabs.com** on your computer and go to **Crosswalk Sensor → Step 1: Flashing**.

---

## Preparation
- **Crosswalk Sensor**
- **USB-C Cable**
- **Computer** with Chrome or Edge installed.
- **Paperclip** (a standard one works)

## Finding the BOOT Button

You don't need to open the case to flash the sensor. The BOOT button sits under a small slot on the top of the case, circled below. You'll press it with the end of a paperclip. This is the same on both the Battery-Powered and Hardwired versions.

![Assembled Crosswalk Sensor with the BOOT slot on top of the case circled in red](./pictures/CW_Boot.jpeg)

## Flashing Procedure

1.  **Connect:** Push a paperclip into the BOOT slot and hold the button down. With the button held down, plug the USB-C cable into the sensor and your computer. Let go of the button once it's plugged in.

2.  **Flash:** Choose the tab that matches your sensor, then click its **Install** button.

    <script type="module" src="https://unpkg.com/esp-web-tools@10.5.2/dist/web/install-button.js?module"></script>

    === "Battery-Powered"

        <div align="center">
            <esp-web-install-button manifest="../sensor-manifest.json">
                <button slot="activate" class="md-button md-button--primary">Install Crosswalk Sensor</button>
            </esp-web-install-button>
        </div>

    === "Hardwired"

        <div align="center">
            <esp-web-install-button manifest="../cw-hw-manifest.json">
                <button slot="activate" class="md-button md-button--primary">Install Crosswalk Sensor (Hardwired)</button>
            </esp-web-install-button>
        </div>

    !!! warning "Pick the Right Version"
        Both versions use the same chip, so the installer can't tell them apart. Installing the wrong one won't damage anything, but your sensor won't work correctly until you install the version that matches your hardware.

3.  **Wait:** Do not unplug the sensor until the screen says "Installation Complete". 

4.  **Ready:** Your sensor is now ready to be paired with your Gateway.

---

??? warning "Beta firmware (for testers)"
    Beta firmware lets you try new features before they're released. It's still being tested, so it may have bugs. **If you're setting up your sensor for the first time, use the regular install button above.**

    **Current beta:** Hardwired **0x8E**. See [what's in the Hardwired beta](../updates/hardwired-beta.md). There's no Battery-Powered beta at the moment.

    !!! info "Update your Gateway first"
        The beta's **Mounting** settings need Gateway **1.3.8** or newer. See [Updating Firmware](./gateway-updates.md).

    To install it on a **Hardwired** sensor, follow the same steps above, but click this button in step 2 instead:

    <div align="center">
        <esp-web-install-button manifest="../cw-hw-beta-manifest.json">
            <button slot="activate" class="md-button">Install Crosswalk Sensor (Hardwired, Beta)</button>
        </esp-web-install-button>
    </div>

    **Going back to the regular firmware:** Connect each sensor to your computer again and use the regular install button above. Sensors don't update on their own, so they stay on the beta until you do.

---

<div class="grid cards" markdown>

-   [:octicons-arrow-right-24: **Next Step: Pairing & Configuration (Step 2)**](./sensor-config.md)

</div>

