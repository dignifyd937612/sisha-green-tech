const chargerPlatformData = {
  badgeText: "Light-EV charger platforms",

  headingText: "Three power options. Application-led selection.",

  descriptionText:
    "These platforms are described in SGT’s September 2026 charger article. Confirm final model specifications and compatibility with the team.",

  cards: [
    {
      id: "1-5-kw",

      title: "1.5 kW EV Charger",

      description:
        "Compact platform with up to 30A output, single-port charging, CAN 2.0B, configurable cables and connectors, and IP67 / IK08 protection.",

      specificationRows: [
        [
          {
            label: "Up to 30A output",
            desktopWidth: "43%",
            tabletWidth: "24%",
          },
          {
            label: "Single-port",
            desktopWidth: "56.998%",
            tabletWidth: "18%",
          },
        ],
        [
          {
            label: "CAN 2.0B",
            desktopWidth: "31%",
            tabletWidth: "17%",
          },
          {
            label: "IP67 / IK08",
            desktopWidth: "68.998%",
            tabletWidth: "18%",
          },
        ],
      ],
    },

    {
      id: "2-2-kw",

      title: "2.2 kW EV Charger",

      description:
        "A higher-capacity option for selected two-wheeler and three-wheeler applications, configured around the battery and charging needs.",

      specificationRows: [
        [
          {
            label: "2W & 3W applications",
            desktopWidth: "100%",
            tabletWidth: "50%",
          },
        ],
        [
          {
            label: "Battery-led configuration",
            desktopWidth: "100%",
            tabletWidth: "41%",
          },
        ],
      ],
    },

    {
      id: "3-3-kw",

      title: "3.3 kW EV Charger",

      description:
        "A platform for selected e-rickshaws, cargo three-wheelers and light commercial EV applications needing greater charging capacity.",

      specificationRows: [
        [
          {
            label: "E-rickshaws",
            desktopWidth: "35%",
            tabletWidth: "20%",
          },
          {
            label: "Cargo 3W",
            desktopWidth: "64.998%",
            tabletWidth: "18%",
          },
        ],
        [
          {
            label: "Light commercial",
            desktopWidth: "100%",
            tabletWidth: "23%",
          },
        ],
      ],
    },
  ],
};

export default chargerPlatformData;
