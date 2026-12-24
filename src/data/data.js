const rows = [
  ["Anna M. Hines", "Burr Ridge/Illinois", "(+1)-555-1564-261"],
  ["Candice F. Gilmore", "Roselle/Illinois", "(+257)-755-5532-588"],
  ["Vanessa R. Davis", "Wann/Oklahoma", "(+1)-441-5558-183"],
  ["Judith H. Fritsche", "SULLIVAN/Kentucky", "(+57)-305-5579-759"],
  ["Peter T. Smith", "Yreka/California", "(+33)-655-5187-93"],
  ["Emmanuel J. Delcid", "Atlanta/Georgia", "(+30)-693-5553-637"],
  ["William J. Cook", "Rosenberg/Texas", "(+91)-855-5446-150"],
  ["Martin R. Peters", "Youngstown/Ohio", "(+61)-455-5943-13"],
];

export default rows.map(([name, city, phone], i) => ({
  id: i + 1, name, city, phone, photo: `/avatars/${i + 1}.png`,
}));
