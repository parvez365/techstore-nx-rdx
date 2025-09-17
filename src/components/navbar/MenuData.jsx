export default [
  {
    id: 1,
    name: "Laptops",
    path: "/laptops",
    hoverMenuList: [
      {
        id: 101, 
        name: "Everyday Use Notebooks", 
        path: "/notebooks",
        innerHoverMenuList_01: [
          {
            id: 201, 
            name: "MSI Workstation Series", 
            path: "/msi-workstation-series",
            innerHoverMenuList_02: [
              {id: 301, name: "MSI WS Series (12)", path: "/msi-ws-series"},
              {id: 302, name: "MSI WT Series (31)", path: "/msi-wt-series"},
              {id: 303, name: "MSI WE Series (12)", path: "/msi-we-series"},
            ]
          },
          {id: 202, name: "MSI Prestige Series", path: "/msi-prestige-series"},
        ]
      },
      {id: 102, name: "MSI Workstation Series", path: "/msi-workstation"},
      {id: 103, name: "MSI Prestige Series", path: "/msi-prestige"},
      {id: 104, name: "Gaming Notebooks", path: "/gaming-notebooks"},
      {id: 105, name: "Tablets And Pads", path: "/tablets-pads"},
      {id: 106, name: "Netbooks", path: "/netbooks"},
      {id: 107, name: "Infinity Gaming Notebooks", path: "/infinity-notebooks"}
    ],
  },
  { id: 2, name: "Desktop PCs", path: "/desktops" },
  { id: 3, name: "Networking Devices", path: "/networking" },
  { id: 4, name: "Printers & Scanners", path: "/printer-scanner" },
  { id: 5, name: "PC Parts", path: "/pc-parts" },
  { id: 6, name: "All Other Products", path: "/all-product" },
  { id: 7, name: "Repairs", path: "/repair" },
];
