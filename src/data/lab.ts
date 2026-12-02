import { experimentSchema, validateUniqueSlugs } from "@/lib/content";
export const experiments = validateUniqueSlugs(
  experimentSchema.array().parse([
    {
      slug: "voidnova-os",
      name: "Voidnova OS",
      description:
        "Shaping a personal Linux workstation and a more intentional engineering environment.",
      tags: ["CachyOS", "KDE Plasma", "Linux"],
    },
    {
      slug: "raspberry-pi",
      name: "Raspberry Pi Experiments",
      description:
        "Exploring self-hosting, Linux services, networking and lightweight infrastructure.",
      tags: ["Self-hosting", "Networking", "Linux"],
    },
    {
      slug: "esp32",
      name: "ESP32 Development",
      description:
        "Working closer to the hardware with embedded systems and interface experiments.",
      tags: ["ESP32-S3", "ESP-IDF", "LVGL"],
    },
    {
      slug: "ai-engineering",
      name: "AI Engineering",
      description:
        "An open notebook for artificial intelligence, developer tooling and hackathon projects.",
      tags: ["AI", "Developer tools", "Exploration"],
    },
  ]),
);
