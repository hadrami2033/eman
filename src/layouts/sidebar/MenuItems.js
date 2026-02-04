const Menuitems = [
  {
    title: "Caisse الصندوق",
    icon: "",
    href: "/",
  },
  {
    title: "Produits المنتجات",
    icon: "file-text",
    href: "/products",
  },
  {
    title: "Les ventes المبيعات",
    icon: "clock",
    href: "/by_interval",
  },
  {
    title: "Clients الزبناء",
    icon: "users",
    href: "/clients",
  },
  {
    title: "Les dettes الديون",
    icon: "",
    href: "/debts",
  },
  {
    title: "Gestion magasins المخازن",
    icon: "database",
    items: [
      {
        title: "Mouvement حركة المخازن",
        href: "/stockmouvments",
      },
      {
        title: "Les magasins المخازن",
        href: "/magasins",
      }
    ]
  },
  {
    title: "Gestion employés العمال",
    icon: "users",
    items: [
      {
        title: "Les employés العمال",
        href: "/employes",
      },
      {
        title: "Prets employés ديون العمال",
        href: "/prets",
      }
    ]
  }
  
];

export default Menuitems;
