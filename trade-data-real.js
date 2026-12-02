// Real Trade Data from CEPII Gravity V202211 (2020)
// Source: http://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=8
// 198 countries, 5444 bilateral trade flows
// Total trade volume: $16528.5B
// Third-party dataset: redistribution terms and required citation are unverified.
// See README.md for source attribution, licensing limits, and mapped coverage.

const COUNTRIES = [
  {
    "id": "ABW",
    "name": "Aruba",
    "gdp": 2496.648045,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "ARE",
    "name": "UAE",
    "gdp": 358868.765175,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "ARG",
    "name": "Argentina",
    "gdp": 389591.03552100004,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "ARM",
    "name": "Armenia",
    "gdp": 12641.209802,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "AUT",
    "name": "Austria",
    "gdp": 433258.467677,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BEL",
    "name": "Belgium",
    "gdp": 521676.942135,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BRA",
    "name": "Brazil",
    "gdp": 1448565.93674,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "BRB",
    "name": "Barbados",
    "gdp": 4689.534962000001,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "BRN",
    "name": "Brunei",
    "gdp": 12005.82577,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "CAN",
    "name": "Canada",
    "gdp": 1645423.407568,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "CHE",
    "name": "Switzerland",
    "gdp": 752248.04573,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "CHN",
    "name": "China",
    "gdp": 14687673.892882,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "COL",
    "name": "Colombia",
    "gdp": 270299.982887,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "CRI",
    "name": "Costa Rica",
    "gdp": 62158.002233,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "CUW",
    "name": "CUW",
    "gdp": 2496.174736,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CYP",
    "name": "Cyprus",
    "gdp": 24692.095945,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "CZE",
    "name": "Czech Republic",
    "gdp": 245339.322067,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "DEU",
    "name": "Germany",
    "gdp": 3846413.9286539997,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "DNK",
    "name": "Denmark",
    "gdp": 356084.867686,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "DOM",
    "name": "Dominican Republic",
    "gdp": 78844.70232899999,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "ESP",
    "name": "Spain",
    "gdp": 1281484.640044,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "EST",
    "name": "Estonia",
    "gdp": 30650.285472,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "FIN",
    "name": "Finland",
    "gdp": 271836.962949,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "FRA",
    "name": "France",
    "gdp": 2630317.731455,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "GBR",
    "name": "United Kingdom",
    "gdp": 2756900.214107,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "GRC",
    "name": "Greece",
    "gdp": 188835.201626,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "GRD",
    "name": "GRD",
    "gdp": 1043.4111110000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GTM",
    "name": "Guatemala",
    "gdp": 77604.63262100001,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "GUY",
    "name": "GUY",
    "gdp": 5471.256595,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "HKG",
    "name": "HKG",
    "gdp": 344881.40050499997,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "HUN",
    "name": "Hungary",
    "gdp": 156743.134666,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "IDN",
    "name": "Indonesia",
    "gdp": 1058688.935455,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "IND",
    "name": "India",
    "gdp": 2667687.951797,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "IRL",
    "name": "Ireland",
    "gdp": 425888.950992,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "ITA",
    "name": "Italy",
    "gdp": 1892574.0642219998,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "JAM",
    "name": "Jamaica",
    "gdp": 13812.425037,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "JOR",
    "name": "Jordan",
    "gdp": 43697.659296,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "KOR",
    "name": "South Korea",
    "gdp": 1637895.802793,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "KWT",
    "name": "Kuwait",
    "gdp": 105960.22568799999,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "LBN",
    "name": "Lebanon",
    "gdp": 25948.915861,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "LUX",
    "name": "Luxembourg",
    "gdp": 73353.132794,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "MEX",
    "name": "Mexico",
    "gdp": 1087117.783073,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "MLT",
    "name": "Malta",
    "gdp": 14917.038504,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "MOZ",
    "name": "Mozambique",
    "gdp": 14028.811072,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "MYS",
    "name": "Malaysia",
    "gdp": 337006.02379,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "NLD",
    "name": "Netherlands",
    "gdp": 913865.39579,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "NOR",
    "name": "Norway",
    "gdp": 362198.318435,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "NZL",
    "name": "New Zealand",
    "gdp": 211734.532308,
    "region": "oceania",
    "color": "#8b5cf6"
  },
  {
    "id": "PAK",
    "name": "Pakistan",
    "gdp": 300306.331698,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "POL",
    "name": "Poland",
    "gdp": 596624.35572,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "PRT",
    "name": "Portugal",
    "gdp": 228539.245045,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "PSE",
    "name": "PSE",
    "gdp": 15531.7,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "SAU",
    "name": "Saudi Arabia",
    "gdp": 703367.8412230001,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "SGP",
    "name": "Singapore",
    "gdp": 345295.933899,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "SLV",
    "name": "El Salvador",
    "gdp": 24638.72,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "SVK",
    "name": "Slovakia",
    "gdp": 105172.564492,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "SVN",
    "name": "Slovenia",
    "gdp": 53589.609581,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "SWE",
    "name": "Sweden",
    "gdp": 541487.1514750001,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "SYC",
    "name": "Seychelles",
    "gdp": 1200.634489,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "THA",
    "name": "Thailand",
    "gdp": 499681.75703100004,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "USA",
    "name": "United States",
    "gdp": 20893743.833,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "ZAF",
    "name": "South Africa",
    "gdp": 335442.101366,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "AFG",
    "name": "Afghanistan",
    "gdp": 20116.137326,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "AUS",
    "name": "Australia",
    "gdp": 1327836.171069,
    "region": "oceania",
    "color": "#8b5cf6"
  },
  {
    "id": "AZE",
    "name": "Azerbaijan",
    "gdp": 42693.0,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "BFA",
    "name": "Burkina Faso",
    "gdp": 17933.606353,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "BGR",
    "name": "Bulgaria",
    "gdp": 69889.347433,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BIH",
    "name": "Bosnia",
    "gdp": 19955.120005,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BLR",
    "name": "Belarus",
    "gdp": 61489.588895,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BOL",
    "name": "Bolivia",
    "gdp": 36629.843806000004,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "BWA",
    "name": "BWA",
    "gdp": 14930.072799000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CHL",
    "name": "Chile",
    "gdp": 252727.19371000002,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "COD",
    "name": "COD",
    "gdp": 48716.96086,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "COG",
    "name": "COG",
    "gdp": 10483.151094,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "COM",
    "name": "COM",
    "gdp": 1223.876065,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "ECU",
    "name": "Ecuador",
    "gdp": 99291.124,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "EGY",
    "name": "Egypt",
    "gdp": 365252.651279,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "ETH",
    "name": "Ethiopia",
    "gdp": 107657.734392,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "GEO",
    "name": "Georgia",
    "gdp": 15842.922532999999,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "HRV",
    "name": "Croatia",
    "gdp": 57203.783203,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "ISL",
    "name": "Iceland",
    "gdp": 21718.075725000002,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "ISR",
    "name": "Israel",
    "gdp": 407100.73659399996,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "JPN",
    "name": "Japan",
    "gdp": 5040107.754083999,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "KAZ",
    "name": "Kazakhstan",
    "gdp": 171082.379533,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "KEN",
    "name": "Kenya",
    "gdp": 100666.542666,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "KGZ",
    "name": "KGZ",
    "gdp": 7780.874537,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "KHM",
    "name": "Cambodia",
    "gdp": 25872.798012,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "LKA",
    "name": "Sri Lanka",
    "gdp": 80969.683537,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "LTU",
    "name": "Lithuania",
    "gdp": 56546.957475,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "LVA",
    "name": "Latvia",
    "gdp": 33645.460617,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "MAR",
    "name": "Morocco",
    "gdp": 114725.06528499999,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "MDA",
    "name": "Moldova",
    "gdp": 11859.730544,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "MDG",
    "name": "Madagascar",
    "gdp": 13225.591804,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "MKD",
    "name": "North Macedonia",
    "gdp": 12116.981815,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "MMR",
    "name": "Myanmar",
    "gdp": 78930.257227,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "MNE",
    "name": "MNE",
    "gdp": 4780.722122,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MRT",
    "name": "MRT",
    "gdp": 7915.985514000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MUS",
    "name": "Mauritius",
    "gdp": 10926.820603,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "MWI",
    "name": "Malawi",
    "gdp": 12172.128470000001,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "NAM",
    "name": "NAM",
    "gdp": 10562.637376,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "NER",
    "name": "Niger",
    "gdp": 13741.37845,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "NGA",
    "name": "Nigeria",
    "gdp": 432293.776262,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "NIC",
    "name": "Nicaragua",
    "gdp": 12586.941393,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "PER",
    "name": "Peru",
    "gdp": 201705.055939,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "PHL",
    "name": "Philippines",
    "gdp": 361751.116293,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "PYF",
    "name": "PYF",
    "gdp": 5669.368717,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "QAT",
    "name": "Qatar",
    "gdp": 144411.363345,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "ROU",
    "name": "Romania",
    "gdp": 249511.333648,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "RUS",
    "name": "Russia",
    "gdp": 1488321.87549,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "SEN",
    "name": "Senegal",
    "gdp": 24493.157583,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "SRB",
    "name": "Serbia",
    "gdp": 53335.016424999994,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "SWZ",
    "name": "SWZ",
    "gdp": 3984.84058,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TGO",
    "name": "Togo",
    "gdp": 7574.636979,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "TJK",
    "name": "TJK",
    "gdp": 8133.996648,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TUR",
    "name": "Turkey",
    "gdp": 719954.821683,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "UKR",
    "name": "Ukraine",
    "gdp": 156617.861449,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "URY",
    "name": "Uruguay",
    "gdp": 53560.755047,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "UZB",
    "name": "Uzbekistan",
    "gdp": 59894.305353,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "ZMB",
    "name": "Zambia",
    "gdp": 18110.631358,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "ZWE",
    "name": "Zimbabwe",
    "gdp": 18051.170799,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "AGO",
    "name": "Angola",
    "gdp": 53619.071176,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "BEN",
    "name": "Benin",
    "gdp": 15651.545332,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "CPV",
    "name": "CPV",
    "gdp": 1703.6986769999999,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GMB",
    "name": "GMB",
    "gdp": 1830.413,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "UGA",
    "name": "Uganda",
    "gdp": 37600.368181000005,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "VNM",
    "name": "Vietnam",
    "gdp": 343242.570827,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "BMU",
    "name": "BMU",
    "gdp": 6881.662,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "ALB",
    "name": "Albania",
    "gdp": 15131.866270999999,
    "region": "europe",
    "color": "#22c55e"
  },
  {
    "id": "BDI",
    "name": "BDI",
    "gdp": 2780.510625,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CIV",
    "name": "Ivory Coast",
    "gdp": 61348.579465,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "MAC",
    "name": "MAC",
    "gdp": 25586.111076,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MHL",
    "name": "MHL",
    "gdp": 244.4624,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MNG",
    "name": "Mongolia",
    "gdp": 13312.981595000001,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "PAN",
    "name": "Panama",
    "gdp": 53977.037,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "PRY",
    "name": "Paraguay",
    "gdp": 35432.178068,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "AND",
    "name": "AND",
    "gdp": 2891.001149,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "BLZ",
    "name": "BLZ",
    "gdp": 1585.63167,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "KIR",
    "name": "KIR",
    "gdp": 180.911844,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "ASM",
    "name": "ASM",
    "gdp": 709.0,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "ATG",
    "name": "ATG",
    "gdp": 1370.281481,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "BGD",
    "name": "Bangladesh",
    "gdp": 373902.1347,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "BHR",
    "name": "Bahrain",
    "gdp": 34723.357446999995,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "BHS",
    "name": "Bahamas",
    "gdp": 9699.5,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "BTN",
    "name": "BTN",
    "gdp": 2315.436303,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CAF",
    "name": "CAF",
    "gdp": 2326.720921,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CMR",
    "name": "Cameroon",
    "gdp": 40804.449726000006,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "CUB",
    "name": "CUB",
    "gdp": 107352.0,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "CYM",
    "name": "CYM",
    "gdp": 5608.989196,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "DJI",
    "name": "DJI",
    "gdp": 3181.071154,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "DMA",
    "name": "DMA",
    "gdp": 504.214815,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "DZA",
    "name": "Algeria",
    "gdp": 145009.181491,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "FJI",
    "name": "Fiji",
    "gdp": 4574.413823,
    "region": "oceania",
    "color": "#8b5cf6"
  },
  {
    "id": "FSM",
    "name": "FSM",
    "gdp": 407.51592800000003,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GAB",
    "name": "GAB",
    "gdp": 15316.824039000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GHA",
    "name": "Ghana",
    "gdp": 70043.19981399999,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "GIN",
    "name": "Guinea",
    "gdp": 14169.62601,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "GNB",
    "name": "GNB",
    "gdp": 1431.758243,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GNQ",
    "name": "GNQ",
    "gdp": 10099.15727,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GRL",
    "name": "GRL",
    "gdp": 3075.968329,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "GUM",
    "name": "GUM",
    "gdp": 5844.0,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "HND",
    "name": "Honduras",
    "gdp": 23827.840809999998,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "HTI",
    "name": "HTI",
    "gdp": 14508.218017000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "IRN",
    "name": "IRN",
    "gdp": 231547.57124000002,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "IRQ",
    "name": "Iraq",
    "gdp": 184369.797315,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "KNA",
    "name": "KNA",
    "gdp": 980.905889,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "LAO",
    "name": "Laos",
    "gdp": 18981.800704999998,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "LBR",
    "name": "LBR",
    "gdp": 3039.98254,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "LBY",
    "name": "Libya",
    "gdp": 52320.215472,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "LCA",
    "name": "LCA",
    "gdp": 1616.7727479999999,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "LSO",
    "name": "LSO",
    "gdp": 2250.717718,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MDV",
    "name": "MDV",
    "gdp": 3742.769967,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "MLI",
    "name": "Mali",
    "gdp": 17465.392778999998,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "NCL",
    "name": "NCL",
    "gdp": 9435.529927,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "NPL",
    "name": "Nepal",
    "gdp": 33433.670512,
    "region": "asia",
    "color": "#ef4444"
  },
  {
    "id": "NRU",
    "name": "NRU",
    "gdp": 114.626626,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "OMN",
    "name": "Oman",
    "gdp": 73971.39141699999,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "PLW",
    "name": "PLW",
    "gdp": 257.7,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "PNG",
    "name": "Papua New Guinea",
    "gdp": 24667.052022999997,
    "region": "oceania",
    "color": "#8b5cf6"
  },
  {
    "id": "RWA",
    "name": "Rwanda",
    "gdp": 10184.345442,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "SDN",
    "name": "Sudan",
    "gdp": 26987.563444,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "SLB",
    "name": "SLB",
    "gdp": 1545.888426,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "SLE",
    "name": "SLE",
    "gdp": 4063.28945,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "SMR",
    "name": "SMR",
    "gdp": 1544.713785,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "SOM",
    "name": "SOM",
    "gdp": 6965.285325,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "STP",
    "name": "STP",
    "gdp": 472.91447,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "SUR",
    "name": "SUR",
    "gdp": 2884.248048,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TCA",
    "name": "TCA",
    "gdp": 924.583,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TCD",
    "name": "TCD",
    "gdp": 10715.396134999999,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TLS",
    "name": "TLS",
    "gdp": 1902.1568,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TON",
    "name": "TON",
    "gdp": 488.82996399999996,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "TTO",
    "name": "Trinidad and Tobago",
    "gdp": 21392.536138,
    "region": "americas",
    "color": "#3b82f6"
  },
  {
    "id": "TUN",
    "name": "Tunisia",
    "gdp": 42514.151614,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "TZA",
    "name": "Tanzania",
    "gdp": 62409.709111000004,
    "region": "africa",
    "color": "#f59e0b"
  },
  {
    "id": "VCT",
    "name": "VCT",
    "gdp": 872.134547,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "VUT",
    "name": "VUT",
    "gdp": 896.8278730000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "WSM",
    "name": "WSM",
    "gdp": 807.1475280000001,
    "region": "other",
    "color": "#888888"
  },
  {
    "id": "YEM",
    "name": "Yemen",
    "gdp": 18840.511908,
    "region": "mideast",
    "color": "#ec4899"
  },
  {
    "id": "TUV",
    "name": "TUV",
    "gdp": 55.054711000000005,
    "region": "other",
    "color": "#888888"
  }
];

const TRADE_FLOWS = [
  {
    "from": "AFG",
    "to": "ARE",
    "value": 0.5725222630000001
  },
  {
    "from": "AFG",
    "to": "IND",
    "value": 0.499999555
  },
  {
    "from": "AFG",
    "to": "PAK",
    "value": 0.493313516
  },
  {
    "from": "AGO",
    "to": "ARE",
    "value": 1.018112387
  },
  {
    "from": "AGO",
    "to": "BEL",
    "value": 0.324479889
  },
  {
    "from": "AGO",
    "to": "BRA",
    "value": 0.178994744
  },
  {
    "from": "AGO",
    "to": "CHN",
    "value": 12.720043214
  },
  {
    "from": "AGO",
    "to": "ESP",
    "value": 0.557049199
  },
  {
    "from": "AGO",
    "to": "FRA",
    "value": 0.440376935
  },
  {
    "from": "AGO",
    "to": "IND",
    "value": 1.786379778
  },
  {
    "from": "AGO",
    "to": "ITA",
    "value": 0.2504997
  },
  {
    "from": "AGO",
    "to": "KOR",
    "value": 0.133141048
  },
  {
    "from": "AGO",
    "to": "NLD",
    "value": 0.256197125
  },
  {
    "from": "AGO",
    "to": "NOR",
    "value": 0.102309787
  },
  {
    "from": "AGO",
    "to": "PRT",
    "value": 0.39563312900000003
  },
  {
    "from": "AGO",
    "to": "SGP",
    "value": 0.35195999699999997
  },
  {
    "from": "AGO",
    "to": "THA",
    "value": 1.106126062
  },
  {
    "from": "AGO",
    "to": "TWN",
    "value": 0.43679526199999996
  },
  {
    "from": "AGO",
    "to": "URY",
    "value": 0.188299569
  },
  {
    "from": "AGO",
    "to": "USA",
    "value": 0.433099538
  },
  {
    "from": "ALB",
    "to": "DEU",
    "value": 0.164584059
  },
  {
    "from": "ALB",
    "to": "ESP",
    "value": 0.152328883
  },
  {
    "from": "ALB",
    "to": "GRC",
    "value": 0.14807926999999999
  },
  {
    "from": "ALB",
    "to": "ITA",
    "value": 1.108838398
  },
  {
    "from": "ALB",
    "to": "SRB",
    "value": 0.23220702499999998
  },
  {
    "from": "ARE",
    "to": "AFG",
    "value": 1.658788637
  },
  {
    "from": "ARE",
    "to": "AGO",
    "value": 0.216893473
  },
  {
    "from": "ARE",
    "to": "ARG",
    "value": 0.106595141
  },
  {
    "from": "ARE",
    "to": "AUS",
    "value": 1.475307875
  },
  {
    "from": "ARE",
    "to": "AUT",
    "value": 0.111060212
  },
  {
    "from": "ARE",
    "to": "AZE",
    "value": 0.317895672
  },
  {
    "from": "ARE",
    "to": "BEL",
    "value": 1.1776355630000002
  },
  {
    "from": "ARE",
    "to": "BEN",
    "value": 0.113561237
  },
  {
    "from": "ARE",
    "to": "BGD",
    "value": 1.000399609
  },
  {
    "from": "ARE",
    "to": "BHR",
    "value": 3.011854594
  },
  {
    "from": "ARE",
    "to": "BRA",
    "value": 0.8011175629999999
  },
  {
    "from": "ARE",
    "to": "BRN",
    "value": 0.210948564
  },
  {
    "from": "ARE",
    "to": "BWA",
    "value": 0.294116236
  },
  {
    "from": "ARE",
    "to": "CAN",
    "value": 0.258089553
  },
  {
    "from": "ARE",
    "to": "CHE",
    "value": 10.140568402000001
  },
  {
    "from": "ARE",
    "to": "CHN",
    "value": 19.40488
  },
  {
    "from": "ARE",
    "to": "CIV",
    "value": 0.218211402
  },
  {
    "from": "ARE",
    "to": "CMR",
    "value": 0.22895798
  },
  {
    "from": "ARE",
    "to": "COD",
    "value": 0.23916799600000002
  },
  {
    "from": "ARE",
    "to": "CZE",
    "value": 0.107354492
  },
  {
    "from": "ARE",
    "to": "DEU",
    "value": 1.0948553870000002
  },
  {
    "from": "ARE",
    "to": "DJI",
    "value": 0.753599531
  },
  {
    "from": "ARE",
    "to": "DZA",
    "value": 0.5901323900000001
  },
  {
    "from": "ARE",
    "to": "EGY",
    "value": 3.678324188
  },
  {
    "from": "ARE",
    "to": "ESP",
    "value": 0.37707157799999996
  },
  {
    "from": "ARE",
    "to": "ETH",
    "value": 0.7902184529999999
  },
  {
    "from": "ARE",
    "to": "FRA",
    "value": 0.986577531
  },
  {
    "from": "ARE",
    "to": "GBR",
    "value": 2.094035281
  },
  {
    "from": "ARE",
    "to": "GEO",
    "value": 0.124145541
  },
  {
    "from": "ARE",
    "to": "GHA",
    "value": 0.522325602
  },
  {
    "from": "ARE",
    "to": "GIN",
    "value": 0.26416387300000005
  },
  {
    "from": "ARE",
    "to": "HKG",
    "value": 7.366590609
  },
  {
    "from": "ARE",
    "to": "HUN",
    "value": 0.120084704
  },
  {
    "from": "ARE",
    "to": "IDN",
    "value": 1.657881938
  },
  {
    "from": "ARE",
    "to": "IND",
    "value": 22.047707
  },
  {
    "from": "ARE",
    "to": "IRL",
    "value": 0.108099061
  },
  {
    "from": "ARE",
    "to": "IRN",
    "value": 4.532679891
  },
  {
    "from": "ARE",
    "to": "IRQ",
    "value": 13.10831425
  },
  {
    "from": "ARE",
    "to": "ISR",
    "value": 0.119633992
  },
  {
    "from": "ARE",
    "to": "ITA",
    "value": 5.233847156
  },
  {
    "from": "ARE",
    "to": "JOR",
    "value": 1.313738789
  },
  {
    "from": "ARE",
    "to": "JPN",
    "value": 15.301099125
  },
  {
    "from": "ARE",
    "to": "KAZ",
    "value": 0.190684945
  },
  {
    "from": "ARE",
    "to": "KEN",
    "value": 1.433390438
  },
  {
    "from": "ARE",
    "to": "KGZ",
    "value": 0.17632409200000002
  },
  {
    "from": "ARE",
    "to": "KHM",
    "value": 0.12159059
  },
  {
    "from": "ARE",
    "to": "KOR",
    "value": 5.306480063
  },
  {
    "from": "ARE",
    "to": "KWT",
    "value": 3.169304234
  },
  {
    "from": "ARE",
    "to": "LBN",
    "value": 0.8463167340000001
  },
  {
    "from": "ARE",
    "to": "LBY",
    "value": 1.001855784
  },
  {
    "from": "ARE",
    "to": "LKA",
    "value": 0.920975906
  },
  {
    "from": "ARE",
    "to": "MAR",
    "value": 0.5554798129999999
  },
  {
    "from": "ARE",
    "to": "MDG",
    "value": 0.22261429300000002
  },
  {
    "from": "ARE",
    "to": "MDV",
    "value": 0.18627927
  },
  {
    "from": "ARE",
    "to": "MEX",
    "value": 0.13551191099999998
  },
  {
    "from": "ARE",
    "to": "MLI",
    "value": 0.23435037
  },
  {
    "from": "ARE",
    "to": "MMR",
    "value": 0.266864844
  },
  {
    "from": "ARE",
    "to": "MOZ",
    "value": 0.454632859
  },
  {
    "from": "ARE",
    "to": "MRT",
    "value": 0.22826870300000002
  },
  {
    "from": "ARE",
    "to": "MUS",
    "value": 0.5087444799999999
  },
  {
    "from": "ARE",
    "to": "MWI",
    "value": 0.277820141
  },
  {
    "from": "ARE",
    "to": "MYS",
    "value": 2.600408875
  },
  {
    "from": "ARE",
    "to": "NER",
    "value": 0.102608266
  },
  {
    "from": "ARE",
    "to": "NGA",
    "value": 1.125848781
  },
  {
    "from": "ARE",
    "to": "NLD",
    "value": 1.460493875
  },
  {
    "from": "ARE",
    "to": "NPL",
    "value": 0.19408228
  },
  {
    "from": "ARE",
    "to": "NZL",
    "value": 0.881951242
  },
  {
    "from": "ARE",
    "to": "OMN",
    "value": 9.688330938
  },
  {
    "from": "ARE",
    "to": "PAK",
    "value": 5.323349375
  },
  {
    "from": "ARE",
    "to": "PHL",
    "value": 0.534364938
  },
  {
    "from": "ARE",
    "to": "POL",
    "value": 0.166375966
  },
  {
    "from": "ARE",
    "to": "RUS",
    "value": 0.564475625
  },
  {
    "from": "ARE",
    "to": "SAU",
    "value": 18.654066688
  },
  {
    "from": "ARE",
    "to": "SDN",
    "value": 1.1377380700000002
  },
  {
    "from": "ARE",
    "to": "SEN",
    "value": 0.33827690600000004
  },
  {
    "from": "ARE",
    "to": "SGP",
    "value": 5.83245975
  },
  {
    "from": "ARE",
    "to": "SOM",
    "value": 1.280216414
  },
  {
    "from": "ARE",
    "to": "SSD",
    "value": 0.19243761799999998
  },
  {
    "from": "ARE",
    "to": "SYC",
    "value": 0.280764789
  },
  {
    "from": "ARE",
    "to": "SYR",
    "value": 0.666729841
  },
  {
    "from": "ARE",
    "to": "TCD",
    "value": 0.18593252400000002
  },
  {
    "from": "ARE",
    "to": "TGO",
    "value": 0.231763205
  },
  {
    "from": "ARE",
    "to": "THA",
    "value": 5.1242525
  },
  {
    "from": "ARE",
    "to": "TKM",
    "value": 0.182096604
  },
  {
    "from": "ARE",
    "to": "TUN",
    "value": 0.245329376
  },
  {
    "from": "ARE",
    "to": "TUR",
    "value": 5.854367934000001
  },
  {
    "from": "ARE",
    "to": "TWN",
    "value": 2.6504765630000002
  },
  {
    "from": "ARE",
    "to": "TZA",
    "value": 0.787994813
  },
  {
    "from": "ARE",
    "to": "UGA",
    "value": 0.518955563
  },
  {
    "from": "ARE",
    "to": "UKR",
    "value": 0.121545882
  },
  {
    "from": "ARE",
    "to": "USA",
    "value": 3.294277375
  },
  {
    "from": "ARE",
    "to": "UZB",
    "value": 0.135030336
  },
  {
    "from": "ARE",
    "to": "VNM",
    "value": 0.627156688
  },
  {
    "from": "ARE",
    "to": "YEM",
    "value": 1.177352773
  },
  {
    "from": "ARE",
    "to": "ZAF",
    "value": 1.373908938
  },
  {
    "from": "ARE",
    "to": "ZMB",
    "value": 0.514050063
  },
  {
    "from": "ARE",
    "to": "ZWE",
    "value": 0.138454044
  },
  {
    "from": "ARG",
    "to": "ARE",
    "value": 0.208323031
  },
  {
    "from": "ARG",
    "to": "AUS",
    "value": 0.488260174
  },
  {
    "from": "ARG",
    "to": "BEL",
    "value": 0.291687391
  },
  {
    "from": "ARG",
    "to": "BGD",
    "value": 0.449981953
  },
  {
    "from": "ARG",
    "to": "BOL",
    "value": 0.515886426
  },
  {
    "from": "ARG",
    "to": "BRA",
    "value": 7.673922375
  },
  {
    "from": "ARG",
    "to": "CAN",
    "value": 0.406479831
  },
  {
    "from": "ARG",
    "to": "CHE",
    "value": 1.0395093050000002
  },
  {
    "from": "ARG",
    "to": "CHL",
    "value": 2.903450063
  },
  {
    "from": "ARG",
    "to": "CHN",
    "value": 5.40867125
  },
  {
    "from": "ARG",
    "to": "COL",
    "value": 0.621330516
  },
  {
    "from": "ARG",
    "to": "CUB",
    "value": 0.13749876
  },
  {
    "from": "ARG",
    "to": "DEU",
    "value": 0.848589906
  },
  {
    "from": "ARG",
    "to": "DNK",
    "value": 0.184158197
  },
  {
    "from": "ARG",
    "to": "DOM",
    "value": 0.117938742
  },
  {
    "from": "ARG",
    "to": "DZA",
    "value": 1.0810785630000002
  },
  {
    "from": "ARG",
    "to": "ECU",
    "value": 0.266623648
  },
  {
    "from": "ARG",
    "to": "EGY",
    "value": 1.1542558440000001
  },
  {
    "from": "ARG",
    "to": "ESP",
    "value": 1.149924844
  },
  {
    "from": "ARG",
    "to": "FRA",
    "value": 0.37731182799999996
  },
  {
    "from": "ARG",
    "to": "GBR",
    "value": 0.707909734
  },
  {
    "from": "ARG",
    "to": "GRC",
    "value": 0.175274961
  },
  {
    "from": "ARG",
    "to": "GTM",
    "value": 0.129744431
  },
  {
    "from": "ARG",
    "to": "HKG",
    "value": 0.152682788
  },
  {
    "from": "ARG",
    "to": "IDN",
    "value": 1.326961563
  },
  {
    "from": "ARG",
    "to": "IND",
    "value": 2.5326084300000002
  },
  {
    "from": "ARG",
    "to": "IRL",
    "value": 0.475621152
  },
  {
    "from": "ARG",
    "to": "IRN",
    "value": 0.29022434399999997
  },
  {
    "from": "ARG",
    "to": "IRQ",
    "value": 0.245881512
  },
  {
    "from": "ARG",
    "to": "ISR",
    "value": 0.27712563
  },
  {
    "from": "ARG",
    "to": "ITA",
    "value": 0.830394496
  },
  {
    "from": "ARG",
    "to": "JOR",
    "value": 0.203835859
  },
  {
    "from": "ARG",
    "to": "JPN",
    "value": 0.385344035
  },
  {
    "from": "ARG",
    "to": "KEN",
    "value": 0.135149585
  },
  {
    "from": "ARG",
    "to": "KOR",
    "value": 0.7493419379999999
  },
  {
    "from": "ARG",
    "to": "LBN",
    "value": 0.10470708599999999
  },
  {
    "from": "ARG",
    "to": "MAR",
    "value": 0.524114891
  },
  {
    "from": "ARG",
    "to": "MEX",
    "value": 0.289465289
  },
  {
    "from": "ARG",
    "to": "MOZ",
    "value": 0.130479139
  },
  {
    "from": "ARG",
    "to": "MYS",
    "value": 1.24565875
  },
  {
    "from": "ARG",
    "to": "NGA",
    "value": 0.251295016
  },
  {
    "from": "ARG",
    "to": "NLD",
    "value": 1.6720779380000002
  },
  {
    "from": "ARG",
    "to": "NZL",
    "value": 0.16491562299999998
  },
  {
    "from": "ARG",
    "to": "PAK",
    "value": 0.136901871
  },
  {
    "from": "ARG",
    "to": "PAN",
    "value": 0.111145797
  },
  {
    "from": "ARG",
    "to": "PER",
    "value": 1.411261938
  },
  {
    "from": "ARG",
    "to": "PHL",
    "value": 0.217048637
  },
  {
    "from": "ARG",
    "to": "POL",
    "value": 0.5897483440000001
  },
  {
    "from": "ARG",
    "to": "PRY",
    "value": 0.875541641
  },
  {
    "from": "ARG",
    "to": "RUS",
    "value": 0.685653625
  },
  {
    "from": "ARG",
    "to": "SAU",
    "value": 0.959347469
  },
  {
    "from": "ARG",
    "to": "SGP",
    "value": 0.102118422
  },
  {
    "from": "ARG",
    "to": "THA",
    "value": 0.521114125
  },
  {
    "from": "ARG",
    "to": "TUR",
    "value": 0.507084188
  },
  {
    "from": "ARG",
    "to": "TWN",
    "value": 0.19500346100000002
  },
  {
    "from": "ARG",
    "to": "URY",
    "value": 1.013869516
  },
  {
    "from": "ARG",
    "to": "USA",
    "value": 3.470485313
  },
  {
    "from": "ARG",
    "to": "VNM",
    "value": 2.867786375
  },
  {
    "from": "ARG",
    "to": "YEM",
    "value": 0.207214469
  },
  {
    "from": "ARG",
    "to": "ZAF",
    "value": 0.329008023
  },
  {
    "from": "ARM",
    "to": "BGR",
    "value": 0.150869831
  },
  {
    "from": "ARM",
    "to": "CHE",
    "value": 0.59437075
  },
  {
    "from": "ARM",
    "to": "CHN",
    "value": 0.322860445
  },
  {
    "from": "ARM",
    "to": "ESP",
    "value": 0.11365025999999999
  },
  {
    "from": "ARM",
    "to": "IND",
    "value": 0.14818442199999998
  },
  {
    "from": "ARM",
    "to": "IRQ",
    "value": 0.16382633300000002
  },
  {
    "from": "ARM",
    "to": "RUS",
    "value": 0.670526754
  },
  {
    "from": "AUS",
    "to": "ARE",
    "value": 1.779169438
  },
  {
    "from": "AUS",
    "to": "ARG",
    "value": 0.142355607
  },
  {
    "from": "AUS",
    "to": "AUT",
    "value": 0.116934527
  },
  {
    "from": "AUS",
    "to": "BEL",
    "value": 0.6469451559999999
  },
  {
    "from": "AUS",
    "to": "BGD",
    "value": 0.5566678909999999
  },
  {
    "from": "AUS",
    "to": "BRA",
    "value": 0.552608828
  },
  {
    "from": "AUS",
    "to": "BRN",
    "value": 0.162156176
  },
  {
    "from": "AUS",
    "to": "CAN",
    "value": 1.7322918440000001
  },
  {
    "from": "AUS",
    "to": "CHE",
    "value": 1.873237881
  },
  {
    "from": "AUS",
    "to": "CHL",
    "value": 0.284000984
  },
  {
    "from": "AUS",
    "to": "CHN",
    "value": 102.640133
  },
  {
    "from": "AUS",
    "to": "CZE",
    "value": 0.10485127000000001
  },
  {
    "from": "AUS",
    "to": "DEU",
    "value": 2.006265
  },
  {
    "from": "AUS",
    "to": "EGY",
    "value": 0.329108867
  },
  {
    "from": "AUS",
    "to": "ESP",
    "value": 0.412486281
  },
  {
    "from": "AUS",
    "to": "FIN",
    "value": 0.16502017600000002
  },
  {
    "from": "AUS",
    "to": "FJI",
    "value": 0.209979574
  },
  {
    "from": "AUS",
    "to": "FRA",
    "value": 1.0264527190000001
  },
  {
    "from": "AUS",
    "to": "GBR",
    "value": 10.041092891
  },
  {
    "from": "AUS",
    "to": "HKG",
    "value": 5.173709375
  },
  {
    "from": "AUS",
    "to": "IDN",
    "value": 3.871026
  },
  {
    "from": "AUS",
    "to": "IND",
    "value": 11.3568075
  },
  {
    "from": "AUS",
    "to": "ISR",
    "value": 0.20241553099999998
  },
  {
    "from": "AUS",
    "to": "ITA",
    "value": 0.418950328
  },
  {
    "from": "AUS",
    "to": "JPN",
    "value": 31.906882
  },
  {
    "from": "AUS",
    "to": "KHM",
    "value": 0.12119182
  },
  {
    "from": "AUS",
    "to": "KOR",
    "value": 17.1587205
  },
  {
    "from": "AUS",
    "to": "KWT",
    "value": 0.295842477
  },
  {
    "from": "AUS",
    "to": "LKA",
    "value": 0.139786413
  },
  {
    "from": "AUS",
    "to": "MEX",
    "value": 0.159968078
  },
  {
    "from": "AUS",
    "to": "MMR",
    "value": 0.14308710200000002
  },
  {
    "from": "AUS",
    "to": "MOZ",
    "value": 0.194130471
  },
  {
    "from": "AUS",
    "to": "MYS",
    "value": 4.788228125
  },
  {
    "from": "AUS",
    "to": "NCL",
    "value": 0.259875867
  },
  {
    "from": "AUS",
    "to": "NLD",
    "value": 1.7745141880000002
  },
  {
    "from": "AUS",
    "to": "NOR",
    "value": 0.158610331
  },
  {
    "from": "AUS",
    "to": "NZL",
    "value": 5.6136508439999995
  },
  {
    "from": "AUS",
    "to": "PAK",
    "value": 0.386689031
  },
  {
    "from": "AUS",
    "to": "PER",
    "value": 0.128556646
  },
  {
    "from": "AUS",
    "to": "PHL",
    "value": 1.2291255
  },
  {
    "from": "AUS",
    "to": "PNG",
    "value": 1.125847828
  },
  {
    "from": "AUS",
    "to": "POL",
    "value": 0.27726318800000005
  },
  {
    "from": "AUS",
    "to": "QAT",
    "value": 0.450486977
  },
  {
    "from": "AUS",
    "to": "RUS",
    "value": 0.5888950230000001
  },
  {
    "from": "AUS",
    "to": "SAU",
    "value": 0.688847938
  },
  {
    "from": "AUS",
    "to": "SGP",
    "value": 7.11693225
  },
  {
    "from": "AUS",
    "to": "SWE",
    "value": 0.253791258
  },
  {
    "from": "AUS",
    "to": "THA",
    "value": 2.82277675
  },
  {
    "from": "AUS",
    "to": "TUR",
    "value": 0.485681906
  },
  {
    "from": "AUS",
    "to": "TWN",
    "value": 7.31023375
  },
  {
    "from": "AUS",
    "to": "USA",
    "value": 11.6851685
  },
  {
    "from": "AUS",
    "to": "VNM",
    "value": 4.976348375
  },
  {
    "from": "AUS",
    "to": "YEM",
    "value": 0.131592098
  },
  {
    "from": "AUS",
    "to": "ZAF",
    "value": 0.7313292659999999
  },
  {
    "from": "AUT",
    "to": "ARE",
    "value": 0.583949295
  },
  {
    "from": "AUT",
    "to": "ARG",
    "value": 0.136275179
  },
  {
    "from": "AUT",
    "to": "AUS",
    "value": 1.1474494709999998
  },
  {
    "from": "AUT",
    "to": "BEL",
    "value": 2.9054286559999998
  },
  {
    "from": "AUT",
    "to": "BGR",
    "value": 0.9007875550000001
  },
  {
    "from": "AUT",
    "to": "BIH",
    "value": 0.46913072899999997
  },
  {
    "from": "AUT",
    "to": "BLR",
    "value": 0.118447119
  },
  {
    "from": "AUT",
    "to": "BRA",
    "value": 0.814577615
  },
  {
    "from": "AUT",
    "to": "CAN",
    "value": 1.371181411
  },
  {
    "from": "AUT",
    "to": "CHE",
    "value": 8.823867469
  },
  {
    "from": "AUT",
    "to": "CHL",
    "value": 0.260058408
  },
  {
    "from": "AUT",
    "to": "CHN",
    "value": 4.777735302
  },
  {
    "from": "AUT",
    "to": "COL",
    "value": 0.11356793300000001
  },
  {
    "from": "AUT",
    "to": "CZE",
    "value": 5.464063202999999
  },
  {
    "from": "AUT",
    "to": "DEU",
    "value": 46.584888875
  },
  {
    "from": "AUT",
    "to": "DNK",
    "value": 0.9354792340000001
  },
  {
    "from": "AUT",
    "to": "DZA",
    "value": 0.277197299
  },
  {
    "from": "AUT",
    "to": "EGY",
    "value": 0.312840748
  },
  {
    "from": "AUT",
    "to": "ESP",
    "value": 2.26128833
  },
  {
    "from": "AUT",
    "to": "EST",
    "value": 0.17112633300000002
  },
  {
    "from": "AUT",
    "to": "FIN",
    "value": 0.680749473
  },
  {
    "from": "AUT",
    "to": "FRA",
    "value": 6.8995056560000005
  },
  {
    "from": "AUT",
    "to": "GBR",
    "value": 4.548670594
  },
  {
    "from": "AUT",
    "to": "GRC",
    "value": 0.6005243499999999
  },
  {
    "from": "AUT",
    "to": "HKG",
    "value": 0.436567436
  },
  {
    "from": "AUT",
    "to": "HRV",
    "value": 1.5813355660000001
  },
  {
    "from": "AUT",
    "to": "HUN",
    "value": 6.063286375
  },
  {
    "from": "AUT",
    "to": "IDN",
    "value": 0.25845586600000003
  },
  {
    "from": "AUT",
    "to": "IND",
    "value": 0.914192112
  },
  {
    "from": "AUT",
    "to": "IRL",
    "value": 0.384365271
  },
  {
    "from": "AUT",
    "to": "IRN",
    "value": 0.112388736
  },
  {
    "from": "AUT",
    "to": "ISR",
    "value": 0.519291175
  },
  {
    "from": "AUT",
    "to": "ITA",
    "value": 9.779101625
  },
  {
    "from": "AUT",
    "to": "JPN",
    "value": 1.658522619
  },
  {
    "from": "AUT",
    "to": "KAZ",
    "value": 0.145353247
  },
  {
    "from": "AUT",
    "to": "KOR",
    "value": 1.37622413
  },
  {
    "from": "AUT",
    "to": "KWT",
    "value": 0.110816182
  },
  {
    "from": "AUT",
    "to": "LTU",
    "value": 0.367555989
  },
  {
    "from": "AUT",
    "to": "LUX",
    "value": 0.204164095
  },
  {
    "from": "AUT",
    "to": "LVA",
    "value": 0.185612083
  },
  {
    "from": "AUT",
    "to": "MAR",
    "value": 0.171857807
  },
  {
    "from": "AUT",
    "to": "MEX",
    "value": 1.325116606
  },
  {
    "from": "AUT",
    "to": "MKD",
    "value": 0.127776109
  },
  {
    "from": "AUT",
    "to": "MLI",
    "value": 0.170818984
  },
  {
    "from": "AUT",
    "to": "MYS",
    "value": 0.48990948300000003
  },
  {
    "from": "AUT",
    "to": "NGA",
    "value": 0.11126538000000001
  },
  {
    "from": "AUT",
    "to": "NLD",
    "value": 3.232352422
  },
  {
    "from": "AUT",
    "to": "NOR",
    "value": 0.6210375039999999
  },
  {
    "from": "AUT",
    "to": "NZL",
    "value": 0.166980959
  },
  {
    "from": "AUT",
    "to": "PAK",
    "value": 0.143799152
  },
  {
    "from": "AUT",
    "to": "PHL",
    "value": 0.14110124
  },
  {
    "from": "AUT",
    "to": "POL",
    "value": 5.946310242
  },
  {
    "from": "AUT",
    "to": "PRT",
    "value": 0.452324367
  },
  {
    "from": "AUT",
    "to": "QAT",
    "value": 0.103487251
  },
  {
    "from": "AUT",
    "to": "ROU",
    "value": 2.822578227
  },
  {
    "from": "AUT",
    "to": "RUS",
    "value": 2.231577617
  },
  {
    "from": "AUT",
    "to": "SAU",
    "value": 0.7419507519999999
  },
  {
    "from": "AUT",
    "to": "SGP",
    "value": 0.394729076
  },
  {
    "from": "AUT",
    "to": "SRB",
    "value": 0.819143948
  },
  {
    "from": "AUT",
    "to": "SVK",
    "value": 3.225305719
  },
  {
    "from": "AUT",
    "to": "SVN",
    "value": 3.192279875
  },
  {
    "from": "AUT",
    "to": "SWE",
    "value": 1.740252117
  },
  {
    "from": "AUT",
    "to": "THA",
    "value": 0.472408206
  },
  {
    "from": "AUT",
    "to": "TUR",
    "value": 1.467147629
  },
  {
    "from": "AUT",
    "to": "TWN",
    "value": 0.710024061
  },
  {
    "from": "AUT",
    "to": "UKR",
    "value": 0.5798696090000001
  },
  {
    "from": "AUT",
    "to": "USA",
    "value": 10.625958722
  },
  {
    "from": "AUT",
    "to": "UZB",
    "value": 0.109241154
  },
  {
    "from": "AUT",
    "to": "VNM",
    "value": 0.324511826
  },
  {
    "from": "AUT",
    "to": "ZAF",
    "value": 0.551630892
  },
  {
    "from": "AZE",
    "to": "AUT",
    "value": 0.127991035
  },
  {
    "from": "AZE",
    "to": "BLR",
    "value": 0.167546092
  },
  {
    "from": "AZE",
    "to": "CHE",
    "value": 0.22545738099999998
  },
  {
    "from": "AZE",
    "to": "CHN",
    "value": 0.435836355
  },
  {
    "from": "AZE",
    "to": "CZE",
    "value": 0.228621603
  },
  {
    "from": "AZE",
    "to": "DEU",
    "value": 0.236397926
  },
  {
    "from": "AZE",
    "to": "ESP",
    "value": 0.33909929499999997
  },
  {
    "from": "AZE",
    "to": "FRA",
    "value": 0.111505146
  },
  {
    "from": "AZE",
    "to": "GBR",
    "value": 0.156399864
  },
  {
    "from": "AZE",
    "to": "GEO",
    "value": 0.489161922
  },
  {
    "from": "AZE",
    "to": "GRC",
    "value": 0.516440604
  },
  {
    "from": "AZE",
    "to": "HRV",
    "value": 0.468505983
  },
  {
    "from": "AZE",
    "to": "IND",
    "value": 0.457740306
  },
  {
    "from": "AZE",
    "to": "ISR",
    "value": 0.450759299
  },
  {
    "from": "AZE",
    "to": "ITA",
    "value": 4.085970863
  },
  {
    "from": "AZE",
    "to": "PRT",
    "value": 0.23837767199999998
  },
  {
    "from": "AZE",
    "to": "ROU",
    "value": 0.104023399
  },
  {
    "from": "AZE",
    "to": "RUS",
    "value": 0.7286421879999999
  },
  {
    "from": "AZE",
    "to": "THA",
    "value": 0.130922003
  },
  {
    "from": "AZE",
    "to": "TUN",
    "value": 0.312287656
  },
  {
    "from": "AZE",
    "to": "TUR",
    "value": 2.608318219
  },
  {
    "from": "AZE",
    "to": "UKR",
    "value": 0.353592984
  },
  {
    "from": "AZE",
    "to": "VNM",
    "value": 0.17550878099999997
  },
  {
    "from": "BEL",
    "to": "AGO",
    "value": 0.138721082
  },
  {
    "from": "BEL",
    "to": "ARE",
    "value": 2.484988625
  },
  {
    "from": "BEL",
    "to": "ARG",
    "value": 0.301945938
  },
  {
    "from": "BEL",
    "to": "AUS",
    "value": 1.517808383
  },
  {
    "from": "BEL",
    "to": "AUT",
    "value": 2.640024336
  },
  {
    "from": "BEL",
    "to": "BEN",
    "value": 0.10976359399999999
  },
  {
    "from": "BEL",
    "to": "BGD",
    "value": 0.15157948999999998
  },
  {
    "from": "BEL",
    "to": "BGR",
    "value": 0.6544928149999999
  },
  {
    "from": "BEL",
    "to": "BLR",
    "value": 0.169310137
  },
  {
    "from": "BEL",
    "to": "BRA",
    "value": 1.8598040470000001
  },
  {
    "from": "BEL",
    "to": "BWA",
    "value": 0.463607174
  },
  {
    "from": "BEL",
    "to": "CAN",
    "value": 3.170265766
  },
  {
    "from": "BEL",
    "to": "CHE",
    "value": 4.067074781
  },
  {
    "from": "BEL",
    "to": "CHL",
    "value": 0.370398191
  },
  {
    "from": "BEL",
    "to": "CHN",
    "value": 7.7082475
  },
  {
    "from": "BEL",
    "to": "CIV",
    "value": 0.23774351999999999
  },
  {
    "from": "BEL",
    "to": "CMR",
    "value": 0.212411367
  },
  {
    "from": "BEL",
    "to": "COD",
    "value": 0.33328631599999997
  },
  {
    "from": "BEL",
    "to": "COL",
    "value": 0.264066229
  },
  {
    "from": "BEL",
    "to": "CYP",
    "value": 0.29639336099999997
  },
  {
    "from": "BEL",
    "to": "CZE",
    "value": 2.8429574530000004
  },
  {
    "from": "BEL",
    "to": "DEU",
    "value": 45.9469535
  },
  {
    "from": "BEL",
    "to": "DNK",
    "value": 2.609005688
  },
  {
    "from": "BEL",
    "to": "DZA",
    "value": 0.617017341
  },
  {
    "from": "BEL",
    "to": "ECU",
    "value": 0.11062796700000001
  },
  {
    "from": "BEL",
    "to": "EGY",
    "value": 1.153064594
  },
  {
    "from": "BEL",
    "to": "ESP",
    "value": 8.327838063
  },
  {
    "from": "BEL",
    "to": "EST",
    "value": 0.314955619
  },
  {
    "from": "BEL",
    "to": "ETH",
    "value": 0.189156892
  },
  {
    "from": "BEL",
    "to": "FIN",
    "value": 1.399197977
  },
  {
    "from": "BEL",
    "to": "FRA",
    "value": 43.83985
  },
  {
    "from": "BEL",
    "to": "GBR",
    "value": 20.0357825
  },
  {
    "from": "BEL",
    "to": "GHA",
    "value": 0.221826223
  },
  {
    "from": "BEL",
    "to": "GIB",
    "value": 0.117734281
  },
  {
    "from": "BEL",
    "to": "GIN",
    "value": 0.148301473
  },
  {
    "from": "BEL",
    "to": "GRC",
    "value": 1.541293332
  },
  {
    "from": "BEL",
    "to": "GTM",
    "value": 0.15838470000000002
  },
  {
    "from": "BEL",
    "to": "HKG",
    "value": 1.585482578
  },
  {
    "from": "BEL",
    "to": "HRV",
    "value": 0.779482652
  },
  {
    "from": "BEL",
    "to": "HUN",
    "value": 2.165067506
  },
  {
    "from": "BEL",
    "to": "IDN",
    "value": 0.48894392999999997
  },
  {
    "from": "BEL",
    "to": "IND",
    "value": 5.41070225
  },
  {
    "from": "BEL",
    "to": "IRL",
    "value": 2.350628551
  },
  {
    "from": "BEL",
    "to": "IRN",
    "value": 0.15317713200000002
  },
  {
    "from": "BEL",
    "to": "IRQ",
    "value": 0.25874948999999997
  },
  {
    "from": "BEL",
    "to": "ISR",
    "value": 2.376896781
  },
  {
    "from": "BEL",
    "to": "ITA",
    "value": 17.905531813
  },
  {
    "from": "BEL",
    "to": "JOR",
    "value": 0.20312444699999999
  },
  {
    "from": "BEL",
    "to": "JPN",
    "value": 3.167075932
  },
  {
    "from": "BEL",
    "to": "KAZ",
    "value": 0.17615478899999998
  },
  {
    "from": "BEL",
    "to": "KEN",
    "value": 0.221152328
  },
  {
    "from": "BEL",
    "to": "KOR",
    "value": 1.58225232
  },
  {
    "from": "BEL",
    "to": "KWT",
    "value": 0.189280079
  },
  {
    "from": "BEL",
    "to": "LBN",
    "value": 0.238660406
  },
  {
    "from": "BEL",
    "to": "LBY",
    "value": 0.19049934799999999
  },
  {
    "from": "BEL",
    "to": "LTU",
    "value": 0.774667656
  },
  {
    "from": "BEL",
    "to": "LUX",
    "value": 5.492908625
  },
  {
    "from": "BEL",
    "to": "LVA",
    "value": 0.31575184100000003
  },
  {
    "from": "BEL",
    "to": "MAR",
    "value": 0.778110664
  },
  {
    "from": "BEL",
    "to": "MEX",
    "value": 0.881351848
  },
  {
    "from": "BEL",
    "to": "MKD",
    "value": 0.10081126300000001
  },
  {
    "from": "BEL",
    "to": "MYS",
    "value": 0.685806605
  },
  {
    "from": "BEL",
    "to": "NGA",
    "value": 1.9888924380000002
  },
  {
    "from": "BEL",
    "to": "NLD",
    "value": 36.7316085
  },
  {
    "from": "BEL",
    "to": "NOR",
    "value": 1.427124555
  },
  {
    "from": "BEL",
    "to": "NZL",
    "value": 0.27072097700000003
  },
  {
    "from": "BEL",
    "to": "OMN",
    "value": 0.197478908
  },
  {
    "from": "BEL",
    "to": "PAK",
    "value": 0.38637815600000003
  },
  {
    "from": "BEL",
    "to": "PAN",
    "value": 0.146580922
  },
  {
    "from": "BEL",
    "to": "PER",
    "value": 0.17231052
  },
  {
    "from": "BEL",
    "to": "PHL",
    "value": 0.348088742
  },
  {
    "from": "BEL",
    "to": "POL",
    "value": 6.867529094
  },
  {
    "from": "BEL",
    "to": "PRT",
    "value": 2.002391641
  },
  {
    "from": "BEL",
    "to": "QAT",
    "value": 0.234363799
  },
  {
    "from": "BEL",
    "to": "ROU",
    "value": 2.1323896290000004
  },
  {
    "from": "BEL",
    "to": "RUS",
    "value": 3.063637031
  },
  {
    "from": "BEL",
    "to": "SAU",
    "value": 1.323584422
  },
  {
    "from": "BEL",
    "to": "SEN",
    "value": 0.5160209060000001
  },
  {
    "from": "BEL",
    "to": "SGP",
    "value": 1.19976875
  },
  {
    "from": "BEL",
    "to": "SRB",
    "value": 0.394898625
  },
  {
    "from": "BEL",
    "to": "SVK",
    "value": 0.981825661
  },
  {
    "from": "BEL",
    "to": "SVN",
    "value": 0.505243695
  },
  {
    "from": "BEL",
    "to": "SWE",
    "value": 5.999346578
  },
  {
    "from": "BEL",
    "to": "TGO",
    "value": 0.137300648
  },
  {
    "from": "BEL",
    "to": "THA",
    "value": 0.75676641
  },
  {
    "from": "BEL",
    "to": "TUN",
    "value": 0.366032389
  },
  {
    "from": "BEL",
    "to": "TUR",
    "value": 4.20696725
  },
  {
    "from": "BEL",
    "to": "TWN",
    "value": 0.894801002
  },
  {
    "from": "BEL",
    "to": "UKR",
    "value": 0.5320039919999999
  },
  {
    "from": "BEL",
    "to": "USA",
    "value": 24.761475375
  },
  {
    "from": "BEL",
    "to": "VNM",
    "value": 0.6139791800000001
  },
  {
    "from": "BEL",
    "to": "ZAF",
    "value": 0.843866164
  },
  {
    "from": "BEN",
    "to": "ARE",
    "value": 0.247522339
  },
  {
    "from": "BEN",
    "to": "BGD",
    "value": 0.324036239
  },
  {
    "from": "BEN",
    "to": "IND",
    "value": 0.190430438
  },
  {
    "from": "BFA",
    "to": "CHE",
    "value": 6.485901836
  },
  {
    "from": "BFA",
    "to": "CIV",
    "value": 0.125780494
  },
  {
    "from": "BFA",
    "to": "IND",
    "value": 0.628845503
  },
  {
    "from": "BFA",
    "to": "SGP",
    "value": 0.121128205
  },
  {
    "from": "BFA",
    "to": "UGA",
    "value": 0.131128453
  },
  {
    "from": "BGD",
    "to": "ARE",
    "value": 0.412322642
  },
  {
    "from": "BGD",
    "to": "AUS",
    "value": 0.7532492460000001
  },
  {
    "from": "BGD",
    "to": "AUT",
    "value": 0.841304253
  },
  {
    "from": "BGD",
    "to": "BEL",
    "value": 0.46052166
  },
  {
    "from": "BGD",
    "to": "BRA",
    "value": 0.132196909
  },
  {
    "from": "BGD",
    "to": "CAN",
    "value": 1.1764507649999998
  },
  {
    "from": "BGD",
    "to": "CHE",
    "value": 0.724152606
  },
  {
    "from": "BGD",
    "to": "CHL",
    "value": 0.110820837
  },
  {
    "from": "BGD",
    "to": "CHN",
    "value": 0.784687934
  },
  {
    "from": "BGD",
    "to": "CZE",
    "value": 0.606000135
  },
  {
    "from": "BGD",
    "to": "DEU",
    "value": 6.589127254
  },
  {
    "from": "BGD",
    "to": "DNK",
    "value": 0.718486624
  },
  {
    "from": "BGD",
    "to": "ESP",
    "value": 2.951881231
  },
  {
    "from": "BGD",
    "to": "FIN",
    "value": 0.178794048
  },
  {
    "from": "BGD",
    "to": "FRA",
    "value": 1.728072628
  },
  {
    "from": "BGD",
    "to": "GBR",
    "value": 3.050903565
  },
  {
    "from": "BGD",
    "to": "HKG",
    "value": 0.127322107
  },
  {
    "from": "BGD",
    "to": "IND",
    "value": 1.006769594
  },
  {
    "from": "BGD",
    "to": "IRL",
    "value": 0.23512669
  },
  {
    "from": "BGD",
    "to": "ITA",
    "value": 1.3853050230000001
  },
  {
    "from": "BGD",
    "to": "JPN",
    "value": 1.305625102
  },
  {
    "from": "BGD",
    "to": "KOR",
    "value": 0.39181667
  },
  {
    "from": "BGD",
    "to": "MEX",
    "value": 0.28422003100000004
  },
  {
    "from": "BGD",
    "to": "MYS",
    "value": 0.204622859
  },
  {
    "from": "BGD",
    "to": "NLD",
    "value": 1.46207572
  },
  {
    "from": "BGD",
    "to": "NOR",
    "value": 0.27249581
  },
  {
    "from": "BGD",
    "to": "NZL",
    "value": 0.10275329
  },
  {
    "from": "BGD",
    "to": "POL",
    "value": 2.271975045
  },
  {
    "from": "BGD",
    "to": "RUS",
    "value": 0.89340785
  },
  {
    "from": "BGD",
    "to": "SAU",
    "value": 0.335104303
  },
  {
    "from": "BGD",
    "to": "SGP",
    "value": 0.161017719
  },
  {
    "from": "BGD",
    "to": "SVK",
    "value": 0.289283797
  },
  {
    "from": "BGD",
    "to": "SWE",
    "value": 0.5210842729999999
  },
  {
    "from": "BGD",
    "to": "TUR",
    "value": 0.547037146
  },
  {
    "from": "BGD",
    "to": "USA",
    "value": 6.254904191
  },
  {
    "from": "BGR",
    "to": "ARE",
    "value": 0.11025059
  },
  {
    "from": "BGR",
    "to": "AUT",
    "value": 0.624851012
  },
  {
    "from": "BGR",
    "to": "BEL",
    "value": 1.144661195
  },
  {
    "from": "BGR",
    "to": "CAN",
    "value": 0.19302632
  },
  {
    "from": "BGR",
    "to": "CHE",
    "value": 0.280874022
  },
  {
    "from": "BGR",
    "to": "CHN",
    "value": 1.207340375
  },
  {
    "from": "BGR",
    "to": "CYP",
    "value": 0.134535551
  },
  {
    "from": "BGR",
    "to": "CZE",
    "value": 0.780142027
  },
  {
    "from": "BGR",
    "to": "DEU",
    "value": 5.290239
  },
  {
    "from": "BGR",
    "to": "DNK",
    "value": 0.25669997099999997
  },
  {
    "from": "BGR",
    "to": "EGY",
    "value": 0.228946305
  },
  {
    "from": "BGR",
    "to": "ESP",
    "value": 0.7905230940000001
  },
  {
    "from": "BGR",
    "to": "FRA",
    "value": 1.2411261329999999
  },
  {
    "from": "BGR",
    "to": "GBR",
    "value": 0.775089805
  },
  {
    "from": "BGR",
    "to": "GEO",
    "value": 0.136862293
  },
  {
    "from": "BGR",
    "to": "GIB",
    "value": 0.115926834
  },
  {
    "from": "BGR",
    "to": "GRC",
    "value": 2.023166906
  },
  {
    "from": "BGR",
    "to": "HRV",
    "value": 0.203879381
  },
  {
    "from": "BGR",
    "to": "HUN",
    "value": 0.586223422
  },
  {
    "from": "BGR",
    "to": "IND",
    "value": 0.138091662
  },
  {
    "from": "BGR",
    "to": "IRN",
    "value": 0.109093641
  },
  {
    "from": "BGR",
    "to": "ISR",
    "value": 0.137204313
  },
  {
    "from": "BGR",
    "to": "ITA",
    "value": 2.513151344
  },
  {
    "from": "BGR",
    "to": "JPN",
    "value": 0.10798263300000001
  },
  {
    "from": "BGR",
    "to": "KOR",
    "value": 0.180762059
  },
  {
    "from": "BGR",
    "to": "LBN",
    "value": 0.116399398
  },
  {
    "from": "BGR",
    "to": "LBY",
    "value": 0.130957379
  },
  {
    "from": "BGR",
    "to": "MAR",
    "value": 0.111945777
  },
  {
    "from": "BGR",
    "to": "MKD",
    "value": 0.470478234
  },
  {
    "from": "BGR",
    "to": "NAM",
    "value": 0.20834279800000002
  },
  {
    "from": "BGR",
    "to": "NLD",
    "value": 0.884246328
  },
  {
    "from": "BGR",
    "to": "PHL",
    "value": 0.12855872999999998
  },
  {
    "from": "BGR",
    "to": "POL",
    "value": 0.840234465
  },
  {
    "from": "BGR",
    "to": "PRT",
    "value": 0.140002133
  },
  {
    "from": "BGR",
    "to": "ROU",
    "value": 2.894755875
  },
  {
    "from": "BGR",
    "to": "RUS",
    "value": 0.57726725
  },
  {
    "from": "BGR",
    "to": "SAU",
    "value": 0.13568585500000002
  },
  {
    "from": "BGR",
    "to": "SRB",
    "value": 0.647530547
  },
  {
    "from": "BGR",
    "to": "SVK",
    "value": 0.315506396
  },
  {
    "from": "BGR",
    "to": "SVN",
    "value": 0.222279648
  },
  {
    "from": "BGR",
    "to": "SWE",
    "value": 0.310781754
  },
  {
    "from": "BGR",
    "to": "THA",
    "value": 0.10169927000000001
  },
  {
    "from": "BGR",
    "to": "TUN",
    "value": 0.149342268
  },
  {
    "from": "BGR",
    "to": "TUR",
    "value": 2.100172344
  },
  {
    "from": "BGR",
    "to": "UKR",
    "value": 0.283870764
  },
  {
    "from": "BGR",
    "to": "USA",
    "value": 0.782971594
  },
  {
    "from": "BGR",
    "to": "ZAF",
    "value": 0.135798059
  },
  {
    "from": "BHR",
    "to": "ARE",
    "value": 2.3015844690000002
  },
  {
    "from": "BHR",
    "to": "BRA",
    "value": 0.10730444500000001
  },
  {
    "from": "BHR",
    "to": "CHN",
    "value": 0.13498551199999997
  },
  {
    "from": "BHR",
    "to": "EGY",
    "value": 0.194045734
  },
  {
    "from": "BHR",
    "to": "ESP",
    "value": 0.12931746
  },
  {
    "from": "BHR",
    "to": "FRA",
    "value": 0.120646443
  },
  {
    "from": "BHR",
    "to": "IDN",
    "value": 0.12010815600000001
  },
  {
    "from": "BHR",
    "to": "IND",
    "value": 0.44801254700000004
  },
  {
    "from": "BHR",
    "to": "ITA",
    "value": 0.15282183300000002
  },
  {
    "from": "BHR",
    "to": "JPN",
    "value": 0.42534230900000003
  },
  {
    "from": "BHR",
    "to": "KOR",
    "value": 0.38598806300000005
  },
  {
    "from": "BHR",
    "to": "KWT",
    "value": 0.5125589899999999
  },
  {
    "from": "BHR",
    "to": "MYS",
    "value": 0.687687047
  },
  {
    "from": "BHR",
    "to": "SAU",
    "value": 1.7067165
  },
  {
    "from": "BHR",
    "to": "SGP",
    "value": 0.167266883
  },
  {
    "from": "BHR",
    "to": "THA",
    "value": 0.208566535
  },
  {
    "from": "BHR",
    "to": "TUR",
    "value": 0.17112660500000001
  },
  {
    "from": "BHR",
    "to": "TWN",
    "value": 0.19940849400000002
  },
  {
    "from": "BHR",
    "to": "USA",
    "value": 0.6044094059999999
  },
  {
    "from": "BHR",
    "to": "ZAF",
    "value": 0.12309227
  },
  {
    "from": "BHS",
    "to": "DEU",
    "value": 0.13614297
  },
  {
    "from": "BHS",
    "to": "ECU",
    "value": 0.109341485
  },
  {
    "from": "BHS",
    "to": "POL",
    "value": 0.139001297
  },
  {
    "from": "BHS",
    "to": "SGP",
    "value": 0.177003894
  },
  {
    "from": "BHS",
    "to": "USA",
    "value": 0.174641328
  },
  {
    "from": "BIH",
    "to": "AUT",
    "value": 0.5990110559999999
  },
  {
    "from": "BIH",
    "to": "CHE",
    "value": 0.179311
  },
  {
    "from": "BIH",
    "to": "DEU",
    "value": 0.938487156
  },
  {
    "from": "BIH",
    "to": "FRA",
    "value": 0.15601850099999998
  },
  {
    "from": "BIH",
    "to": "HRV",
    "value": 0.797180203
  },
  {
    "from": "BIH",
    "to": "HUN",
    "value": 0.119743784
  },
  {
    "from": "BIH",
    "to": "ITA",
    "value": 0.6854486019999999
  },
  {
    "from": "BIH",
    "to": "MNE",
    "value": 0.169975262
  },
  {
    "from": "BIH",
    "to": "NLD",
    "value": 0.144986693
  },
  {
    "from": "BIH",
    "to": "POL",
    "value": 0.10404908900000001
  },
  {
    "from": "BIH",
    "to": "SRB",
    "value": 0.7235681559999999
  },
  {
    "from": "BIH",
    "to": "SVN",
    "value": 0.5707353789999999
  },
  {
    "from": "BIH",
    "to": "TUR",
    "value": 0.212051043
  },
  {
    "from": "BLR",
    "to": "AZE",
    "value": 0.148925489
  },
  {
    "from": "BLR",
    "to": "BEL",
    "value": 0.15748836600000002
  },
  {
    "from": "BLR",
    "to": "BRA",
    "value": 0.542186776
  },
  {
    "from": "BLR",
    "to": "CHN",
    "value": 0.848485687
  },
  {
    "from": "BLR",
    "to": "CZE",
    "value": 0.133642703
  },
  {
    "from": "BLR",
    "to": "DEU",
    "value": 0.933582688
  },
  {
    "from": "BLR",
    "to": "DNK",
    "value": 0.15367627299999997
  },
  {
    "from": "BLR",
    "to": "EGY",
    "value": 0.110898061
  },
  {
    "from": "BLR",
    "to": "EST",
    "value": 0.193985133
  },
  {
    "from": "BLR",
    "to": "FRA",
    "value": 0.130472598
  },
  {
    "from": "BLR",
    "to": "GBR",
    "value": 0.808364781
  },
  {
    "from": "BLR",
    "to": "HUN",
    "value": 0.127863695
  },
  {
    "from": "BLR",
    "to": "IDN",
    "value": 0.15589019
  },
  {
    "from": "BLR",
    "to": "IND",
    "value": 0.40340202799999997
  },
  {
    "from": "BLR",
    "to": "ISR",
    "value": 0.10576685000000001
  },
  {
    "from": "BLR",
    "to": "KAZ",
    "value": 0.7331783129999999
  },
  {
    "from": "BLR",
    "to": "LTU",
    "value": 1.046166875
  },
  {
    "from": "BLR",
    "to": "LVA",
    "value": 0.338261961
  },
  {
    "from": "BLR",
    "to": "MDA",
    "value": 0.126658967
  },
  {
    "from": "BLR",
    "to": "MYS",
    "value": 0.121022603
  },
  {
    "from": "BLR",
    "to": "NLD",
    "value": 0.6923764379999999
  },
  {
    "from": "BLR",
    "to": "NOR",
    "value": 0.153615246
  },
  {
    "from": "BLR",
    "to": "POL",
    "value": 1.255581547
  },
  {
    "from": "BLR",
    "to": "ROU",
    "value": 0.112786393
  },
  {
    "from": "BLR",
    "to": "RUS",
    "value": 12.857659969
  },
  {
    "from": "BLR",
    "to": "TUR",
    "value": 0.152194045
  },
  {
    "from": "BLR",
    "to": "UKR",
    "value": 3.15622475
  },
  {
    "from": "BLR",
    "to": "USA",
    "value": 0.203290144
  },
  {
    "from": "BLR",
    "to": "UZB",
    "value": 0.241440783
  },
  {
    "from": "BLZ",
    "to": "SYC",
    "value": 0.100307672
  },
  {
    "from": "BMU",
    "to": "NLD",
    "value": 0.200230344
  },
  {
    "from": "BOL",
    "to": "ARE",
    "value": 0.28068030200000005
  },
  {
    "from": "BOL",
    "to": "ARG",
    "value": 1.027572887
  },
  {
    "from": "BOL",
    "to": "AUS",
    "value": 0.13270289999999998
  },
  {
    "from": "BOL",
    "to": "BEL",
    "value": 0.12980857099999998
  },
  {
    "from": "BOL",
    "to": "BRA",
    "value": 1.116537563
  },
  {
    "from": "BOL",
    "to": "CAN",
    "value": 0.174541891
  },
  {
    "from": "BOL",
    "to": "CHL",
    "value": 0.157898063
  },
  {
    "from": "BOL",
    "to": "CHN",
    "value": 0.388514727
  },
  {
    "from": "BOL",
    "to": "COL",
    "value": 0.379552523
  },
  {
    "from": "BOL",
    "to": "DEU",
    "value": 0.10231230899999999
  },
  {
    "from": "BOL",
    "to": "ECU",
    "value": 0.18131319899999998
  },
  {
    "from": "BOL",
    "to": "HKG",
    "value": 0.106817472
  },
  {
    "from": "BOL",
    "to": "IND",
    "value": 0.71896302
  },
  {
    "from": "BOL",
    "to": "ITA",
    "value": 0.120825181
  },
  {
    "from": "BOL",
    "to": "JPN",
    "value": 0.277030758
  },
  {
    "from": "BOL",
    "to": "KOR",
    "value": 0.20354895499999998
  },
  {
    "from": "BOL",
    "to": "NLD",
    "value": 0.20435224600000002
  },
  {
    "from": "BOL",
    "to": "PER",
    "value": 0.476307008
  },
  {
    "from": "BOL",
    "to": "TUR",
    "value": 0.109393657
  },
  {
    "from": "BOL",
    "to": "USA",
    "value": 0.329868695
  },
  {
    "from": "BRA",
    "to": "AGO",
    "value": 0.350318274
  },
  {
    "from": "BRA",
    "to": "ARE",
    "value": 2.153630188
  },
  {
    "from": "BRA",
    "to": "ARG",
    "value": 8.57031775
  },
  {
    "from": "BRA",
    "to": "AUS",
    "value": 0.49842139799999996
  },
  {
    "from": "BRA",
    "to": "AUT",
    "value": 0.244069961
  },
  {
    "from": "BRA",
    "to": "BEL",
    "value": 2.303698375
  },
  {
    "from": "BRA",
    "to": "BEN",
    "value": 0.12991154
  },
  {
    "from": "BRA",
    "to": "BGD",
    "value": 1.52517275
  },
  {
    "from": "BRA",
    "to": "BHR",
    "value": 0.6738054840000001
  },
  {
    "from": "BRA",
    "to": "BHS",
    "value": 0.172103865
  },
  {
    "from": "BRA",
    "to": "BOL",
    "value": 1.099369211
  },
  {
    "from": "BRA",
    "to": "CAN",
    "value": 4.3772526560000005
  },
  {
    "from": "BRA",
    "to": "CHE",
    "value": 1.489310328
  },
  {
    "from": "BRA",
    "to": "CHL",
    "value": 3.937791
  },
  {
    "from": "BRA",
    "to": "CHN",
    "value": 67.921949
  },
  {
    "from": "BRA",
    "to": "COL",
    "value": 2.428528625
  },
  {
    "from": "BRA",
    "to": "CRI",
    "value": 0.260905801
  },
  {
    "from": "BRA",
    "to": "CUB",
    "value": 0.209301219
  },
  {
    "from": "BRA",
    "to": "CZE",
    "value": 0.14577665
  },
  {
    "from": "BRA",
    "to": "DEU",
    "value": 4.37521225
  },
  {
    "from": "BRA",
    "to": "DNK",
    "value": 0.27813314100000003
  },
  {
    "from": "BRA",
    "to": "DOM",
    "value": 0.49051520299999996
  },
  {
    "from": "BRA",
    "to": "DZA",
    "value": 1.180063625
  },
  {
    "from": "BRA",
    "to": "ECU",
    "value": 0.6122087700000001
  },
  {
    "from": "BRA",
    "to": "EGY",
    "value": 1.839391625
  },
  {
    "from": "BRA",
    "to": "ESP",
    "value": 4.095394625
  },
  {
    "from": "BRA",
    "to": "FIN",
    "value": 0.368463828
  },
  {
    "from": "BRA",
    "to": "FRA",
    "value": 2.047189625
  },
  {
    "from": "BRA",
    "to": "GBR",
    "value": 2.611684375
  },
  {
    "from": "BRA",
    "to": "GEO",
    "value": 0.198127766
  },
  {
    "from": "BRA",
    "to": "GHA",
    "value": 0.19841353
  },
  {
    "from": "BRA",
    "to": "GMB",
    "value": 0.12083039599999999
  },
  {
    "from": "BRA",
    "to": "GRC",
    "value": 0.209179129
  },
  {
    "from": "BRA",
    "to": "GTM",
    "value": 0.270493035
  },
  {
    "from": "BRA",
    "to": "HKG",
    "value": 2.375009156
  },
  {
    "from": "BRA",
    "to": "HND",
    "value": 0.10327457899999999
  },
  {
    "from": "BRA",
    "to": "IDN",
    "value": 2.42950625
  },
  {
    "from": "BRA",
    "to": "IND",
    "value": 3.007778375
  },
  {
    "from": "BRA",
    "to": "IRL",
    "value": 0.21041693
  },
  {
    "from": "BRA",
    "to": "IRN",
    "value": 1.1565657660000002
  },
  {
    "from": "BRA",
    "to": "IRQ",
    "value": 0.557261563
  },
  {
    "from": "BRA",
    "to": "ISL",
    "value": 0.275090993
  },
  {
    "from": "BRA",
    "to": "ISR",
    "value": 0.431761922
  },
  {
    "from": "BRA",
    "to": "ITA",
    "value": 3.125517875
  },
  {
    "from": "BRA",
    "to": "JAM",
    "value": 0.22472252299999998
  },
  {
    "from": "BRA",
    "to": "JOR",
    "value": 0.265583781
  },
  {
    "from": "BRA",
    "to": "JPN",
    "value": 4.22413025
  },
  {
    "from": "BRA",
    "to": "KOR",
    "value": 3.81837325
  },
  {
    "from": "BRA",
    "to": "KWT",
    "value": 0.193243804
  },
  {
    "from": "BRA",
    "to": "LBN",
    "value": 0.164127445
  },
  {
    "from": "BRA",
    "to": "LBR",
    "value": 0.22333329500000001
  },
  {
    "from": "BRA",
    "to": "LBY",
    "value": 0.16644523
  },
  {
    "from": "BRA",
    "to": "MAR",
    "value": 0.677811406
  },
  {
    "from": "BRA",
    "to": "MEX",
    "value": 3.963303313
  },
  {
    "from": "BRA",
    "to": "MHL",
    "value": 0.207639148
  },
  {
    "from": "BRA",
    "to": "MLT",
    "value": 0.109255196
  },
  {
    "from": "BRA",
    "to": "MRT",
    "value": 0.112408915
  },
  {
    "from": "BRA",
    "to": "MYS",
    "value": 3.359600688
  },
  {
    "from": "BRA",
    "to": "NGA",
    "value": 0.6975861289999999
  },
  {
    "from": "BRA",
    "to": "NLD",
    "value": 6.7109015
  },
  {
    "from": "BRA",
    "to": "NOR",
    "value": 0.954318375
  },
  {
    "from": "BRA",
    "to": "NZL",
    "value": 0.120514277
  },
  {
    "from": "BRA",
    "to": "OMN",
    "value": 0.737319172
  },
  {
    "from": "BRA",
    "to": "PAK",
    "value": 1.00384982
  },
  {
    "from": "BRA",
    "to": "PAN",
    "value": 0.428305016
  },
  {
    "from": "BRA",
    "to": "PER",
    "value": 1.767241609
  },
  {
    "from": "BRA",
    "to": "PHL",
    "value": 0.846703219
  },
  {
    "from": "BRA",
    "to": "POL",
    "value": 1.214831688
  },
  {
    "from": "BRA",
    "to": "PRT",
    "value": 1.651870125
  },
  {
    "from": "BRA",
    "to": "PRY",
    "value": 2.187417281
  },
  {
    "from": "BRA",
    "to": "QAT",
    "value": 0.278311835
  },
  {
    "from": "BRA",
    "to": "ROU",
    "value": 0.30083066399999997
  },
  {
    "from": "BRA",
    "to": "RUS",
    "value": 1.57087625
  },
  {
    "from": "BRA",
    "to": "SAU",
    "value": 2.054227875
  },
  {
    "from": "BRA",
    "to": "SEN",
    "value": 0.18149320800000002
  },
  {
    "from": "BRA",
    "to": "SGP",
    "value": 3.660262313
  },
  {
    "from": "BRA",
    "to": "SVN",
    "value": 0.34123436700000004
  },
  {
    "from": "BRA",
    "to": "SWE",
    "value": 0.427253016
  },
  {
    "from": "BRA",
    "to": "THA",
    "value": 2.035135125
  },
  {
    "from": "BRA",
    "to": "TTO",
    "value": 0.21440948399999998
  },
  {
    "from": "BRA",
    "to": "TUN",
    "value": 0.234214211
  },
  {
    "from": "BRA",
    "to": "TUR",
    "value": 2.846144563
  },
  {
    "from": "BRA",
    "to": "TWN",
    "value": 1.383176938
  },
  {
    "from": "BRA",
    "to": "UKR",
    "value": 0.214919008
  },
  {
    "from": "BRA",
    "to": "URY",
    "value": 1.791628234
  },
  {
    "from": "BRA",
    "to": "USA",
    "value": 21.71463925
  },
  {
    "from": "BRA",
    "to": "VEN",
    "value": 0.782121625
  },
  {
    "from": "BRA",
    "to": "VNM",
    "value": 2.699718688
  },
  {
    "from": "BRA",
    "to": "YEM",
    "value": 0.364489599
  },
  {
    "from": "BRA",
    "to": "ZAF",
    "value": 1.005190125
  },
  {
    "from": "BRN",
    "to": "AUS",
    "value": 0.8031032709999999
  },
  {
    "from": "BRN",
    "to": "CHN",
    "value": 1.224761375
  },
  {
    "from": "BRN",
    "to": "IND",
    "value": 0.37947731900000004
  },
  {
    "from": "BRN",
    "to": "JPN",
    "value": 1.6335313200000001
  },
  {
    "from": "BRN",
    "to": "KOR",
    "value": 0.18951807699999998
  },
  {
    "from": "BRN",
    "to": "MYS",
    "value": 0.48932307
  },
  {
    "from": "BRN",
    "to": "PHL",
    "value": 0.15640685399999998
  },
  {
    "from": "BRN",
    "to": "SGP",
    "value": 1.171291734
  },
  {
    "from": "BRN",
    "to": "THA",
    "value": 0.362859344
  },
  {
    "from": "BRN",
    "to": "TWN",
    "value": 0.143192523
  },
  {
    "from": "BRN",
    "to": "VNM",
    "value": 0.24563347200000002
  },
  {
    "from": "BTN",
    "to": "IND",
    "value": 0.17379051199999998
  },
  {
    "from": "BWA",
    "to": "ARE",
    "value": 0.9330602269999999
  },
  {
    "from": "BWA",
    "to": "BEL",
    "value": 0.94803393
  },
  {
    "from": "BWA",
    "to": "HKG",
    "value": 0.186563641
  },
  {
    "from": "BWA",
    "to": "IND",
    "value": 0.9011026169999999
  },
  {
    "from": "BWA",
    "to": "ISR",
    "value": 0.208134879
  },
  {
    "from": "BWA",
    "to": "SGP",
    "value": 0.274720487
  },
  {
    "from": "BWA",
    "to": "USA",
    "value": 0.17541291
  },
  {
    "from": "BWA",
    "to": "ZAF",
    "value": 0.576595469
  },
  {
    "from": "CAN",
    "to": "AGO",
    "value": 0.105436259
  },
  {
    "from": "CAN",
    "to": "ARE",
    "value": 1.57813475
  },
  {
    "from": "CAN",
    "to": "ARG",
    "value": 0.228131
  },
  {
    "from": "CAN",
    "to": "AUS",
    "value": 1.600858547
  },
  {
    "from": "CAN",
    "to": "AUT",
    "value": 0.185858645
  },
  {
    "from": "CAN",
    "to": "BEL",
    "value": 2.21844225
  },
  {
    "from": "CAN",
    "to": "BGD",
    "value": 0.885185406
  },
  {
    "from": "CAN",
    "to": "BGR",
    "value": 0.17856367199999998
  },
  {
    "from": "CAN",
    "to": "BHS",
    "value": 0.111934004
  },
  {
    "from": "CAN",
    "to": "BRA",
    "value": 1.7077133359999999
  },
  {
    "from": "CAN",
    "to": "BWA",
    "value": 0.23596387100000002
  },
  {
    "from": "CAN",
    "to": "CHE",
    "value": 1.558154828
  },
  {
    "from": "CAN",
    "to": "CHL",
    "value": 0.782808406
  },
  {
    "from": "CAN",
    "to": "CHN",
    "value": 19.306788
  },
  {
    "from": "CAN",
    "to": "COL",
    "value": 0.642808375
  },
  {
    "from": "CAN",
    "to": "CRI",
    "value": 0.14500955499999998
  },
  {
    "from": "CAN",
    "to": "CUB",
    "value": 0.19717981599999998
  },
  {
    "from": "CAN",
    "to": "CZE",
    "value": 0.241896475
  },
  {
    "from": "CAN",
    "to": "DEU",
    "value": 4.6918085
  },
  {
    "from": "CAN",
    "to": "DNK",
    "value": 0.282700268
  },
  {
    "from": "CAN",
    "to": "DOM",
    "value": 0.27956034399999996
  },
  {
    "from": "CAN",
    "to": "DZA",
    "value": 0.453646227
  },
  {
    "from": "CAN",
    "to": "ECU",
    "value": 0.35460203100000004
  },
  {
    "from": "CAN",
    "to": "EGY",
    "value": 0.602414172
  },
  {
    "from": "CAN",
    "to": "ESP",
    "value": 1.026300094
  },
  {
    "from": "CAN",
    "to": "ETH",
    "value": 0.12494565399999999
  },
  {
    "from": "CAN",
    "to": "FIN",
    "value": 0.589584859
  },
  {
    "from": "CAN",
    "to": "FRA",
    "value": 2.805213438
  },
  {
    "from": "CAN",
    "to": "GBR",
    "value": 13.340699
  },
  {
    "from": "CAN",
    "to": "GHA",
    "value": 0.204368242
  },
  {
    "from": "CAN",
    "to": "HKG",
    "value": 1.358002156
  },
  {
    "from": "CAN",
    "to": "IDN",
    "value": 1.390918063
  },
  {
    "from": "CAN",
    "to": "IND",
    "value": 2.905255
  },
  {
    "from": "CAN",
    "to": "IRL",
    "value": 0.522398047
  },
  {
    "from": "CAN",
    "to": "IRN",
    "value": 0.307920264
  },
  {
    "from": "CAN",
    "to": "ISR",
    "value": 0.301819797
  },
  {
    "from": "CAN",
    "to": "ITA",
    "value": 2.575314625
  },
  {
    "from": "CAN",
    "to": "JPN",
    "value": 9.449417
  },
  {
    "from": "CAN",
    "to": "KEN",
    "value": 0.100403932
  },
  {
    "from": "CAN",
    "to": "KOR",
    "value": 3.854400625
  },
  {
    "from": "CAN",
    "to": "LKA",
    "value": 0.189217758
  },
  {
    "from": "CAN",
    "to": "LUX",
    "value": 0.10508092
  },
  {
    "from": "CAN",
    "to": "LVA",
    "value": 0.12316678
  },
  {
    "from": "CAN",
    "to": "MAR",
    "value": 0.47402382
  },
  {
    "from": "CAN",
    "to": "MEX",
    "value": 5.24011225
  },
  {
    "from": "CAN",
    "to": "MLT",
    "value": 0.196362744
  },
  {
    "from": "CAN",
    "to": "MYS",
    "value": 0.6078511409999999
  },
  {
    "from": "CAN",
    "to": "NGA",
    "value": 0.563151203
  },
  {
    "from": "CAN",
    "to": "NLD",
    "value": 3.998186375
  },
  {
    "from": "CAN",
    "to": "NOR",
    "value": 1.9797938130000001
  },
  {
    "from": "CAN",
    "to": "NPL",
    "value": 0.107784848
  },
  {
    "from": "CAN",
    "to": "NZL",
    "value": 0.327018814
  },
  {
    "from": "CAN",
    "to": "PAK",
    "value": 0.508672656
  },
  {
    "from": "CAN",
    "to": "PER",
    "value": 0.750658688
  },
  {
    "from": "CAN",
    "to": "PHL",
    "value": 0.7257688440000001
  },
  {
    "from": "CAN",
    "to": "POL",
    "value": 0.446155023
  },
  {
    "from": "CAN",
    "to": "PRT",
    "value": 0.14828585500000002
  },
  {
    "from": "CAN",
    "to": "ROU",
    "value": 0.11246730499999999
  },
  {
    "from": "CAN",
    "to": "RUS",
    "value": 0.514467578
  },
  {
    "from": "CAN",
    "to": "SAU",
    "value": 1.238521527
  },
  {
    "from": "CAN",
    "to": "SGP",
    "value": 1.144496438
  },
  {
    "from": "CAN",
    "to": "SWE",
    "value": 0.346740477
  },
  {
    "from": "CAN",
    "to": "THA",
    "value": 0.686019078
  },
  {
    "from": "CAN",
    "to": "TTO",
    "value": 0.15512325
  },
  {
    "from": "CAN",
    "to": "TUN",
    "value": 0.114309698
  },
  {
    "from": "CAN",
    "to": "TUR",
    "value": 1.000490688
  },
  {
    "from": "CAN",
    "to": "TWN",
    "value": 1.383626438
  },
  {
    "from": "CAN",
    "to": "UKR",
    "value": 0.15194054
  },
  {
    "from": "CAN",
    "to": "USA",
    "value": 264.317016
  },
  {
    "from": "CAN",
    "to": "VNM",
    "value": 0.5725981720000001
  },
  {
    "from": "CAN",
    "to": "ZAF",
    "value": 0.26872019900000005
  },
  {
    "from": "CHE",
    "to": "ARE",
    "value": 2.9612127769999996
  },
  {
    "from": "CHE",
    "to": "ARG",
    "value": 0.552886687
  },
  {
    "from": "CHE",
    "to": "AUS",
    "value": 2.355267376
  },
  {
    "from": "CHE",
    "to": "AUT",
    "value": 8.30140525
  },
  {
    "from": "CHE",
    "to": "BEL",
    "value": 4.848296172
  },
  {
    "from": "CHE",
    "to": "BGD",
    "value": 0.129379339
  },
  {
    "from": "CHE",
    "to": "BGR",
    "value": 0.382104451
  },
  {
    "from": "CHE",
    "to": "BHR",
    "value": 0.245512432
  },
  {
    "from": "CHE",
    "to": "BIH",
    "value": 0.109348675
  },
  {
    "from": "CHE",
    "to": "BLR",
    "value": 0.17028558100000002
  },
  {
    "from": "CHE",
    "to": "BRA",
    "value": 2.266773569
  },
  {
    "from": "CHE",
    "to": "BWA",
    "value": 0.121357717
  },
  {
    "from": "CHE",
    "to": "CAN",
    "value": 4.3043197929999994
  },
  {
    "from": "CHE",
    "to": "CHL",
    "value": 0.335710957
  },
  {
    "from": "CHE",
    "to": "CHN",
    "value": 17.290798556000002
  },
  {
    "from": "CHE",
    "to": "COL",
    "value": 0.518116283
  },
  {
    "from": "CHE",
    "to": "CRI",
    "value": 0.21283529199999998
  },
  {
    "from": "CHE",
    "to": "CZE",
    "value": 1.8096475589999999
  },
  {
    "from": "CHE",
    "to": "DEU",
    "value": 49.1255635
  },
  {
    "from": "CHE",
    "to": "DNK",
    "value": 1.1419704050000001
  },
  {
    "from": "CHE",
    "to": "DZA",
    "value": 0.287792685
  },
  {
    "from": "CHE",
    "to": "ECU",
    "value": 0.106363087
  },
  {
    "from": "CHE",
    "to": "EGY",
    "value": 0.9719696480000001
  },
  {
    "from": "CHE",
    "to": "ESP",
    "value": 7.460917486
  },
  {
    "from": "CHE",
    "to": "EST",
    "value": 0.254964266
  },
  {
    "from": "CHE",
    "to": "FIN",
    "value": 0.6452827539999999
  },
  {
    "from": "CHE",
    "to": "FRA",
    "value": 16.335460844
  },
  {
    "from": "CHE",
    "to": "GBR",
    "value": 14.689175898
  },
  {
    "from": "CHE",
    "to": "GRC",
    "value": 0.662120665
  },
  {
    "from": "CHE",
    "to": "HKG",
    "value": 6.3720969919999995
  },
  {
    "from": "CHE",
    "to": "HRV",
    "value": 0.314510132
  },
  {
    "from": "CHE",
    "to": "HUN",
    "value": 1.038961692
  },
  {
    "from": "CHE",
    "to": "IDN",
    "value": 0.72908081
  },
  {
    "from": "CHE",
    "to": "IND",
    "value": 11.985792969
  },
  {
    "from": "CHE",
    "to": "IRL",
    "value": 1.5663422420000002
  },
  {
    "from": "CHE",
    "to": "IRN",
    "value": 0.13632653
  },
  {
    "from": "CHE",
    "to": "IRQ",
    "value": 0.272101172
  },
  {
    "from": "CHE",
    "to": "ISR",
    "value": 3.33720125
  },
  {
    "from": "CHE",
    "to": "ITA",
    "value": 13.73992775
  },
  {
    "from": "CHE",
    "to": "JOR",
    "value": 0.237281249
  },
  {
    "from": "CHE",
    "to": "JPN",
    "value": 7.433920182
  },
  {
    "from": "CHE",
    "to": "KAZ",
    "value": 0.264639327
  },
  {
    "from": "CHE",
    "to": "KEN",
    "value": 0.102351777
  },
  {
    "from": "CHE",
    "to": "KHM",
    "value": 0.461247337
  },
  {
    "from": "CHE",
    "to": "KOR",
    "value": 2.90559868
  },
  {
    "from": "CHE",
    "to": "KWT",
    "value": 0.534713235
  },
  {
    "from": "CHE",
    "to": "LBN",
    "value": 0.40540268300000004
  },
  {
    "from": "CHE",
    "to": "LBY",
    "value": 0.127134979
  },
  {
    "from": "CHE",
    "to": "LKA",
    "value": 0.109210037
  },
  {
    "from": "CHE",
    "to": "LTU",
    "value": 0.126038933
  },
  {
    "from": "CHE",
    "to": "LUX",
    "value": 0.30675706599999997
  },
  {
    "from": "CHE",
    "to": "LVA",
    "value": 0.130124583
  },
  {
    "from": "CHE",
    "to": "MAR",
    "value": 0.334190503
  },
  {
    "from": "CHE",
    "to": "MEX",
    "value": 1.37947542
  },
  {
    "from": "CHE",
    "to": "MKD",
    "value": 0.10678701
  },
  {
    "from": "CHE",
    "to": "MYS",
    "value": 1.388935488
  },
  {
    "from": "CHE",
    "to": "NGA",
    "value": 0.178985945
  },
  {
    "from": "CHE",
    "to": "NLD",
    "value": 6.289273574
  },
  {
    "from": "CHE",
    "to": "NOR",
    "value": 0.705970373
  },
  {
    "from": "CHE",
    "to": "NZL",
    "value": 0.238728551
  },
  {
    "from": "CHE",
    "to": "OMN",
    "value": 0.316852649
  },
  {
    "from": "CHE",
    "to": "PAK",
    "value": 0.448734811
  },
  {
    "from": "CHE",
    "to": "PAN",
    "value": 0.207270954
  },
  {
    "from": "CHE",
    "to": "PER",
    "value": 0.145586234
  },
  {
    "from": "CHE",
    "to": "PHL",
    "value": 0.355978771
  },
  {
    "from": "CHE",
    "to": "POL",
    "value": 2.717242938
  },
  {
    "from": "CHE",
    "to": "PRT",
    "value": 0.84631879
  },
  {
    "from": "CHE",
    "to": "QAT",
    "value": 1.097532258
  },
  {
    "from": "CHE",
    "to": "ROU",
    "value": 1.3854099240000002
  },
  {
    "from": "CHE",
    "to": "RUS",
    "value": 2.932707744
  },
  {
    "from": "CHE",
    "to": "SAU",
    "value": 1.764907985
  },
  {
    "from": "CHE",
    "to": "SEN",
    "value": 0.107277848
  },
  {
    "from": "CHE",
    "to": "SGP",
    "value": 5.670701242
  },
  {
    "from": "CHE",
    "to": "SRB",
    "value": 0.40759084999999995
  },
  {
    "from": "CHE",
    "to": "SVK",
    "value": 0.6513816809999999
  },
  {
    "from": "CHE",
    "to": "SVN",
    "value": 5.1162450999999995
  },
  {
    "from": "CHE",
    "to": "SWE",
    "value": 1.633195342
  },
  {
    "from": "CHE",
    "to": "THA",
    "value": 2.143793776
  },
  {
    "from": "CHE",
    "to": "TUN",
    "value": 0.21514538200000002
  },
  {
    "from": "CHE",
    "to": "TUR",
    "value": 6.474488454
  },
  {
    "from": "CHE",
    "to": "TWN",
    "value": 2.4658910869999997
  },
  {
    "from": "CHE",
    "to": "UKR",
    "value": 0.951366281
  },
  {
    "from": "CHE",
    "to": "URY",
    "value": 0.103044228
  },
  {
    "from": "CHE",
    "to": "USA",
    "value": 62.142864223
  },
  {
    "from": "CHE",
    "to": "VNM",
    "value": 0.607684413
  },
  {
    "from": "CHE",
    "to": "ZAF",
    "value": 1.013228117
  },
  {
    "from": "CHL",
    "to": "ARE",
    "value": 0.285178785
  },
  {
    "from": "CHL",
    "to": "ARG",
    "value": 0.62160641
  },
  {
    "from": "CHL",
    "to": "AUS",
    "value": 0.346472234
  },
  {
    "from": "CHL",
    "to": "AUT",
    "value": 0.111477114
  },
  {
    "from": "CHL",
    "to": "BEL",
    "value": 0.415017531
  },
  {
    "from": "CHL",
    "to": "BGR",
    "value": 0.21937853200000001
  },
  {
    "from": "CHL",
    "to": "BOL",
    "value": 0.792137016
  },
  {
    "from": "CHL",
    "to": "BRA",
    "value": 3.067884031
  },
  {
    "from": "CHL",
    "to": "CAN",
    "value": 1.021541461
  },
  {
    "from": "CHL",
    "to": "CHE",
    "value": 0.822613903
  },
  {
    "from": "CHL",
    "to": "CHN",
    "value": 28.618572
  },
  {
    "from": "CHL",
    "to": "COL",
    "value": 0.5958559379999999
  },
  {
    "from": "CHL",
    "to": "CRI",
    "value": 0.178861559
  },
  {
    "from": "CHL",
    "to": "DEU",
    "value": 1.0692925309999999
  },
  {
    "from": "CHL",
    "to": "DNK",
    "value": 0.14344340900000002
  },
  {
    "from": "CHL",
    "to": "ECU",
    "value": 0.44304700900000005
  },
  {
    "from": "CHL",
    "to": "ESP",
    "value": 1.199655375
  },
  {
    "from": "CHL",
    "to": "FIN",
    "value": 0.227653043
  },
  {
    "from": "CHL",
    "to": "FRA",
    "value": 1.372473145
  },
  {
    "from": "CHL",
    "to": "GBR",
    "value": 0.613823039
  },
  {
    "from": "CHL",
    "to": "GEO",
    "value": 0.10731827899999999
  },
  {
    "from": "CHL",
    "to": "GTM",
    "value": 0.13481121
  },
  {
    "from": "CHL",
    "to": "IND",
    "value": 0.798719609
  },
  {
    "from": "CHL",
    "to": "ISR",
    "value": 0.127432927
  },
  {
    "from": "CHL",
    "to": "ITA",
    "value": 0.593830852
  },
  {
    "from": "CHL",
    "to": "JPN",
    "value": 6.41070825
  },
  {
    "from": "CHL",
    "to": "KOR",
    "value": 4.116500375
  },
  {
    "from": "CHL",
    "to": "MEX",
    "value": 1.069692473
  },
  {
    "from": "CHL",
    "to": "MYS",
    "value": 0.165791047
  },
  {
    "from": "CHL",
    "to": "NAM",
    "value": 0.125902077
  },
  {
    "from": "CHL",
    "to": "NGA",
    "value": 0.13963553
  },
  {
    "from": "CHL",
    "to": "NLD",
    "value": 1.392189063
  },
  {
    "from": "CHL",
    "to": "NOR",
    "value": 0.100276947
  },
  {
    "from": "CHL",
    "to": "PAN",
    "value": 0.131712688
  },
  {
    "from": "CHL",
    "to": "PER",
    "value": 1.461144594
  },
  {
    "from": "CHL",
    "to": "PHL",
    "value": 0.22992864799999999
  },
  {
    "from": "CHL",
    "to": "POL",
    "value": 0.112318488
  },
  {
    "from": "CHL",
    "to": "PRY",
    "value": 0.365083661
  },
  {
    "from": "CHL",
    "to": "RUS",
    "value": 0.8870288909999999
  },
  {
    "from": "CHL",
    "to": "SAU",
    "value": 0.170646109
  },
  {
    "from": "CHL",
    "to": "SWE",
    "value": 0.108571871
  },
  {
    "from": "CHL",
    "to": "THA",
    "value": 0.38294440999999996
  },
  {
    "from": "CHL",
    "to": "TUR",
    "value": 0.290645516
  },
  {
    "from": "CHL",
    "to": "TWN",
    "value": 1.340839813
  },
  {
    "from": "CHL",
    "to": "URY",
    "value": 0.101228469
  },
  {
    "from": "CHL",
    "to": "USA",
    "value": 9.940817906
  },
  {
    "from": "CHL",
    "to": "VNM",
    "value": 0.250918033
  },
  {
    "from": "CHL",
    "to": "ZAF",
    "value": 0.132225473
  },
  {
    "from": "CHN",
    "to": "AFG",
    "value": 0.49988949200000005
  },
  {
    "from": "CHN",
    "to": "AGO",
    "value": 1.746843246
  },
  {
    "from": "CHN",
    "to": "ALB",
    "value": 0.5844325690000001
  },
  {
    "from": "CHN",
    "to": "ARE",
    "value": 41.370952563
  },
  {
    "from": "CHN",
    "to": "ARG",
    "value": 8.298190336
  },
  {
    "from": "CHN",
    "to": "ARM",
    "value": 0.545072093
  },
  {
    "from": "CHN",
    "to": "AUS",
    "value": 57.118797
  },
  {
    "from": "CHN",
    "to": "AUT",
    "value": 7.753110813
  },
  {
    "from": "CHN",
    "to": "AZE",
    "value": 0.9378737290000001
  },
  {
    "from": "CHN",
    "to": "BDI",
    "value": 0.146792885
  },
  {
    "from": "CHN",
    "to": "BEL",
    "value": 16.569219547
  },
  {
    "from": "CHN",
    "to": "BEN",
    "value": 0.986695656
  },
  {
    "from": "CHN",
    "to": "BFA",
    "value": 0.451154831
  },
  {
    "from": "CHN",
    "to": "BGD",
    "value": 15.044211937999998
  },
  {
    "from": "CHN",
    "to": "BGR",
    "value": 1.775522105
  },
  {
    "from": "CHN",
    "to": "BHR",
    "value": 1.1127917420000002
  },
  {
    "from": "CHN",
    "to": "BHS",
    "value": 0.279655188
  },
  {
    "from": "CHN",
    "to": "BIH",
    "value": 0.6774188860000001
  },
  {
    "from": "CHN",
    "to": "BLR",
    "value": 3.083921245
  },
  {
    "from": "CHN",
    "to": "BLZ",
    "value": 0.125186103
  },
  {
    "from": "CHN",
    "to": "BOL",
    "value": 1.282989223
  },
  {
    "from": "CHN",
    "to": "BRA",
    "value": 36.337111297
  },
  {
    "from": "CHN",
    "to": "BRN",
    "value": 0.545092648
  },
  {
    "from": "CHN",
    "to": "BWA",
    "value": 0.18530829999999998
  },
  {
    "from": "CHN",
    "to": "CAN",
    "value": 49.199441531000005
  },
  {
    "from": "CHN",
    "to": "CHE",
    "value": 15.648724371
  },
  {
    "from": "CHN",
    "to": "CHL",
    "value": 15.579583655999999
  },
  {
    "from": "CHN",
    "to": "CIV",
    "value": 2.3306095580000004
  },
  {
    "from": "CHN",
    "to": "CMR",
    "value": 2.02228786
  },
  {
    "from": "CHN",
    "to": "COD",
    "value": 2.1276273879999996
  },
  {
    "from": "CHN",
    "to": "COG",
    "value": 0.598831184
  },
  {
    "from": "CHN",
    "to": "COL",
    "value": 10.03768791
  },
  {
    "from": "CHN",
    "to": "CRI",
    "value": 1.958449074
  },
  {
    "from": "CHN",
    "to": "CUB",
    "value": 0.483183337
  },
  {
    "from": "CHN",
    "to": "CYP",
    "value": 0.915197117
  },
  {
    "from": "CHN",
    "to": "CZE",
    "value": 22.461153787
  },
  {
    "from": "CHN",
    "to": "DEU",
    "value": 112.30059393799999
  },
  {
    "from": "CHN",
    "to": "DJI",
    "value": 2.308113136
  },
  {
    "from": "CHN",
    "to": "DNK",
    "value": 7.469763379
  },
  {
    "from": "CHN",
    "to": "DOM",
    "value": 3.028386104
  },
  {
    "from": "CHN",
    "to": "DZA",
    "value": 5.595506117999999
  },
  {
    "from": "CHN",
    "to": "ECU",
    "value": 3.837406359
  },
  {
    "from": "CHN",
    "to": "EGY",
    "value": 13.28017125
  },
  {
    "from": "CHN",
    "to": "ESP",
    "value": 30.793727313
  },
  {
    "from": "CHN",
    "to": "EST",
    "value": 1.199803217
  },
  {
    "from": "CHN",
    "to": "ETH",
    "value": 2.733437477
  },
  {
    "from": "CHN",
    "to": "FIN",
    "value": 4.573629378
  },
  {
    "from": "CHN",
    "to": "FJI",
    "value": 0.321497182
  },
  {
    "from": "CHN",
    "to": "FRA",
    "value": 39.087679609
  },
  {
    "from": "CHN",
    "to": "GAB",
    "value": 0.415404041
  },
  {
    "from": "CHN",
    "to": "GBR",
    "value": 72.946651656
  },
  {
    "from": "CHN",
    "to": "GEO",
    "value": 0.977209433
  },
  {
    "from": "CHN",
    "to": "GHA",
    "value": 6.7533307659999995
  },
  {
    "from": "CHN",
    "to": "GIN",
    "value": 1.9121109809999999
  },
  {
    "from": "CHN",
    "to": "GMB",
    "value": 0.5488309960000001
  },
  {
    "from": "CHN",
    "to": "GNQ",
    "value": 0.121976269
  },
  {
    "from": "CHN",
    "to": "GRC",
    "value": 5.5241865820000005
  },
  {
    "from": "CHN",
    "to": "GTM",
    "value": 2.446131779
  },
  {
    "from": "CHN",
    "to": "GUY",
    "value": 0.27280700799999996
  },
  {
    "from": "CHN",
    "to": "HKG",
    "value": 258.517836
  },
  {
    "from": "CHN",
    "to": "HND",
    "value": 0.921971193
  },
  {
    "from": "CHN",
    "to": "HRV",
    "value": 1.5146797220000001
  },
  {
    "from": "CHN",
    "to": "HTI",
    "value": 0.708760803
  },
  {
    "from": "CHN",
    "to": "HUN",
    "value": 8.477407579
  },
  {
    "from": "CHN",
    "to": "IDN",
    "value": 40.734622563
  },
  {
    "from": "CHN",
    "to": "IND",
    "value": 64.2044315
  },
  {
    "from": "CHN",
    "to": "IRL",
    "value": 4.666925043
  },
  {
    "from": "CHN",
    "to": "IRN",
    "value": 8.507493852
  },
  {
    "from": "CHN",
    "to": "IRQ",
    "value": 10.921657219
  },
  {
    "from": "CHN",
    "to": "ISL",
    "value": 0.317486341
  },
  {
    "from": "CHN",
    "to": "ISR",
    "value": 9.030226301
  },
  {
    "from": "CHN",
    "to": "ITA",
    "value": 35.923117469
  },
  {
    "from": "CHN",
    "to": "JAM",
    "value": 0.574944824
  },
  {
    "from": "CHN",
    "to": "JOR",
    "value": 3.2458692769999997
  },
  {
    "from": "CHN",
    "to": "JPN",
    "value": 151.3201405
  },
  {
    "from": "CHN",
    "to": "KAZ",
    "value": 10.298146188999999
  },
  {
    "from": "CHN",
    "to": "KEN",
    "value": 4.886079445
  },
  {
    "from": "CHN",
    "to": "KGZ",
    "value": 2.564233943
  },
  {
    "from": "CHN",
    "to": "KHM",
    "value": 8.095207156
  },
  {
    "from": "CHN",
    "to": "KOR",
    "value": 109.73403875
  },
  {
    "from": "CHN",
    "to": "KWT",
    "value": 4.278360933
  },
  {
    "from": "CHN",
    "to": "LAO",
    "value": 1.4220027339999999
  },
  {
    "from": "CHN",
    "to": "LBN",
    "value": 0.9244237190000001
  },
  {
    "from": "CHN",
    "to": "LBR",
    "value": 3.404253
  },
  {
    "from": "CHN",
    "to": "LBY",
    "value": 1.880411223
  },
  {
    "from": "CHN",
    "to": "LKA",
    "value": 4.015438609
  },
  {
    "from": "CHN",
    "to": "LSO",
    "value": 0.126329826
  },
  {
    "from": "CHN",
    "to": "LTU",
    "value": 1.595726207
  },
  {
    "from": "CHN",
    "to": "LUX",
    "value": 0.8338798789999999
  },
  {
    "from": "CHN",
    "to": "LVA",
    "value": 0.8844919790000001
  },
  {
    "from": "CHN",
    "to": "MAC",
    "value": 2.290725063
  },
  {
    "from": "CHN",
    "to": "MAR",
    "value": 4.860043428
  },
  {
    "from": "CHN",
    "to": "MDA",
    "value": 0.544557199
  },
  {
    "from": "CHN",
    "to": "MDG",
    "value": 0.999099525
  },
  {
    "from": "CHN",
    "to": "MDV",
    "value": 0.27279864000000004
  },
  {
    "from": "CHN",
    "to": "MEX",
    "value": 59.849117813
  },
  {
    "from": "CHN",
    "to": "MHL",
    "value": 3.276924375
  },
  {
    "from": "CHN",
    "to": "MKD",
    "value": 0.520743645
  },
  {
    "from": "CHN",
    "to": "MLI",
    "value": 0.468147293
  },
  {
    "from": "CHN",
    "to": "MLT",
    "value": 1.029184383
  },
  {
    "from": "CHN",
    "to": "MMR",
    "value": 11.416068125
  },
  {
    "from": "CHN",
    "to": "MNE",
    "value": 0.24761853099999998
  },
  {
    "from": "CHN",
    "to": "MNG",
    "value": 1.879942188
  },
  {
    "from": "CHN",
    "to": "MOZ",
    "value": 1.590627664
  },
  {
    "from": "CHN",
    "to": "MRT",
    "value": 0.7576845209999999
  },
  {
    "from": "CHN",
    "to": "MUS",
    "value": 0.790404782
  },
  {
    "from": "CHN",
    "to": "MWI",
    "value": 0.394062979
  },
  {
    "from": "CHN",
    "to": "MYS",
    "value": 51.370721125
  },
  {
    "from": "CHN",
    "to": "NAM",
    "value": 0.316508594
  },
  {
    "from": "CHN",
    "to": "NCL",
    "value": 0.121015842
  },
  {
    "from": "CHN",
    "to": "NER",
    "value": 0.48142461599999997
  },
  {
    "from": "CHN",
    "to": "NGA",
    "value": 17.300213219
  },
  {
    "from": "CHN",
    "to": "NIC",
    "value": 0.721707273
  },
  {
    "from": "CHN",
    "to": "NLD",
    "value": 65.2464525
  },
  {
    "from": "CHN",
    "to": "NOR",
    "value": 7.473823992
  },
  {
    "from": "CHN",
    "to": "NPL",
    "value": 1.166652918
  },
  {
    "from": "CHN",
    "to": "NZL",
    "value": 7.439838390999999
  },
  {
    "from": "CHN",
    "to": "OMN",
    "value": 3.0795734730000004
  },
  {
    "from": "CHN",
    "to": "PAK",
    "value": 14.679170563
  },
  {
    "from": "CHN",
    "to": "PAN",
    "value": 8.800493875
  },
  {
    "from": "CHN",
    "to": "PER",
    "value": 9.893262961
  },
  {
    "from": "CHN",
    "to": "PHL",
    "value": 34.8028565
  },
  {
    "from": "CHN",
    "to": "PNG",
    "value": 0.922385904
  },
  {
    "from": "CHN",
    "to": "POL",
    "value": 31.711467125
  },
  {
    "from": "CHN",
    "to": "PRK",
    "value": 0.490976725
  },
  {
    "from": "CHN",
    "to": "PRT",
    "value": 3.907946633
  },
  {
    "from": "CHN",
    "to": "PRY",
    "value": 2.853684609
  },
  {
    "from": "CHN",
    "to": "PSE",
    "value": 0.194567973
  },
  {
    "from": "CHN",
    "to": "PYF",
    "value": 0.19302415599999997
  },
  {
    "from": "CHN",
    "to": "QAT",
    "value": 3.335234895
  },
  {
    "from": "CHN",
    "to": "ROU",
    "value": 5.7709764859999995
  },
  {
    "from": "CHN",
    "to": "RUS",
    "value": 50.06412575
  },
  {
    "from": "CHN",
    "to": "RWA",
    "value": 0.282172691
  },
  {
    "from": "CHN",
    "to": "SAU",
    "value": 31.601128359
  },
  {
    "from": "CHN",
    "to": "SDN",
    "value": 2.511440739
  },
  {
    "from": "CHN",
    "to": "SEN",
    "value": 2.271321759
  },
  {
    "from": "CHN",
    "to": "SGP",
    "value": 54.2326565
  },
  {
    "from": "CHN",
    "to": "SLB",
    "value": 0.116543383
  },
  {
    "from": "CHN",
    "to": "SLE",
    "value": 0.371120253
  },
  {
    "from": "CHN",
    "to": "SLV",
    "value": 1.373041385
  },
  {
    "from": "CHN",
    "to": "SOM",
    "value": 0.892617104
  },
  {
    "from": "CHN",
    "to": "SRB",
    "value": 2.228685928
  },
  {
    "from": "CHN",
    "to": "SSD",
    "value": 0.15594702400000002
  },
  {
    "from": "CHN",
    "to": "SUR",
    "value": 0.221179258
  },
  {
    "from": "CHN",
    "to": "SVK",
    "value": 4.272640601
  },
  {
    "from": "CHN",
    "to": "SVN",
    "value": 3.394683332
  },
  {
    "from": "CHN",
    "to": "SWE",
    "value": 9.007026539
  },
  {
    "from": "CHN",
    "to": "SWZ",
    "value": 0.120973641
  },
  {
    "from": "CHN",
    "to": "SYR",
    "value": 0.833529193
  },
  {
    "from": "CHN",
    "to": "TCD",
    "value": 0.29782763900000003
  },
  {
    "from": "CHN",
    "to": "TGO",
    "value": 2.249848046
  },
  {
    "from": "CHN",
    "to": "THA",
    "value": 50.995090188
  },
  {
    "from": "CHN",
    "to": "TJK",
    "value": 0.99449677
  },
  {
    "from": "CHN",
    "to": "TKM",
    "value": 0.44464655200000003
  },
  {
    "from": "CHN",
    "to": "TLS",
    "value": 0.19039276800000002
  },
  {
    "from": "CHN",
    "to": "TTO",
    "value": 0.339948566
  },
  {
    "from": "CHN",
    "to": "TUN",
    "value": 1.426208288
  },
  {
    "from": "CHN",
    "to": "TUR",
    "value": 22.248284781
  },
  {
    "from": "CHN",
    "to": "TWN",
    "value": 61.204342188
  },
  {
    "from": "CHN",
    "to": "TZA",
    "value": 4.173699523
  },
  {
    "from": "CHN",
    "to": "UGA",
    "value": 1.205936328
  },
  {
    "from": "CHN",
    "to": "UKR",
    "value": 7.567770734
  },
  {
    "from": "CHN",
    "to": "URY",
    "value": 1.583861183
  },
  {
    "from": "CHN",
    "to": "USA",
    "value": 437.922023875
  },
  {
    "from": "CHN",
    "to": "UZB",
    "value": 4.883217129
  },
  {
    "from": "CHN",
    "to": "VEN",
    "value": 1.518615928
  },
  {
    "from": "CHN",
    "to": "VNM",
    "value": 104.066246875
  },
  {
    "from": "CHN",
    "to": "YEM",
    "value": 2.8811156110000002
  },
  {
    "from": "CHN",
    "to": "ZAF",
    "value": 14.768762734
  },
  {
    "from": "CHN",
    "to": "ZMB",
    "value": 0.914302567
  },
  {
    "from": "CHN",
    "to": "ZWE",
    "value": 0.5541732149999999
  },
  {
    "from": "CIV",
    "to": "AUS",
    "value": 0.138678156
  },
  {
    "from": "CIV",
    "to": "BEL",
    "value": 0.220778832
  },
  {
    "from": "CIV",
    "to": "BFA",
    "value": 0.3306295
  },
  {
    "from": "CIV",
    "to": "CAN",
    "value": 0.236600953
  },
  {
    "from": "CIV",
    "to": "CHE",
    "value": 0.872241909
  },
  {
    "from": "CIV",
    "to": "CHN",
    "value": 0.5193913769999999
  },
  {
    "from": "CIV",
    "to": "DEU",
    "value": 0.40815475
  },
  {
    "from": "CIV",
    "to": "ESP",
    "value": 0.376378859
  },
  {
    "from": "CIV",
    "to": "FRA",
    "value": 0.825583016
  },
  {
    "from": "CIV",
    "to": "GBR",
    "value": 0.387199969
  },
  {
    "from": "CIV",
    "to": "IDN",
    "value": 0.14416121799999998
  },
  {
    "from": "CIV",
    "to": "IND",
    "value": 0.244818914
  },
  {
    "from": "CIV",
    "to": "ITA",
    "value": 0.281182758
  },
  {
    "from": "CIV",
    "to": "MYS",
    "value": 0.7465763590000001
  },
  {
    "from": "CIV",
    "to": "NER",
    "value": 0.102567032
  },
  {
    "from": "CIV",
    "to": "NLD",
    "value": 1.3352160309999999
  },
  {
    "from": "CIV",
    "to": "POL",
    "value": 0.16451818799999998
  },
  {
    "from": "CIV",
    "to": "RUS",
    "value": 0.220185891
  },
  {
    "from": "CIV",
    "to": "TUR",
    "value": 0.30866807799999996
  },
  {
    "from": "CIV",
    "to": "USA",
    "value": 0.869520813
  },
  {
    "from": "CIV",
    "to": "VNM",
    "value": 0.6169624340000001
  },
  {
    "from": "CMR",
    "to": "ARE",
    "value": 0.16373529
  },
  {
    "from": "CMR",
    "to": "CHN",
    "value": 0.666553227
  },
  {
    "from": "CMR",
    "to": "DEU",
    "value": 0.119100605
  },
  {
    "from": "CMR",
    "to": "ESP",
    "value": 0.202946242
  },
  {
    "from": "CMR",
    "to": "FRA",
    "value": 0.22326259899999998
  },
  {
    "from": "CMR",
    "to": "IND",
    "value": 0.31566612800000005
  },
  {
    "from": "CMR",
    "to": "ITA",
    "value": 0.248039227
  },
  {
    "from": "CMR",
    "to": "MYS",
    "value": 0.109887814
  },
  {
    "from": "CMR",
    "to": "NLD",
    "value": 0.578595525
  },
  {
    "from": "CMR",
    "to": "USA",
    "value": 0.403304625
  },
  {
    "from": "CMR",
    "to": "VNM",
    "value": 0.13574692600000002
  },
  {
    "from": "COD",
    "to": "ARE",
    "value": 1.143219844
  },
  {
    "from": "COD",
    "to": "BEL",
    "value": 0.10718572900000001
  },
  {
    "from": "COD",
    "to": "CAN",
    "value": 0.11175634699999999
  },
  {
    "from": "COD",
    "to": "CHE",
    "value": 0.8034917709999999
  },
  {
    "from": "COD",
    "to": "CHN",
    "value": 8.583239156
  },
  {
    "from": "COD",
    "to": "ESP",
    "value": 0.22495501999999998
  },
  {
    "from": "COD",
    "to": "HKG",
    "value": 0.147592779
  },
  {
    "from": "COD",
    "to": "ITA",
    "value": 0.28008495299999997
  },
  {
    "from": "COD",
    "to": "KOR",
    "value": 0.44181268900000004
  },
  {
    "from": "COD",
    "to": "MOZ",
    "value": 0.681085483
  },
  {
    "from": "COD",
    "to": "NAM",
    "value": 0.373874546
  },
  {
    "from": "COD",
    "to": "PRT",
    "value": 0.100652593
  },
  {
    "from": "COD",
    "to": "SAU",
    "value": 0.566560103
  },
  {
    "from": "COD",
    "to": "SGP",
    "value": 1.058607512
  },
  {
    "from": "COD",
    "to": "THA",
    "value": 0.144438328
  },
  {
    "from": "COD",
    "to": "TZA",
    "value": 1.667739605
  },
  {
    "from": "COD",
    "to": "VNM",
    "value": 0.23241989999999998
  },
  {
    "from": "COD",
    "to": "ZAF",
    "value": 1.0875967379999998
  },
  {
    "from": "COD",
    "to": "ZMB",
    "value": 0.374086438
  },
  {
    "from": "COG",
    "to": "ARE",
    "value": 1.539652736
  },
  {
    "from": "COG",
    "to": "CHN",
    "value": 3.009020969
  },
  {
    "from": "COG",
    "to": "ESP",
    "value": 0.567765063
  },
  {
    "from": "COG",
    "to": "GAB",
    "value": 0.226349393
  },
  {
    "from": "COG",
    "to": "GBR",
    "value": 0.124416861
  },
  {
    "from": "COG",
    "to": "GRC",
    "value": 0.202925619
  },
  {
    "from": "COG",
    "to": "IND",
    "value": 0.230845581
  },
  {
    "from": "COG",
    "to": "ITA",
    "value": 0.265629492
  },
  {
    "from": "COG",
    "to": "SGP",
    "value": 0.133044111
  },
  {
    "from": "COG",
    "to": "THA",
    "value": 0.20411896799999998
  },
  {
    "from": "COG",
    "to": "USA",
    "value": 0.131514152
  },
  {
    "from": "COG",
    "to": "VNM",
    "value": 0.342631461
  },
  {
    "from": "COL",
    "to": "ARE",
    "value": 0.194572778
  },
  {
    "from": "COL",
    "to": "ARG",
    "value": 0.22041443900000002
  },
  {
    "from": "COL",
    "to": "AUS",
    "value": 0.159944691
  },
  {
    "from": "COL",
    "to": "BEL",
    "value": 0.421313734
  },
  {
    "from": "COL",
    "to": "BHS",
    "value": 0.172220411
  },
  {
    "from": "COL",
    "to": "BOL",
    "value": 0.10981455999999999
  },
  {
    "from": "COL",
    "to": "BRA",
    "value": 1.284107031
  },
  {
    "from": "COL",
    "to": "CAN",
    "value": 0.465414313
  },
  {
    "from": "COL",
    "to": "CHE",
    "value": 0.155841274
  },
  {
    "from": "COL",
    "to": "CHL",
    "value": 0.972567156
  },
  {
    "from": "COL",
    "to": "CHN",
    "value": 2.844094688
  },
  {
    "from": "COL",
    "to": "CRI",
    "value": 0.227419194
  },
  {
    "from": "COL",
    "to": "DEU",
    "value": 0.577148797
  },
  {
    "from": "COL",
    "to": "DOM",
    "value": 0.288227609
  },
  {
    "from": "COL",
    "to": "ECU",
    "value": 1.508251281
  },
  {
    "from": "COL",
    "to": "ESP",
    "value": 0.5276865629999999
  },
  {
    "from": "COL",
    "to": "FRA",
    "value": 0.181274461
  },
  {
    "from": "COL",
    "to": "GBR",
    "value": 0.402344961
  },
  {
    "from": "COL",
    "to": "GTM",
    "value": 0.336288813
  },
  {
    "from": "COL",
    "to": "HKG",
    "value": 0.201350303
  },
  {
    "from": "COL",
    "to": "IND",
    "value": 0.961656289
  },
  {
    "from": "COL",
    "to": "ISR",
    "value": 0.307872055
  },
  {
    "from": "COL",
    "to": "ITA",
    "value": 0.9684945699999999
  },
  {
    "from": "COL",
    "to": "JAM",
    "value": 0.12916432
  },
  {
    "from": "COL",
    "to": "JPN",
    "value": 0.411701211
  },
  {
    "from": "COL",
    "to": "KOR",
    "value": 0.5847475080000001
  },
  {
    "from": "COL",
    "to": "LCA",
    "value": 0.265667983
  },
  {
    "from": "COL",
    "to": "MEX",
    "value": 1.175766063
  },
  {
    "from": "COL",
    "to": "MYS",
    "value": 0.10409641800000001
  },
  {
    "from": "COL",
    "to": "NLD",
    "value": 0.8341094379999999
  },
  {
    "from": "COL",
    "to": "PAN",
    "value": 1.428702781
  },
  {
    "from": "COL",
    "to": "PER",
    "value": 0.883345605
  },
  {
    "from": "COL",
    "to": "POL",
    "value": 0.13379182
  },
  {
    "from": "COL",
    "to": "RUS",
    "value": 0.110139648
  },
  {
    "from": "COL",
    "to": "SLV",
    "value": 0.11079201200000001
  },
  {
    "from": "COL",
    "to": "TUR",
    "value": 0.918775836
  },
  {
    "from": "COL",
    "to": "USA",
    "value": 9.552717
  },
  {
    "from": "COL",
    "to": "VEN",
    "value": 0.19540690100000002
  },
  {
    "from": "CRI",
    "to": "BEL",
    "value": 0.576519914
  },
  {
    "from": "CRI",
    "to": "CAN",
    "value": 0.16511939
  },
  {
    "from": "CRI",
    "to": "CHN",
    "value": 0.287237526
  },
  {
    "from": "CRI",
    "to": "CZE",
    "value": 0.218587155
  },
  {
    "from": "CRI",
    "to": "DEU",
    "value": 0.210907568
  },
  {
    "from": "CRI",
    "to": "DOM",
    "value": 0.241021033
  },
  {
    "from": "CRI",
    "to": "ESP",
    "value": 0.21618269699999998
  },
  {
    "from": "CRI",
    "to": "GBR",
    "value": 0.25862416
  },
  {
    "from": "CRI",
    "to": "GTM",
    "value": 0.632452913
  },
  {
    "from": "CRI",
    "to": "HND",
    "value": 0.371708412
  },
  {
    "from": "CRI",
    "to": "ITA",
    "value": 0.181062405
  },
  {
    "from": "CRI",
    "to": "JPN",
    "value": 0.299582711
  },
  {
    "from": "CRI",
    "to": "KOR",
    "value": 0.118050859
  },
  {
    "from": "CRI",
    "to": "MEX",
    "value": 0.619925353
  },
  {
    "from": "CRI",
    "to": "NIC",
    "value": 0.462385603
  },
  {
    "from": "CRI",
    "to": "NLD",
    "value": 1.329556629
  },
  {
    "from": "CRI",
    "to": "PAN",
    "value": 0.485340938
  },
  {
    "from": "CRI",
    "to": "SLV",
    "value": 0.318281851
  },
  {
    "from": "CRI",
    "to": "USA",
    "value": 5.183516781000001
  },
  {
    "from": "CUB",
    "to": "CHN",
    "value": 0.44221095299999996
  },
  {
    "from": "CUB",
    "to": "ESP",
    "value": 0.108492508
  },
  {
    "from": "CYM",
    "to": "CYP",
    "value": 0.253289047
  },
  {
    "from": "CYM",
    "to": "NLD",
    "value": 1.302435638
  },
  {
    "from": "CYM",
    "to": "SYC",
    "value": 0.110683852
  },
  {
    "from": "CYP",
    "to": "CHN",
    "value": 0.10302182700000001
  },
  {
    "from": "CYP",
    "to": "DEU",
    "value": 0.116077713
  },
  {
    "from": "CYP",
    "to": "ESP",
    "value": 0.148344891
  },
  {
    "from": "CYP",
    "to": "FRA",
    "value": 0.175357547
  },
  {
    "from": "CYP",
    "to": "GBR",
    "value": 0.248173515
  },
  {
    "from": "CYP",
    "to": "GRC",
    "value": 0.3796605
  },
  {
    "from": "CYP",
    "to": "ISR",
    "value": 0.224906315
  },
  {
    "from": "CYP",
    "to": "LBN",
    "value": 0.109304875
  },
  {
    "from": "CYP",
    "to": "LBR",
    "value": 0.232787391
  },
  {
    "from": "CYP",
    "to": "LBY",
    "value": 0.18563413699999998
  },
  {
    "from": "CYP",
    "to": "MHL",
    "value": 0.178003688
  },
  {
    "from": "CYP",
    "to": "NLD",
    "value": 0.228396676
  },
  {
    "from": "CYP",
    "to": "POL",
    "value": 0.15156657999999998
  },
  {
    "from": "CZE",
    "to": "ARE",
    "value": 0.6057199649999999
  },
  {
    "from": "CZE",
    "to": "AUS",
    "value": 0.50603862
  },
  {
    "from": "CZE",
    "to": "AUT",
    "value": 7.724282438
  },
  {
    "from": "CZE",
    "to": "BEL",
    "value": 4.019858418
  },
  {
    "from": "CZE",
    "to": "BGR",
    "value": 1.0103741019999999
  },
  {
    "from": "CZE",
    "to": "BIH",
    "value": 0.16426400200000002
  },
  {
    "from": "CZE",
    "to": "BLR",
    "value": 0.317532243
  },
  {
    "from": "CZE",
    "to": "BRA",
    "value": 0.376015788
  },
  {
    "from": "CZE",
    "to": "CAN",
    "value": 0.331807454
  },
  {
    "from": "CZE",
    "to": "CHE",
    "value": 2.8588727969999996
  },
  {
    "from": "CZE",
    "to": "CHN",
    "value": 2.6837670940000002
  },
  {
    "from": "CZE",
    "to": "DEU",
    "value": 60.851390625
  },
  {
    "from": "CZE",
    "to": "DNK",
    "value": 2.037402056
  },
  {
    "from": "CZE",
    "to": "EGY",
    "value": 0.446608917
  },
  {
    "from": "CZE",
    "to": "ESP",
    "value": 4.638930985999999
  },
  {
    "from": "CZE",
    "to": "EST",
    "value": 0.357275559
  },
  {
    "from": "CZE",
    "to": "FIN",
    "value": 1.005729828
  },
  {
    "from": "CZE",
    "to": "FRA",
    "value": 8.890921195
  },
  {
    "from": "CZE",
    "to": "GBR",
    "value": 7.534615836
  },
  {
    "from": "CZE",
    "to": "GRC",
    "value": 0.496314147
  },
  {
    "from": "CZE",
    "to": "HKG",
    "value": 0.406647776
  },
  {
    "from": "CZE",
    "to": "HRV",
    "value": 0.7014381409999999
  },
  {
    "from": "CZE",
    "to": "HUN",
    "value": 6.130419516
  },
  {
    "from": "CZE",
    "to": "IDN",
    "value": 0.327584412
  },
  {
    "from": "CZE",
    "to": "IND",
    "value": 0.545322425
  },
  {
    "from": "CZE",
    "to": "IRL",
    "value": 0.9361723959999999
  },
  {
    "from": "CZE",
    "to": "ISR",
    "value": 0.811812174
  },
  {
    "from": "CZE",
    "to": "ITA",
    "value": 7.506197438
  },
  {
    "from": "CZE",
    "to": "JPN",
    "value": 1.262617063
  },
  {
    "from": "CZE",
    "to": "KAZ",
    "value": 0.40477458
  },
  {
    "from": "CZE",
    "to": "KOR",
    "value": 0.635687146
  },
  {
    "from": "CZE",
    "to": "LTU",
    "value": 0.7941033630000001
  },
  {
    "from": "CZE",
    "to": "LUX",
    "value": 0.325042211
  },
  {
    "from": "CZE",
    "to": "LVA",
    "value": 0.302293377
  },
  {
    "from": "CZE",
    "to": "MAR",
    "value": 0.33853306
  },
  {
    "from": "CZE",
    "to": "MDA",
    "value": 0.105204857
  },
  {
    "from": "CZE",
    "to": "MEX",
    "value": 1.2616438319999999
  },
  {
    "from": "CZE",
    "to": "MKD",
    "value": 0.128220542
  },
  {
    "from": "CZE",
    "to": "MYS",
    "value": 0.22031961300000003
  },
  {
    "from": "CZE",
    "to": "NGA",
    "value": 0.22001453899999998
  },
  {
    "from": "CZE",
    "to": "NLD",
    "value": 7.744890461
  },
  {
    "from": "CZE",
    "to": "NOR",
    "value": 0.8376439499999999
  },
  {
    "from": "CZE",
    "to": "NZL",
    "value": 0.101766083
  },
  {
    "from": "CZE",
    "to": "PHL",
    "value": 0.147900163
  },
  {
    "from": "CZE",
    "to": "POL",
    "value": 11.709067312999998
  },
  {
    "from": "CZE",
    "to": "PRT",
    "value": 0.60405655
  },
  {
    "from": "CZE",
    "to": "QAT",
    "value": 0.144651948
  },
  {
    "from": "CZE",
    "to": "ROU",
    "value": 3.026027766
  },
  {
    "from": "CZE",
    "to": "RUS",
    "value": 4.203297977
  },
  {
    "from": "CZE",
    "to": "SAU",
    "value": 0.5517892600000001
  },
  {
    "from": "CZE",
    "to": "SGP",
    "value": 0.456820131
  },
  {
    "from": "CZE",
    "to": "SRB",
    "value": 0.7210035
  },
  {
    "from": "CZE",
    "to": "SVK",
    "value": 14.278365625
  },
  {
    "from": "CZE",
    "to": "SVN",
    "value": 0.973566449
  },
  {
    "from": "CZE",
    "to": "SWE",
    "value": 2.996995363
  },
  {
    "from": "CZE",
    "to": "THA",
    "value": 0.174228456
  },
  {
    "from": "CZE",
    "to": "TUN",
    "value": 0.15666762
  },
  {
    "from": "CZE",
    "to": "TUR",
    "value": 2.395232469
  },
  {
    "from": "CZE",
    "to": "TWN",
    "value": 0.3038112
  },
  {
    "from": "CZE",
    "to": "UKR",
    "value": 1.375895014
  },
  {
    "from": "CZE",
    "to": "USA",
    "value": 4.509659328
  },
  {
    "from": "CZE",
    "to": "VNM",
    "value": 0.10346242900000001
  },
  {
    "from": "CZE",
    "to": "ZAF",
    "value": 0.518415436
  },
  {
    "from": "DEU",
    "to": "AGO",
    "value": 0.137871487
  },
  {
    "from": "DEU",
    "to": "ALB",
    "value": 0.35402899200000004
  },
  {
    "from": "DEU",
    "to": "ARE",
    "value": 7.8159641330000005
  },
  {
    "from": "DEU",
    "to": "ARG",
    "value": 2.140870454
  },
  {
    "from": "DEU",
    "to": "ARM",
    "value": 0.231756414
  },
  {
    "from": "DEU",
    "to": "AUS",
    "value": 9.676479254
  },
  {
    "from": "DEU",
    "to": "AUT",
    "value": 64.4776975
  },
  {
    "from": "DEU",
    "to": "AZE",
    "value": 0.473616904
  },
  {
    "from": "DEU",
    "to": "BEL",
    "value": 47.7190355
  },
  {
    "from": "DEU",
    "to": "BFA",
    "value": 0.10144715300000001
  },
  {
    "from": "DEU",
    "to": "BGD",
    "value": 0.579107032
  },
  {
    "from": "DEU",
    "to": "BGR",
    "value": 4.001525723
  },
  {
    "from": "DEU",
    "to": "BHS",
    "value": 0.598775059
  },
  {
    "from": "DEU",
    "to": "BIH",
    "value": 0.988688407
  },
  {
    "from": "DEU",
    "to": "BLR",
    "value": 1.608722883
  },
  {
    "from": "DEU",
    "to": "BOL",
    "value": 0.129291563
  },
  {
    "from": "DEU",
    "to": "BRA",
    "value": 9.747268266
  },
  {
    "from": "DEU",
    "to": "CAN",
    "value": 10.866896766
  },
  {
    "from": "DEU",
    "to": "CHE",
    "value": 62.77952
  },
  {
    "from": "DEU",
    "to": "CHL",
    "value": 2.279696531
  },
  {
    "from": "DEU",
    "to": "CHN",
    "value": 106.16577875
  },
  {
    "from": "DEU",
    "to": "CIV",
    "value": 0.265581981
  },
  {
    "from": "DEU",
    "to": "CMR",
    "value": 0.122061084
  },
  {
    "from": "DEU",
    "to": "COD",
    "value": 0.136294143
  },
  {
    "from": "DEU",
    "to": "COL",
    "value": 1.5450875759999998
  },
  {
    "from": "DEU",
    "to": "CRI",
    "value": 0.253389319
  },
  {
    "from": "DEU",
    "to": "CUB",
    "value": 0.161378373
  },
  {
    "from": "DEU",
    "to": "CYM",
    "value": 0.265714516
  },
  {
    "from": "DEU",
    "to": "CYP",
    "value": 0.85509924
  },
  {
    "from": "DEU",
    "to": "CZE",
    "value": 42.52312075
  },
  {
    "from": "DEU",
    "to": "DNK",
    "value": 20.755096563000002
  },
  {
    "from": "DEU",
    "to": "DOM",
    "value": 0.306819377
  },
  {
    "from": "DEU",
    "to": "DZA",
    "value": 1.78403275
  },
  {
    "from": "DEU",
    "to": "ECU",
    "value": 0.477644721
  },
  {
    "from": "DEU",
    "to": "EGY",
    "value": 3.748727262
  },
  {
    "from": "DEU",
    "to": "ESP",
    "value": 41.387285188
  },
  {
    "from": "DEU",
    "to": "EST",
    "value": 2.039079244
  },
  {
    "from": "DEU",
    "to": "ETH",
    "value": 0.290419934
  },
  {
    "from": "DEU",
    "to": "FIN",
    "value": 11.066059969000001
  },
  {
    "from": "DEU",
    "to": "FRA",
    "value": 100.98166175
  },
  {
    "from": "DEU",
    "to": "GBR",
    "value": 74.472863
  },
  {
    "from": "DEU",
    "to": "GEO",
    "value": 0.402946119
  },
  {
    "from": "DEU",
    "to": "GHA",
    "value": 0.2939753
  },
  {
    "from": "DEU",
    "to": "GIN",
    "value": 0.132310395
  },
  {
    "from": "DEU",
    "to": "GRC",
    "value": 6.717185633000001
  },
  {
    "from": "DEU",
    "to": "GTM",
    "value": 0.29430764000000004
  },
  {
    "from": "DEU",
    "to": "HKG",
    "value": 6.231018734
  },
  {
    "from": "DEU",
    "to": "HND",
    "value": 0.106101688
  },
  {
    "from": "DEU",
    "to": "HRV",
    "value": 3.822721816
  },
  {
    "from": "DEU",
    "to": "HUN",
    "value": 26.969856188
  },
  {
    "from": "DEU",
    "to": "IDN",
    "value": 2.539866766
  },
  {
    "from": "DEU",
    "to": "IND",
    "value": 12.14451925
  },
  {
    "from": "DEU",
    "to": "IRL",
    "value": 8.43660925
  },
  {
    "from": "DEU",
    "to": "IRN",
    "value": 1.6849338440000001
  },
  {
    "from": "DEU",
    "to": "IRQ",
    "value": 1.037517658
  },
  {
    "from": "DEU",
    "to": "ISL",
    "value": 0.48964816499999997
  },
  {
    "from": "DEU",
    "to": "ISR",
    "value": 5.207698777
  },
  {
    "from": "DEU",
    "to": "ITA",
    "value": 67.40748475
  },
  {
    "from": "DEU",
    "to": "JOR",
    "value": 0.740404004
  },
  {
    "from": "DEU",
    "to": "JPN",
    "value": 19.732207656
  },
  {
    "from": "DEU",
    "to": "KAZ",
    "value": 1.803021895
  },
  {
    "from": "DEU",
    "to": "KEN",
    "value": 0.324095277
  },
  {
    "from": "DEU",
    "to": "KHM",
    "value": 0.185860587
  },
  {
    "from": "DEU",
    "to": "KOR",
    "value": 19.989595188000003
  },
  {
    "from": "DEU",
    "to": "KWT",
    "value": 1.201071465
  },
  {
    "from": "DEU",
    "to": "LBN",
    "value": 0.8940324470000001
  },
  {
    "from": "DEU",
    "to": "LBR",
    "value": 0.31973304999999996
  },
  {
    "from": "DEU",
    "to": "LBY",
    "value": 0.407282671
  },
  {
    "from": "DEU",
    "to": "LKA",
    "value": 0.291286721
  },
  {
    "from": "DEU",
    "to": "LTU",
    "value": 3.959519789
  },
  {
    "from": "DEU",
    "to": "LUX",
    "value": 5.864879813
  },
  {
    "from": "DEU",
    "to": "LVA",
    "value": 1.677963445
  },
  {
    "from": "DEU",
    "to": "MAC",
    "value": 0.159813028
  },
  {
    "from": "DEU",
    "to": "MAR",
    "value": 2.269834828
  },
  {
    "from": "DEU",
    "to": "MDA",
    "value": 0.428484829
  },
  {
    "from": "DEU",
    "to": "MEX",
    "value": 13.033772405999999
  },
  {
    "from": "DEU",
    "to": "MHL",
    "value": 1.035191125
  },
  {
    "from": "DEU",
    "to": "MKD",
    "value": 0.96890264
  },
  {
    "from": "DEU",
    "to": "MLI",
    "value": 0.109028068
  },
  {
    "from": "DEU",
    "to": "MLT",
    "value": 0.514811049
  },
  {
    "from": "DEU",
    "to": "MMR",
    "value": 0.182215746
  },
  {
    "from": "DEU",
    "to": "MNE",
    "value": 0.141378069
  },
  {
    "from": "DEU",
    "to": "MNG",
    "value": 0.188426803
  },
  {
    "from": "DEU",
    "to": "MUS",
    "value": 0.129970745
  },
  {
    "from": "DEU",
    "to": "MYS",
    "value": 5.36348975
  },
  {
    "from": "DEU",
    "to": "NGA",
    "value": 1.36581125
  },
  {
    "from": "DEU",
    "to": "NLD",
    "value": 84.818831
  },
  {
    "from": "DEU",
    "to": "NOR",
    "value": 9.675028406
  },
  {
    "from": "DEU",
    "to": "NZL",
    "value": 1.418746121
  },
  {
    "from": "DEU",
    "to": "OMN",
    "value": 0.85794901
  },
  {
    "from": "DEU",
    "to": "PAK",
    "value": 1.236484031
  },
  {
    "from": "DEU",
    "to": "PAN",
    "value": 0.429117441
  },
  {
    "from": "DEU",
    "to": "PER",
    "value": 0.898289966
  },
  {
    "from": "DEU",
    "to": "PHL",
    "value": 2.2627701129999997
  },
  {
    "from": "DEU",
    "to": "POL",
    "value": 68.1052785
  },
  {
    "from": "DEU",
    "to": "PRT",
    "value": 10.060092210999999
  },
  {
    "from": "DEU",
    "to": "PRY",
    "value": 0.199505576
  },
  {
    "from": "DEU",
    "to": "PSE",
    "value": 0.113310697
  },
  {
    "from": "DEU",
    "to": "QAT",
    "value": 1.794413275
  },
  {
    "from": "DEU",
    "to": "ROU",
    "value": 17.872232359
  },
  {
    "from": "DEU",
    "to": "RUS",
    "value": 26.291720063
  },
  {
    "from": "DEU",
    "to": "SAU",
    "value": 6.701979703
  },
  {
    "from": "DEU",
    "to": "SDN",
    "value": 0.185039406
  },
  {
    "from": "DEU",
    "to": "SEN",
    "value": 0.197609455
  },
  {
    "from": "DEU",
    "to": "SGP",
    "value": 6.842145286999999
  },
  {
    "from": "DEU",
    "to": "SLV",
    "value": 0.149939029
  },
  {
    "from": "DEU",
    "to": "SRB",
    "value": 3.648898301
  },
  {
    "from": "DEU",
    "to": "SVK",
    "value": 14.714134281
  },
  {
    "from": "DEU",
    "to": "SVN",
    "value": 5.41761075
  },
  {
    "from": "DEU",
    "to": "SWE",
    "value": 25.24005775
  },
  {
    "from": "DEU",
    "to": "SYC",
    "value": 0.114251871
  },
  {
    "from": "DEU",
    "to": "THA",
    "value": 4.710505977
  },
  {
    "from": "DEU",
    "to": "TKM",
    "value": 0.193298348
  },
  {
    "from": "DEU",
    "to": "TTO",
    "value": 0.11377507099999999
  },
  {
    "from": "DEU",
    "to": "TUN",
    "value": 1.4049916880000002
  },
  {
    "from": "DEU",
    "to": "TUR",
    "value": 24.074086813
  },
  {
    "from": "DEU",
    "to": "TWN",
    "value": 9.447888133
  },
  {
    "from": "DEU",
    "to": "TZA",
    "value": 0.178101932
  },
  {
    "from": "DEU",
    "to": "UGA",
    "value": 0.162917002
  },
  {
    "from": "DEU",
    "to": "UKR",
    "value": 5.2766315
  },
  {
    "from": "DEU",
    "to": "URY",
    "value": 0.274969682
  },
  {
    "from": "DEU",
    "to": "USA",
    "value": 115.524728875
  },
  {
    "from": "DEU",
    "to": "UZB",
    "value": 0.70576265
  },
  {
    "from": "DEU",
    "to": "VNM",
    "value": 3.399319813
  },
  {
    "from": "DEU",
    "to": "YEM",
    "value": 0.103870992
  },
  {
    "from": "DEU",
    "to": "ZAF",
    "value": 7.108636625
  },
  {
    "from": "DNK",
    "to": "ARE",
    "value": 0.572222566
  },
  {
    "from": "DNK",
    "to": "ARG",
    "value": 0.15754399600000002
  },
  {
    "from": "DNK",
    "to": "AUS",
    "value": 0.931614495
  },
  {
    "from": "DNK",
    "to": "AUT",
    "value": 0.728879574
  },
  {
    "from": "DNK",
    "to": "BEL",
    "value": 1.836937828
  },
  {
    "from": "DNK",
    "to": "BGR",
    "value": 0.17170913399999999
  },
  {
    "from": "DNK",
    "to": "BRA",
    "value": 0.720379532
  },
  {
    "from": "DNK",
    "to": "CAN",
    "value": 0.951277398
  },
  {
    "from": "DNK",
    "to": "CHE",
    "value": 1.044339201
  },
  {
    "from": "DNK",
    "to": "CHL",
    "value": 0.184685646
  },
  {
    "from": "DNK",
    "to": "CHN",
    "value": 5.816968109
  },
  {
    "from": "DNK",
    "to": "COL",
    "value": 0.121735337
  },
  {
    "from": "DNK",
    "to": "CYP",
    "value": 0.13271839900000001
  },
  {
    "from": "DNK",
    "to": "CZE",
    "value": 0.940592848
  },
  {
    "from": "DNK",
    "to": "DEU",
    "value": 13.7177645
  },
  {
    "from": "DNK",
    "to": "EGY",
    "value": 0.245280829
  },
  {
    "from": "DNK",
    "to": "ESP",
    "value": 2.139268469
  },
  {
    "from": "DNK",
    "to": "EST",
    "value": 0.258059321
  },
  {
    "from": "DNK",
    "to": "FIN",
    "value": 1.896800047
  },
  {
    "from": "DNK",
    "to": "FRA",
    "value": 4.076033625
  },
  {
    "from": "DNK",
    "to": "GBR",
    "value": 5.841484468999999
  },
  {
    "from": "DNK",
    "to": "GRC",
    "value": 0.517061599
  },
  {
    "from": "DNK",
    "to": "GRL",
    "value": 0.548121567
  },
  {
    "from": "DNK",
    "to": "HKG",
    "value": 0.38631781
  },
  {
    "from": "DNK",
    "to": "HRV",
    "value": 0.192842182
  },
  {
    "from": "DNK",
    "to": "HUN",
    "value": 0.641728854
  },
  {
    "from": "DNK",
    "to": "IDN",
    "value": 0.153478918
  },
  {
    "from": "DNK",
    "to": "IND",
    "value": 0.567782813
  },
  {
    "from": "DNK",
    "to": "IRL",
    "value": 0.780551766
  },
  {
    "from": "DNK",
    "to": "ISL",
    "value": 0.564178613
  },
  {
    "from": "DNK",
    "to": "ISR",
    "value": 0.30407576799999997
  },
  {
    "from": "DNK",
    "to": "ITA",
    "value": 2.4567810860000003
  },
  {
    "from": "DNK",
    "to": "JPN",
    "value": 2.257086813
  },
  {
    "from": "DNK",
    "to": "KHM",
    "value": 0.135025111
  },
  {
    "from": "DNK",
    "to": "KOR",
    "value": 0.930832043
  },
  {
    "from": "DNK",
    "to": "KWT",
    "value": 0.17254461
  },
  {
    "from": "DNK",
    "to": "LTU",
    "value": 0.517013215
  },
  {
    "from": "DNK",
    "to": "LUX",
    "value": 0.118667485
  },
  {
    "from": "DNK",
    "to": "LVA",
    "value": 0.388638887
  },
  {
    "from": "DNK",
    "to": "MAR",
    "value": 0.179346363
  },
  {
    "from": "DNK",
    "to": "MEX",
    "value": 0.369524892
  },
  {
    "from": "DNK",
    "to": "MYS",
    "value": 0.278125342
  },
  {
    "from": "DNK",
    "to": "NGA",
    "value": 0.258278346
  },
  {
    "from": "DNK",
    "to": "NLD",
    "value": 6.234029063
  },
  {
    "from": "DNK",
    "to": "NOR",
    "value": 5.729598156000001
  },
  {
    "from": "DNK",
    "to": "NZL",
    "value": 0.20623085500000002
  },
  {
    "from": "DNK",
    "to": "OMN",
    "value": 0.122417289
  },
  {
    "from": "DNK",
    "to": "PHL",
    "value": 0.186182269
  },
  {
    "from": "DNK",
    "to": "POL",
    "value": 3.815423063
  },
  {
    "from": "DNK",
    "to": "PRT",
    "value": 0.46974472700000003
  },
  {
    "from": "DNK",
    "to": "QAT",
    "value": 0.14894802199999999
  },
  {
    "from": "DNK",
    "to": "ROU",
    "value": 0.461074092
  },
  {
    "from": "DNK",
    "to": "RUS",
    "value": 1.337158307
  },
  {
    "from": "DNK",
    "to": "SAU",
    "value": 0.925122453
  },
  {
    "from": "DNK",
    "to": "SGP",
    "value": 0.631042684
  },
  {
    "from": "DNK",
    "to": "SRB",
    "value": 0.18502622200000002
  },
  {
    "from": "DNK",
    "to": "SVK",
    "value": 0.29674891200000003
  },
  {
    "from": "DNK",
    "to": "SVN",
    "value": 0.14513791
  },
  {
    "from": "DNK",
    "to": "SWE",
    "value": 9.467098625
  },
  {
    "from": "DNK",
    "to": "THA",
    "value": 0.404937406
  },
  {
    "from": "DNK",
    "to": "TUR",
    "value": 0.889116125
  },
  {
    "from": "DNK",
    "to": "TWN",
    "value": 0.453930173
  },
  {
    "from": "DNK",
    "to": "UKR",
    "value": 0.317115557
  },
  {
    "from": "DNK",
    "to": "USA",
    "value": 11.327988305
  },
  {
    "from": "DNK",
    "to": "VNM",
    "value": 0.205944179
  },
  {
    "from": "DNK",
    "to": "ZAF",
    "value": 0.27497690500000005
  },
  {
    "from": "DOM",
    "to": "CAN",
    "value": 0.475927565
  },
  {
    "from": "DOM",
    "to": "CHE",
    "value": 1.2184451920000001
  },
  {
    "from": "DOM",
    "to": "CHN",
    "value": 0.297651477
  },
  {
    "from": "DOM",
    "to": "DEU",
    "value": 0.24000216800000002
  },
  {
    "from": "DOM",
    "to": "ESP",
    "value": 0.102903412
  },
  {
    "from": "DOM",
    "to": "GBR",
    "value": 0.13964504
  },
  {
    "from": "DOM",
    "to": "HTI",
    "value": 0.751227166
  },
  {
    "from": "DOM",
    "to": "IND",
    "value": 0.199007829
  },
  {
    "from": "DOM",
    "to": "JPN",
    "value": 0.11356356299999999
  },
  {
    "from": "DOM",
    "to": "KOR",
    "value": 0.119705057
  },
  {
    "from": "DOM",
    "to": "MEX",
    "value": 0.13204134099999998
  },
  {
    "from": "DOM",
    "to": "NLD",
    "value": 0.421595137
  },
  {
    "from": "DOM",
    "to": "USA",
    "value": 5.339661625
  },
  {
    "from": "DZA",
    "to": "ARE",
    "value": 0.100042393
  },
  {
    "from": "DZA",
    "to": "AUS",
    "value": 0.102779334
  },
  {
    "from": "DZA",
    "to": "AUT",
    "value": 0.223463421
  },
  {
    "from": "DZA",
    "to": "BEL",
    "value": 0.15141437
  },
  {
    "from": "DZA",
    "to": "BRA",
    "value": 0.7254993129999999
  },
  {
    "from": "DZA",
    "to": "CHN",
    "value": 0.895051963
  },
  {
    "from": "DZA",
    "to": "DEU",
    "value": 0.6503751990000001
  },
  {
    "from": "DZA",
    "to": "EGY",
    "value": 0.156110882
  },
  {
    "from": "DZA",
    "to": "ESP",
    "value": 2.581285813
  },
  {
    "from": "DZA",
    "to": "FRA",
    "value": 2.7868127969999996
  },
  {
    "from": "DZA",
    "to": "GBR",
    "value": 0.545434652
  },
  {
    "from": "DZA",
    "to": "GRC",
    "value": 0.628884221
  },
  {
    "from": "DZA",
    "to": "IDN",
    "value": 0.161742426
  },
  {
    "from": "DZA",
    "to": "IND",
    "value": 0.632827238
  },
  {
    "from": "DZA",
    "to": "ITA",
    "value": 3.219974309
  },
  {
    "from": "DZA",
    "to": "JOR",
    "value": 0.112443387
  },
  {
    "from": "DZA",
    "to": "JPN",
    "value": 0.226966212
  },
  {
    "from": "DZA",
    "to": "KOR",
    "value": 0.8065538830000001
  },
  {
    "from": "DZA",
    "to": "MAR",
    "value": 0.39365743400000003
  },
  {
    "from": "DZA",
    "to": "MYS",
    "value": 0.154776171
  },
  {
    "from": "DZA",
    "to": "NLD",
    "value": 0.5340189059999999
  },
  {
    "from": "DZA",
    "to": "PRT",
    "value": 0.288879537
  },
  {
    "from": "DZA",
    "to": "SGP",
    "value": 0.6534345629999999
  },
  {
    "from": "DZA",
    "to": "THA",
    "value": 0.136230612
  },
  {
    "from": "DZA",
    "to": "TUR",
    "value": 0.5173561329999999
  },
  {
    "from": "DZA",
    "to": "TWN",
    "value": 0.27369305699999996
  },
  {
    "from": "DZA",
    "to": "USA",
    "value": 0.444603898
  },
  {
    "from": "ECU",
    "to": "ARG",
    "value": 0.22859124900000002
  },
  {
    "from": "ECU",
    "to": "BEL",
    "value": 0.22150598000000002
  },
  {
    "from": "ECU",
    "to": "BRA",
    "value": 0.101375242
  },
  {
    "from": "ECU",
    "to": "CAN",
    "value": 0.126259883
  },
  {
    "from": "ECU",
    "to": "CHE",
    "value": 0.172947543
  },
  {
    "from": "ECU",
    "to": "CHL",
    "value": 0.8223877190000001
  },
  {
    "from": "ECU",
    "to": "CHN",
    "value": 2.942157813
  },
  {
    "from": "ECU",
    "to": "COL",
    "value": 0.791397012
  },
  {
    "from": "ECU",
    "to": "DEU",
    "value": 0.40895018800000005
  },
  {
    "from": "ECU",
    "to": "DOM",
    "value": 0.107118484
  },
  {
    "from": "ECU",
    "to": "DZA",
    "value": 0.125885928
  },
  {
    "from": "ECU",
    "to": "ESP",
    "value": 0.542245439
  },
  {
    "from": "ECU",
    "to": "FIN",
    "value": 0.23677230999999999
  },
  {
    "from": "ECU",
    "to": "FRA",
    "value": 0.280099594
  },
  {
    "from": "ECU",
    "to": "GBR",
    "value": 0.233941281
  },
  {
    "from": "ECU",
    "to": "GRC",
    "value": 0.151106184
  },
  {
    "from": "ECU",
    "to": "IDN",
    "value": 0.20115128899999998
  },
  {
    "from": "ECU",
    "to": "IND",
    "value": 0.312223881
  },
  {
    "from": "ECU",
    "to": "ITA",
    "value": 0.5126846429999999
  },
  {
    "from": "ECU",
    "to": "JPN",
    "value": 0.361871875
  },
  {
    "from": "ECU",
    "to": "MYS",
    "value": 0.14878009
  },
  {
    "from": "ECU",
    "to": "NLD",
    "value": 0.562549422
  },
  {
    "from": "ECU",
    "to": "PAN",
    "value": 2.431296102
  },
  {
    "from": "ECU",
    "to": "PER",
    "value": 0.430799836
  },
  {
    "from": "ECU",
    "to": "RUS",
    "value": 0.927779446
  },
  {
    "from": "ECU",
    "to": "SAU",
    "value": 0.199470917
  },
  {
    "from": "ECU",
    "to": "TUR",
    "value": 0.305924718
  },
  {
    "from": "ECU",
    "to": "UKR",
    "value": 0.11215101200000001
  },
  {
    "from": "ECU",
    "to": "USA",
    "value": 4.792091625
  },
  {
    "from": "EGY",
    "to": "ARE",
    "value": 3.190472359
  },
  {
    "from": "EGY",
    "to": "ARG",
    "value": 0.204147709
  },
  {
    "from": "EGY",
    "to": "AUS",
    "value": 0.24250629
  },
  {
    "from": "EGY",
    "to": "BEL",
    "value": 0.230168957
  },
  {
    "from": "EGY",
    "to": "BGR",
    "value": 0.357305164
  },
  {
    "from": "EGY",
    "to": "BHR",
    "value": 0.134824639
  },
  {
    "from": "EGY",
    "to": "BRA",
    "value": 0.30171148999999997
  },
  {
    "from": "EGY",
    "to": "CAN",
    "value": 0.905881581
  },
  {
    "from": "EGY",
    "to": "CHE",
    "value": 0.17040470300000002
  },
  {
    "from": "EGY",
    "to": "CHN",
    "value": 0.726803297
  },
  {
    "from": "EGY",
    "to": "CYP",
    "value": 0.123997871
  },
  {
    "from": "EGY",
    "to": "CZE",
    "value": 0.10550187600000001
  },
  {
    "from": "EGY",
    "to": "DEU",
    "value": 1.131540438
  },
  {
    "from": "EGY",
    "to": "DZA",
    "value": 0.48922356300000003
  },
  {
    "from": "EGY",
    "to": "ESP",
    "value": 1.003462219
  },
  {
    "from": "EGY",
    "to": "ETH",
    "value": 0.143900518
  },
  {
    "from": "EGY",
    "to": "FRA",
    "value": 0.623023473
  },
  {
    "from": "EGY",
    "to": "GBR",
    "value": 1.131065703
  },
  {
    "from": "EGY",
    "to": "GRC",
    "value": 0.718318734
  },
  {
    "from": "EGY",
    "to": "HUN",
    "value": 0.218342646
  },
  {
    "from": "EGY",
    "to": "IDN",
    "value": 0.143641285
  },
  {
    "from": "EGY",
    "to": "IND",
    "value": 1.4491486880000002
  },
  {
    "from": "EGY",
    "to": "IRQ",
    "value": 0.420142928
  },
  {
    "from": "EGY",
    "to": "ITA",
    "value": 1.958807375
  },
  {
    "from": "EGY",
    "to": "JOR",
    "value": 0.638897633
  },
  {
    "from": "EGY",
    "to": "JPN",
    "value": 0.323936383
  },
  {
    "from": "EGY",
    "to": "KAZ",
    "value": 0.105971412
  },
  {
    "from": "EGY",
    "to": "KEN",
    "value": 0.44209900300000005
  },
  {
    "from": "EGY",
    "to": "KOR",
    "value": 0.350400551
  },
  {
    "from": "EGY",
    "to": "KWT",
    "value": 0.332212512
  },
  {
    "from": "EGY",
    "to": "LBN",
    "value": 0.35239818
  },
  {
    "from": "EGY",
    "to": "LBY",
    "value": 0.571637398
  },
  {
    "from": "EGY",
    "to": "MAR",
    "value": 0.5971847419999999
  },
  {
    "from": "EGY",
    "to": "MDG",
    "value": 0.112558075
  },
  {
    "from": "EGY",
    "to": "MLT",
    "value": 0.5229068219999999
  },
  {
    "from": "EGY",
    "to": "NGA",
    "value": 0.140236215
  },
  {
    "from": "EGY",
    "to": "NLD",
    "value": 0.5376354529999999
  },
  {
    "from": "EGY",
    "to": "OMN",
    "value": 0.165965581
  },
  {
    "from": "EGY",
    "to": "PAK",
    "value": 0.260125547
  },
  {
    "from": "EGY",
    "to": "POL",
    "value": 0.212820253
  },
  {
    "from": "EGY",
    "to": "PSE",
    "value": 0.177608304
  },
  {
    "from": "EGY",
    "to": "ROU",
    "value": 0.143598801
  },
  {
    "from": "EGY",
    "to": "RUS",
    "value": 0.49506104100000003
  },
  {
    "from": "EGY",
    "to": "SAU",
    "value": 2.114413625
  },
  {
    "from": "EGY",
    "to": "SDN",
    "value": 0.47307173100000005
  },
  {
    "from": "EGY",
    "to": "SGP",
    "value": 0.16169523800000002
  },
  {
    "from": "EGY",
    "to": "SOM",
    "value": 0.129873329
  },
  {
    "from": "EGY",
    "to": "SVK",
    "value": 0.20887367
  },
  {
    "from": "EGY",
    "to": "SVN",
    "value": 0.155270563
  },
  {
    "from": "EGY",
    "to": "SYR",
    "value": 0.288413582
  },
  {
    "from": "EGY",
    "to": "TUN",
    "value": 0.259243828
  },
  {
    "from": "EGY",
    "to": "TUR",
    "value": 1.95409925
  },
  {
    "from": "EGY",
    "to": "TWN",
    "value": 0.12851667
  },
  {
    "from": "EGY",
    "to": "UGA",
    "value": 0.10129373600000001
  },
  {
    "from": "EGY",
    "to": "USA",
    "value": 2.384433063
  },
  {
    "from": "EGY",
    "to": "YEM",
    "value": 0.31210962
  },
  {
    "from": "ERI",
    "to": "ARE",
    "value": 0.266019406
  },
  {
    "from": "ERI",
    "to": "CHN",
    "value": 0.265071676
  },
  {
    "from": "ESP",
    "to": "AND",
    "value": 1.1913266910000002
  },
  {
    "from": "ESP",
    "to": "ARE",
    "value": 1.7717164220000001
  },
  {
    "from": "ESP",
    "to": "ARG",
    "value": 0.776392328
  },
  {
    "from": "ESP",
    "to": "AUS",
    "value": 1.725772449
  },
  {
    "from": "ESP",
    "to": "AUT",
    "value": 2.587128434
  },
  {
    "from": "ESP",
    "to": "BEL",
    "value": 7.793321375
  },
  {
    "from": "ESP",
    "to": "BGD",
    "value": 0.163700484
  },
  {
    "from": "ESP",
    "to": "BGR",
    "value": 0.721987627
  },
  {
    "from": "ESP",
    "to": "BHR",
    "value": 0.150767078
  },
  {
    "from": "ESP",
    "to": "BIH",
    "value": 0.10010105
  },
  {
    "from": "ESP",
    "to": "BLR",
    "value": 0.182680772
  },
  {
    "from": "ESP",
    "to": "BOL",
    "value": 0.145161377
  },
  {
    "from": "ESP",
    "to": "BRA",
    "value": 2.646800063
  },
  {
    "from": "ESP",
    "to": "CAN",
    "value": 2.168167414
  },
  {
    "from": "ESP",
    "to": "CHE",
    "value": 6.721613023
  },
  {
    "from": "ESP",
    "to": "CHL",
    "value": 1.507234008
  },
  {
    "from": "ESP",
    "to": "CHN",
    "value": 9.5587325
  },
  {
    "from": "ESP",
    "to": "CIV",
    "value": 0.283327092
  },
  {
    "from": "ESP",
    "to": "CMR",
    "value": 0.115562454
  },
  {
    "from": "ESP",
    "to": "COL",
    "value": 0.8391702360000001
  },
  {
    "from": "ESP",
    "to": "CPV",
    "value": 0.102384035
  },
  {
    "from": "ESP",
    "to": "CRI",
    "value": 0.230533442
  },
  {
    "from": "ESP",
    "to": "CUB",
    "value": 0.675183965
  },
  {
    "from": "ESP",
    "to": "CYP",
    "value": 0.31590539500000003
  },
  {
    "from": "ESP",
    "to": "CZE",
    "value": 2.862945576
  },
  {
    "from": "ESP",
    "to": "DEU",
    "value": 34.266139063000004
  },
  {
    "from": "ESP",
    "to": "DNK",
    "value": 2.291821996
  },
  {
    "from": "ESP",
    "to": "DOM",
    "value": 0.621262404
  },
  {
    "from": "ESP",
    "to": "DZA",
    "value": 2.158244516
  },
  {
    "from": "ESP",
    "to": "ECU",
    "value": 0.520776452
  },
  {
    "from": "ESP",
    "to": "EGY",
    "value": 1.7228523130000002
  },
  {
    "from": "ESP",
    "to": "EST",
    "value": 0.27373745299999996
  },
  {
    "from": "ESP",
    "to": "FIN",
    "value": 1.313847063
  },
  {
    "from": "ESP",
    "to": "FRA",
    "value": 47.645758
  },
  {
    "from": "ESP",
    "to": "GBR",
    "value": 18.930354313000002
  },
  {
    "from": "ESP",
    "to": "GHA",
    "value": 0.30932908600000003
  },
  {
    "from": "ESP",
    "to": "GIB",
    "value": 0.917148172
  },
  {
    "from": "ESP",
    "to": "GNQ",
    "value": 0.187502856
  },
  {
    "from": "ESP",
    "to": "GRC",
    "value": 2.156888477
  },
  {
    "from": "ESP",
    "to": "GTM",
    "value": 0.24726132
  },
  {
    "from": "ESP",
    "to": "HKG",
    "value": 0.845804598
  },
  {
    "from": "ESP",
    "to": "HRV",
    "value": 0.5168636209999999
  },
  {
    "from": "ESP",
    "to": "HUN",
    "value": 1.861905296
  },
  {
    "from": "ESP",
    "to": "IDN",
    "value": 0.435479781
  },
  {
    "from": "ESP",
    "to": "IND",
    "value": 1.4055562339999998
  },
  {
    "from": "ESP",
    "to": "IRL",
    "value": 2.253259078
  },
  {
    "from": "ESP",
    "to": "IRN",
    "value": 0.234005823
  },
  {
    "from": "ESP",
    "to": "IRQ",
    "value": 0.157092188
  },
  {
    "from": "ESP",
    "to": "ISR",
    "value": 1.700146898
  },
  {
    "from": "ESP",
    "to": "ITA",
    "value": 22.837099
  },
  {
    "from": "ESP",
    "to": "JOR",
    "value": 0.317581516
  },
  {
    "from": "ESP",
    "to": "JPN",
    "value": 2.9802
  },
  {
    "from": "ESP",
    "to": "KAZ",
    "value": 0.16105121900000002
  },
  {
    "from": "ESP",
    "to": "KEN",
    "value": 0.125652813
  },
  {
    "from": "ESP",
    "to": "KOR",
    "value": 1.8600552190000001
  },
  {
    "from": "ESP",
    "to": "KWT",
    "value": 0.361749773
  },
  {
    "from": "ESP",
    "to": "LBN",
    "value": 0.301626719
  },
  {
    "from": "ESP",
    "to": "LBY",
    "value": 0.345636844
  },
  {
    "from": "ESP",
    "to": "LTU",
    "value": 0.569267471
  },
  {
    "from": "ESP",
    "to": "LUX",
    "value": 0.496926109
  },
  {
    "from": "ESP",
    "to": "LVA",
    "value": 0.304643664
  },
  {
    "from": "ESP",
    "to": "MAR",
    "value": 8.403052
  },
  {
    "from": "ESP",
    "to": "MEX",
    "value": 3.705892844
  },
  {
    "from": "ESP",
    "to": "MLT",
    "value": 0.40772110899999997
  },
  {
    "from": "ESP",
    "to": "MRT",
    "value": 0.15931589699999998
  },
  {
    "from": "ESP",
    "to": "MUS",
    "value": 0.13195072
  },
  {
    "from": "ESP",
    "to": "MYS",
    "value": 0.403417969
  },
  {
    "from": "ESP",
    "to": "NGA",
    "value": 0.516819754
  },
  {
    "from": "ESP",
    "to": "NLD",
    "value": 10.410326375
  },
  {
    "from": "ESP",
    "to": "NOR",
    "value": 1.636332656
  },
  {
    "from": "ESP",
    "to": "NZL",
    "value": 0.341695251
  },
  {
    "from": "ESP",
    "to": "OMN",
    "value": 0.249421404
  },
  {
    "from": "ESP",
    "to": "PAK",
    "value": 0.210071797
  },
  {
    "from": "ESP",
    "to": "PAN",
    "value": 0.234973832
  },
  {
    "from": "ESP",
    "to": "PER",
    "value": 0.642659063
  },
  {
    "from": "ESP",
    "to": "PHL",
    "value": 0.518471999
  },
  {
    "from": "ESP",
    "to": "POL",
    "value": 6.747733617
  },
  {
    "from": "ESP",
    "to": "PRT",
    "value": 23.73977325
  },
  {
    "from": "ESP",
    "to": "PRY",
    "value": 0.1040808
  },
  {
    "from": "ESP",
    "to": "QAT",
    "value": 0.423054271
  },
  {
    "from": "ESP",
    "to": "ROU",
    "value": 2.180956645
  },
  {
    "from": "ESP",
    "to": "RUS",
    "value": 2.3127475630000003
  },
  {
    "from": "ESP",
    "to": "SAU",
    "value": 2.180962156
  },
  {
    "from": "ESP",
    "to": "SEN",
    "value": 0.410599875
  },
  {
    "from": "ESP",
    "to": "SGP",
    "value": 0.838051305
  },
  {
    "from": "ESP",
    "to": "SLV",
    "value": 0.169414922
  },
  {
    "from": "ESP",
    "to": "SRB",
    "value": 0.41212408899999997
  },
  {
    "from": "ESP",
    "to": "SVK",
    "value": 1.351127698
  },
  {
    "from": "ESP",
    "to": "SVN",
    "value": 0.617962535
  },
  {
    "from": "ESP",
    "to": "SWE",
    "value": 2.825355047
  },
  {
    "from": "ESP",
    "to": "SYC",
    "value": 0.112469333
  },
  {
    "from": "ESP",
    "to": "THA",
    "value": 0.6075948889999999
  },
  {
    "from": "ESP",
    "to": "TUN",
    "value": 0.759524625
  },
  {
    "from": "ESP",
    "to": "TUR",
    "value": 5.163747968999999
  },
  {
    "from": "ESP",
    "to": "TWN",
    "value": 0.755215861
  },
  {
    "from": "ESP",
    "to": "UKR",
    "value": 0.6384274769999999
  },
  {
    "from": "ESP",
    "to": "URY",
    "value": 0.208207733
  },
  {
    "from": "ESP",
    "to": "USA",
    "value": 14.337607188
  },
  {
    "from": "ESP",
    "to": "VEN",
    "value": 0.20177132
  },
  {
    "from": "ESP",
    "to": "VNM",
    "value": 0.550187699
  },
  {
    "from": "ESP",
    "to": "ZAF",
    "value": 1.407969043
  },
  {
    "from": "EST",
    "to": "AUS",
    "value": 0.221882602
  },
  {
    "from": "EST",
    "to": "BEL",
    "value": 0.257799516
  },
  {
    "from": "EST",
    "to": "BLR",
    "value": 0.144787102
  },
  {
    "from": "EST",
    "to": "CAN",
    "value": 0.124816555
  },
  {
    "from": "EST",
    "to": "CHE",
    "value": 0.125316958
  },
  {
    "from": "EST",
    "to": "CHN",
    "value": 0.30907046299999996
  },
  {
    "from": "EST",
    "to": "CZE",
    "value": 0.131659771
  },
  {
    "from": "EST",
    "to": "DEU",
    "value": 1.049713484
  },
  {
    "from": "EST",
    "to": "DNK",
    "value": 0.5297101879999999
  },
  {
    "from": "EST",
    "to": "ESP",
    "value": 0.14500822700000002
  },
  {
    "from": "EST",
    "to": "FIN",
    "value": 2.2592500159999997
  },
  {
    "from": "EST",
    "to": "FRA",
    "value": 0.322681744
  },
  {
    "from": "EST",
    "to": "GBR",
    "value": 0.383933598
  },
  {
    "from": "EST",
    "to": "ITA",
    "value": 0.18488016000000002
  },
  {
    "from": "EST",
    "to": "JPN",
    "value": 0.12246083599999999
  },
  {
    "from": "EST",
    "to": "LTU",
    "value": 0.957459336
  },
  {
    "from": "EST",
    "to": "LVA",
    "value": 1.366057578
  },
  {
    "from": "EST",
    "to": "NLD",
    "value": 0.665018422
  },
  {
    "from": "EST",
    "to": "NOR",
    "value": 0.565289162
  },
  {
    "from": "EST",
    "to": "POL",
    "value": 0.422632197
  },
  {
    "from": "EST",
    "to": "RUS",
    "value": 1.4016305859999998
  },
  {
    "from": "EST",
    "to": "SWE",
    "value": 1.529262023
  },
  {
    "from": "EST",
    "to": "TUR",
    "value": 0.162378152
  },
  {
    "from": "EST",
    "to": "UKR",
    "value": 0.21834730900000002
  },
  {
    "from": "EST",
    "to": "USA",
    "value": 1.3410038130000002
  },
  {
    "from": "EST",
    "to": "UZB",
    "value": 0.10822600199999999
  },
  {
    "from": "ETH",
    "to": "ARE",
    "value": 0.24712946900000002
  },
  {
    "from": "ETH",
    "to": "CHE",
    "value": 0.163752859
  },
  {
    "from": "ETH",
    "to": "CHN",
    "value": 0.122709586
  },
  {
    "from": "ETH",
    "to": "DEU",
    "value": 0.168017738
  },
  {
    "from": "ETH",
    "to": "DJI",
    "value": 0.10917333500000001
  },
  {
    "from": "ETH",
    "to": "HKG",
    "value": 0.253324406
  },
  {
    "from": "ETH",
    "to": "JPN",
    "value": 0.10139652499999999
  },
  {
    "from": "ETH",
    "to": "NLD",
    "value": 0.179125021
  },
  {
    "from": "ETH",
    "to": "SAU",
    "value": 0.20280171100000002
  },
  {
    "from": "ETH",
    "to": "SGP",
    "value": 0.154966766
  },
  {
    "from": "ETH",
    "to": "SOM",
    "value": 0.29449303000000004
  },
  {
    "from": "ETH",
    "to": "USA",
    "value": 0.396873969
  },
  {
    "from": "FIN",
    "to": "ARE",
    "value": 0.24423507500000002
  },
  {
    "from": "FIN",
    "to": "ARG",
    "value": 0.127239661
  },
  {
    "from": "FIN",
    "to": "AUS",
    "value": 0.935754997
  },
  {
    "from": "FIN",
    "to": "AUT",
    "value": 0.5482388619999999
  },
  {
    "from": "FIN",
    "to": "BEL",
    "value": 1.741794719
  },
  {
    "from": "FIN",
    "to": "BGR",
    "value": 0.111076802
  },
  {
    "from": "FIN",
    "to": "BLR",
    "value": 0.100779714
  },
  {
    "from": "FIN",
    "to": "BRA",
    "value": 0.58293244
  },
  {
    "from": "FIN",
    "to": "CAN",
    "value": 0.690452932
  },
  {
    "from": "FIN",
    "to": "CHE",
    "value": 1.150702852
  },
  {
    "from": "FIN",
    "to": "CHL",
    "value": 0.429795573
  },
  {
    "from": "FIN",
    "to": "CHN",
    "value": 3.919594703
  },
  {
    "from": "FIN",
    "to": "CZE",
    "value": 0.404811746
  },
  {
    "from": "FIN",
    "to": "DEU",
    "value": 8.838519655999999
  },
  {
    "from": "FIN",
    "to": "DNK",
    "value": 1.1868186170000001
  },
  {
    "from": "FIN",
    "to": "DZA",
    "value": 0.12376767
  },
  {
    "from": "FIN",
    "to": "EGY",
    "value": 0.49116578499999997
  },
  {
    "from": "FIN",
    "to": "ESP",
    "value": 1.077800219
  },
  {
    "from": "FIN",
    "to": "EST",
    "value": 1.781574344
  },
  {
    "from": "FIN",
    "to": "FRA",
    "value": 2.086733828
  },
  {
    "from": "FIN",
    "to": "GBR",
    "value": 2.611756594
  },
  {
    "from": "FIN",
    "to": "GRC",
    "value": 0.16988177
  },
  {
    "from": "FIN",
    "to": "HKG",
    "value": 0.112519212
  },
  {
    "from": "FIN",
    "to": "HUN",
    "value": 0.219876756
  },
  {
    "from": "FIN",
    "to": "IDN",
    "value": 0.227099722
  },
  {
    "from": "FIN",
    "to": "IND",
    "value": 0.6093054840000001
  },
  {
    "from": "FIN",
    "to": "IRL",
    "value": 0.348825
  },
  {
    "from": "FIN",
    "to": "ISR",
    "value": 0.295658207
  },
  {
    "from": "FIN",
    "to": "ITA",
    "value": 1.679304248
  },
  {
    "from": "FIN",
    "to": "JPN",
    "value": 1.470680483
  },
  {
    "from": "FIN",
    "to": "KAZ",
    "value": 0.105231878
  },
  {
    "from": "FIN",
    "to": "KOR",
    "value": 0.814509432
  },
  {
    "from": "FIN",
    "to": "LTU",
    "value": 0.705844563
  },
  {
    "from": "FIN",
    "to": "LVA",
    "value": 0.627501203
  },
  {
    "from": "FIN",
    "to": "MAR",
    "value": 0.172918859
  },
  {
    "from": "FIN",
    "to": "MEX",
    "value": 0.301580812
  },
  {
    "from": "FIN",
    "to": "MYS",
    "value": 0.209122897
  },
  {
    "from": "FIN",
    "to": "NGA",
    "value": 0.107836705
  },
  {
    "from": "FIN",
    "to": "NLD",
    "value": 4.3546351560000005
  },
  {
    "from": "FIN",
    "to": "NOR",
    "value": 1.7394955779999999
  },
  {
    "from": "FIN",
    "to": "PER",
    "value": 0.103883276
  },
  {
    "from": "FIN",
    "to": "PHL",
    "value": 0.168383186
  },
  {
    "from": "FIN",
    "to": "POL",
    "value": 1.766136699
  },
  {
    "from": "FIN",
    "to": "PRT",
    "value": 0.205469407
  },
  {
    "from": "FIN",
    "to": "ROU",
    "value": 0.175141866
  },
  {
    "from": "FIN",
    "to": "RUS",
    "value": 3.456800672
  },
  {
    "from": "FIN",
    "to": "SAU",
    "value": 0.624640709
  },
  {
    "from": "FIN",
    "to": "SGP",
    "value": 0.248695665
  },
  {
    "from": "FIN",
    "to": "SLV",
    "value": 0.26809534399999996
  },
  {
    "from": "FIN",
    "to": "SVK",
    "value": 0.219441585
  },
  {
    "from": "FIN",
    "to": "SWE",
    "value": 6.52924725
  },
  {
    "from": "FIN",
    "to": "THA",
    "value": 0.223155473
  },
  {
    "from": "FIN",
    "to": "TUR",
    "value": 0.9465992809999999
  },
  {
    "from": "FIN",
    "to": "TWN",
    "value": 0.34084389899999995
  },
  {
    "from": "FIN",
    "to": "UKR",
    "value": 0.230847084
  },
  {
    "from": "FIN",
    "to": "USA",
    "value": 6.167864547000001
  },
  {
    "from": "FIN",
    "to": "VNM",
    "value": 0.16479501000000002
  },
  {
    "from": "FIN",
    "to": "ZAF",
    "value": 0.33939287900000004
  },
  {
    "from": "FJI",
    "to": "AUS",
    "value": 0.130379581
  },
  {
    "from": "FJI",
    "to": "USA",
    "value": 0.244183163
  },
  {
    "from": "FLK",
    "to": "ESP",
    "value": 0.22604933
  },
  {
    "from": "FLK",
    "to": "GBR",
    "value": 0.126096678
  },
  {
    "from": "FRA",
    "to": "AGO",
    "value": 0.218531055
  },
  {
    "from": "FRA",
    "to": "AND",
    "value": 0.192207551
  },
  {
    "from": "FRA",
    "to": "ARE",
    "value": 3.67392843
  },
  {
    "from": "FRA",
    "to": "ARG",
    "value": 0.793343936
  },
  {
    "from": "FRA",
    "to": "AUS",
    "value": 3.1776891349999996
  },
  {
    "from": "FRA",
    "to": "AUT",
    "value": 4.090168422
  },
  {
    "from": "FRA",
    "to": "AZE",
    "value": 0.14831294
  },
  {
    "from": "FRA",
    "to": "BEL",
    "value": 34.652402
  },
  {
    "from": "FRA",
    "to": "BEN",
    "value": 0.22079075
  },
  {
    "from": "FRA",
    "to": "BFA",
    "value": 0.368784816
  },
  {
    "from": "FRA",
    "to": "BGD",
    "value": 0.265623912
  },
  {
    "from": "FRA",
    "to": "BGR",
    "value": 0.9579853199999999
  },
  {
    "from": "FRA",
    "to": "BHR",
    "value": 0.136080394
  },
  {
    "from": "FRA",
    "to": "BIH",
    "value": 0.14266916200000002
  },
  {
    "from": "FRA",
    "to": "BLR",
    "value": 0.226026146
  },
  {
    "from": "FRA",
    "to": "BRA",
    "value": 3.6403168399999997
  },
  {
    "from": "FRA",
    "to": "BWA",
    "value": 0.117720885
  },
  {
    "from": "FRA",
    "to": "CAN",
    "value": 4.077944461
  },
  {
    "from": "FRA",
    "to": "CHE",
    "value": 16.386036375
  },
  {
    "from": "FRA",
    "to": "CHL",
    "value": 0.945647281
  },
  {
    "from": "FRA",
    "to": "CHN",
    "value": 19.625874875
  },
  {
    "from": "FRA",
    "to": "CIV",
    "value": 1.254193516
  },
  {
    "from": "FRA",
    "to": "CMR",
    "value": 0.579672547
  },
  {
    "from": "FRA",
    "to": "COD",
    "value": 0.184426025
  },
  {
    "from": "FRA",
    "to": "COG",
    "value": 0.306127117
  },
  {
    "from": "FRA",
    "to": "COL",
    "value": 0.589366071
  },
  {
    "from": "FRA",
    "to": "CUB",
    "value": 0.129494676
  },
  {
    "from": "FRA",
    "to": "CYP",
    "value": 0.23034690400000002
  },
  {
    "from": "FRA",
    "to": "CZE",
    "value": 4.657904898
  },
  {
    "from": "FRA",
    "to": "DEU",
    "value": 66.4746815
  },
  {
    "from": "FRA",
    "to": "DNK",
    "value": 3.4144489840000003
  },
  {
    "from": "FRA",
    "to": "DOM",
    "value": 0.13378901999999998
  },
  {
    "from": "FRA",
    "to": "DZA",
    "value": 4.7121775
  },
  {
    "from": "FRA",
    "to": "ECU",
    "value": 0.13715511600000002
  },
  {
    "from": "FRA",
    "to": "EGY",
    "value": 2.506791313
  },
  {
    "from": "FRA",
    "to": "ESP",
    "value": 34.0428575
  },
  {
    "from": "FRA",
    "to": "EST",
    "value": 0.35362369400000004
  },
  {
    "from": "FRA",
    "to": "ETH",
    "value": 0.52116351
  },
  {
    "from": "FRA",
    "to": "FIN",
    "value": 1.891018359
  },
  {
    "from": "FRA",
    "to": "GAB",
    "value": 0.44915906800000005
  },
  {
    "from": "FRA",
    "to": "GBR",
    "value": 30.323609625
  },
  {
    "from": "FRA",
    "to": "GEO",
    "value": 0.16385650599999999
  },
  {
    "from": "FRA",
    "to": "GHA",
    "value": 0.245041576
  },
  {
    "from": "FRA",
    "to": "GIB",
    "value": 0.184285469
  },
  {
    "from": "FRA",
    "to": "GIN",
    "value": 0.164428577
  },
  {
    "from": "FRA",
    "to": "GRC",
    "value": 2.750279758
  },
  {
    "from": "FRA",
    "to": "HKG",
    "value": 5.697601848000001
  },
  {
    "from": "FRA",
    "to": "HRV",
    "value": 0.629618982
  },
  {
    "from": "FRA",
    "to": "HUN",
    "value": 4.175517859
  },
  {
    "from": "FRA",
    "to": "IDN",
    "value": 1.326903455
  },
  {
    "from": "FRA",
    "to": "IND",
    "value": 4.77730475
  },
  {
    "from": "FRA",
    "to": "IRL",
    "value": 4.266796609
  },
  {
    "from": "FRA",
    "to": "IRN",
    "value": 0.276404305
  },
  {
    "from": "FRA",
    "to": "IRQ",
    "value": 0.372489012
  },
  {
    "from": "FRA",
    "to": "ISL",
    "value": 0.136339043
  },
  {
    "from": "FRA",
    "to": "ISR",
    "value": 1.737715227
  },
  {
    "from": "FRA",
    "to": "ITA",
    "value": 35.98435375
  },
  {
    "from": "FRA",
    "to": "JOR",
    "value": 0.214489339
  },
  {
    "from": "FRA",
    "to": "JPN",
    "value": 6.624565742
  },
  {
    "from": "FRA",
    "to": "KAZ",
    "value": 0.7545171940000001
  },
  {
    "from": "FRA",
    "to": "KEN",
    "value": 0.201094685
  },
  {
    "from": "FRA",
    "to": "KHM",
    "value": 0.126159979
  },
  {
    "from": "FRA",
    "to": "KOR",
    "value": 5.661835797
  },
  {
    "from": "FRA",
    "to": "KWT",
    "value": 1.0162501720000001
  },
  {
    "from": "FRA",
    "to": "LBN",
    "value": 0.463807531
  },
  {
    "from": "FRA",
    "to": "LBY",
    "value": 0.170769249
  },
  {
    "from": "FRA",
    "to": "LTU",
    "value": 0.8299179769999999
  },
  {
    "from": "FRA",
    "to": "LUX",
    "value": 2.163948406
  },
  {
    "from": "FRA",
    "to": "LVA",
    "value": 0.34902921600000003
  },
  {
    "from": "FRA",
    "to": "MAC",
    "value": 0.24158876199999998
  },
  {
    "from": "FRA",
    "to": "MAR",
    "value": 4.7104275
  },
  {
    "from": "FRA",
    "to": "MDG",
    "value": 0.361426435
  },
  {
    "from": "FRA",
    "to": "MEX",
    "value": 3.089998648
  },
  {
    "from": "FRA",
    "to": "MKD",
    "value": 0.122858558
  },
  {
    "from": "FRA",
    "to": "MLI",
    "value": 0.400763426
  },
  {
    "from": "FRA",
    "to": "MLT",
    "value": 0.404150734
  },
  {
    "from": "FRA",
    "to": "MMR",
    "value": 0.108976068
  },
  {
    "from": "FRA",
    "to": "MRT",
    "value": 0.276567
  },
  {
    "from": "FRA",
    "to": "MUS",
    "value": 0.356743973
  },
  {
    "from": "FRA",
    "to": "MYS",
    "value": 1.1541008130000001
  },
  {
    "from": "FRA",
    "to": "NCL",
    "value": 0.908897423
  },
  {
    "from": "FRA",
    "to": "NER",
    "value": 0.411877866
  },
  {
    "from": "FRA",
    "to": "NGA",
    "value": 0.836889656
  },
  {
    "from": "FRA",
    "to": "NLD",
    "value": 17.68384425
  },
  {
    "from": "FRA",
    "to": "NOR",
    "value": 2.171197453
  },
  {
    "from": "FRA",
    "to": "NZL",
    "value": 0.477158619
  },
  {
    "from": "FRA",
    "to": "OMN",
    "value": 0.287387868
  },
  {
    "from": "FRA",
    "to": "PAK",
    "value": 0.41399193
  },
  {
    "from": "FRA",
    "to": "PAN",
    "value": 0.411134624
  },
  {
    "from": "FRA",
    "to": "PER",
    "value": 0.24940601199999998
  },
  {
    "from": "FRA",
    "to": "PHL",
    "value": 0.589432755
  },
  {
    "from": "FRA",
    "to": "POL",
    "value": 10.190162812999999
  },
  {
    "from": "FRA",
    "to": "PRT",
    "value": 5.492179281
  },
  {
    "from": "FRA",
    "to": "PYF",
    "value": 0.630380334
  },
  {
    "from": "FRA",
    "to": "QAT",
    "value": 1.711221195
  },
  {
    "from": "FRA",
    "to": "ROU",
    "value": 4.257498734
  },
  {
    "from": "FRA",
    "to": "RUS",
    "value": 5.971940891
  },
  {
    "from": "FRA",
    "to": "SAU",
    "value": 2.8392313909999998
  },
  {
    "from": "FRA",
    "to": "SEN",
    "value": 0.986594953
  },
  {
    "from": "FRA",
    "to": "SGP",
    "value": 8.3108695
  },
  {
    "from": "FRA",
    "to": "SRB",
    "value": 0.7039755940000001
  },
  {
    "from": "FRA",
    "to": "SVK",
    "value": 3.018956008
  },
  {
    "from": "FRA",
    "to": "SVN",
    "value": 1.2013234380000002
  },
  {
    "from": "FRA",
    "to": "SWE",
    "value": 5.705429438
  },
  {
    "from": "FRA",
    "to": "SYC",
    "value": 0.108374861
  },
  {
    "from": "FRA",
    "to": "TGO",
    "value": 0.26267838299999996
  },
  {
    "from": "FRA",
    "to": "THA",
    "value": 1.7646463589999999
  },
  {
    "from": "FRA",
    "to": "TUN",
    "value": 2.903205609
  },
  {
    "from": "FRA",
    "to": "TUR",
    "value": 7.196712906
  },
  {
    "from": "FRA",
    "to": "TWN",
    "value": 2.073458219
  },
  {
    "from": "FRA",
    "to": "UGA",
    "value": 0.151962565
  },
  {
    "from": "FRA",
    "to": "UKR",
    "value": 1.260436898
  },
  {
    "from": "FRA",
    "to": "URY",
    "value": 0.15746950899999998
  },
  {
    "from": "FRA",
    "to": "USA",
    "value": 36.474165
  },
  {
    "from": "FRA",
    "to": "UZB",
    "value": 0.250669983
  },
  {
    "from": "FRA",
    "to": "VNM",
    "value": 1.203079375
  },
  {
    "from": "FRA",
    "to": "YEM",
    "value": 0.139559109
  },
  {
    "from": "FRA",
    "to": "ZAF",
    "value": 1.4897578200000001
  },
  {
    "from": "GAB",
    "to": "AUS",
    "value": 0.132106745
  },
  {
    "from": "GAB",
    "to": "CHN",
    "value": 2.823025016
  },
  {
    "from": "GAB",
    "to": "FRA",
    "value": 0.11074442200000001
  },
  {
    "from": "GAB",
    "to": "IND",
    "value": 0.281718113
  },
  {
    "from": "GAB",
    "to": "KOR",
    "value": 0.14393598800000001
  },
  {
    "from": "GAB",
    "to": "NOR",
    "value": 0.10188153500000001
  },
  {
    "from": "GAB",
    "to": "SGP",
    "value": 0.160853244
  },
  {
    "from": "GBR",
    "to": "AGO",
    "value": 0.335447512
  },
  {
    "from": "GBR",
    "to": "ARE",
    "value": 6.7498251090000005
  },
  {
    "from": "GBR",
    "to": "ARG",
    "value": 0.393434934
  },
  {
    "from": "GBR",
    "to": "AUS",
    "value": 4.965716602
  },
  {
    "from": "GBR",
    "to": "AUT",
    "value": 2.696845824
  },
  {
    "from": "GBR",
    "to": "AZE",
    "value": 0.448515576
  },
  {
    "from": "GBR",
    "to": "BEL",
    "value": 13.01269225
  },
  {
    "from": "GBR",
    "to": "BGD",
    "value": 0.29863913299999995
  },
  {
    "from": "GBR",
    "to": "BGR",
    "value": 0.46068427
  },
  {
    "from": "GBR",
    "to": "BHR",
    "value": 0.334530315
  },
  {
    "from": "GBR",
    "to": "BLR",
    "value": 1.263124101
  },
  {
    "from": "GBR",
    "to": "BMU",
    "value": 0.165609173
  },
  {
    "from": "GBR",
    "to": "BRA",
    "value": 2.3203080860000003
  },
  {
    "from": "GBR",
    "to": "BRN",
    "value": 0.220870141
  },
  {
    "from": "GBR",
    "to": "CAN",
    "value": 7.156982266
  },
  {
    "from": "GBR",
    "to": "CHE",
    "value": 13.148988148
  },
  {
    "from": "GBR",
    "to": "CHL",
    "value": 0.5401578969999999
  },
  {
    "from": "GBR",
    "to": "CHN",
    "value": 18.226542
  },
  {
    "from": "GBR",
    "to": "CIV",
    "value": 0.125203503
  },
  {
    "from": "GBR",
    "to": "COL",
    "value": 0.533920805
  },
  {
    "from": "GBR",
    "to": "CYP",
    "value": 0.677224002
  },
  {
    "from": "GBR",
    "to": "CZE",
    "value": 2.766627578
  },
  {
    "from": "GBR",
    "to": "DEU",
    "value": 40.056704
  },
  {
    "from": "GBR",
    "to": "DNK",
    "value": 3.402498281
  },
  {
    "from": "GBR",
    "to": "DOM",
    "value": 0.12680011500000002
  },
  {
    "from": "GBR",
    "to": "DZA",
    "value": 0.256116918
  },
  {
    "from": "GBR",
    "to": "ECU",
    "value": 0.148278192
  },
  {
    "from": "GBR",
    "to": "EGY",
    "value": 1.3349465
  },
  {
    "from": "GBR",
    "to": "ESP",
    "value": 10.920429
  },
  {
    "from": "GBR",
    "to": "EST",
    "value": 0.30388744500000003
  },
  {
    "from": "GBR",
    "to": "ETH",
    "value": 0.39627233
  },
  {
    "from": "GBR",
    "to": "FIN",
    "value": 1.603741594
  },
  {
    "from": "GBR",
    "to": "FRA",
    "value": 22.483587125
  },
  {
    "from": "GBR",
    "to": "GHA",
    "value": 0.39189299200000005
  },
  {
    "from": "GBR",
    "to": "GIB",
    "value": 0.729151188
  },
  {
    "from": "GBR",
    "to": "GRC",
    "value": 1.143662008
  },
  {
    "from": "GBR",
    "to": "GUY",
    "value": 0.109994545
  },
  {
    "from": "GBR",
    "to": "HKG",
    "value": 8.918548437999998
  },
  {
    "from": "GBR",
    "to": "HRV",
    "value": 0.293156585
  },
  {
    "from": "GBR",
    "to": "HUN",
    "value": 1.5970219099999998
  },
  {
    "from": "GBR",
    "to": "IDN",
    "value": 0.8040086949999999
  },
  {
    "from": "GBR",
    "to": "IND",
    "value": 4.622122625
  },
  {
    "from": "GBR",
    "to": "IRL",
    "value": 27.0109495
  },
  {
    "from": "GBR",
    "to": "IRQ",
    "value": 0.427789861
  },
  {
    "from": "GBR",
    "to": "ISL",
    "value": 0.372074391
  },
  {
    "from": "GBR",
    "to": "ISR",
    "value": 2.3224396880000002
  },
  {
    "from": "GBR",
    "to": "ITA",
    "value": 10.454002875
  },
  {
    "from": "GBR",
    "to": "JOR",
    "value": 0.303385079
  },
  {
    "from": "GBR",
    "to": "JPN",
    "value": 6.309319055
  },
  {
    "from": "GBR",
    "to": "KAZ",
    "value": 0.30602050799999997
  },
  {
    "from": "GBR",
    "to": "KEN",
    "value": 0.326437543
  },
  {
    "from": "GBR",
    "to": "KOR",
    "value": 4.875745625
  },
  {
    "from": "GBR",
    "to": "KWT",
    "value": 0.58526921
  },
  {
    "from": "GBR",
    "to": "LBN",
    "value": 0.244462397
  },
  {
    "from": "GBR",
    "to": "LBY",
    "value": 0.147673422
  },
  {
    "from": "GBR",
    "to": "LKA",
    "value": 0.191950958
  },
  {
    "from": "GBR",
    "to": "LTU",
    "value": 0.7136488440000001
  },
  {
    "from": "GBR",
    "to": "LUX",
    "value": 0.347723973
  },
  {
    "from": "GBR",
    "to": "LVA",
    "value": 0.47607938699999997
  },
  {
    "from": "GBR",
    "to": "MAC",
    "value": 0.16928025
  },
  {
    "from": "GBR",
    "to": "MAR",
    "value": 0.6177010940000001
  },
  {
    "from": "GBR",
    "to": "MEX",
    "value": 1.371895693
  },
  {
    "from": "GBR",
    "to": "MKD",
    "value": 1.3866108430000001
  },
  {
    "from": "GBR",
    "to": "MLT",
    "value": 0.572633648
  },
  {
    "from": "GBR",
    "to": "MYS",
    "value": 1.796279547
  },
  {
    "from": "GBR",
    "to": "NGA",
    "value": 1.422550844
  },
  {
    "from": "GBR",
    "to": "NLD",
    "value": 25.168776
  },
  {
    "from": "GBR",
    "to": "NOR",
    "value": 5.1768385939999995
  },
  {
    "from": "GBR",
    "to": "NZL",
    "value": 0.890783287
  },
  {
    "from": "GBR",
    "to": "OMN",
    "value": 0.525584324
  },
  {
    "from": "GBR",
    "to": "PAK",
    "value": 0.685986688
  },
  {
    "from": "GBR",
    "to": "PAN",
    "value": 0.130469001
  },
  {
    "from": "GBR",
    "to": "PER",
    "value": 0.178417548
  },
  {
    "from": "GBR",
    "to": "PHL",
    "value": 0.654507511
  },
  {
    "from": "GBR",
    "to": "POL",
    "value": 5.8984848439999995
  },
  {
    "from": "GBR",
    "to": "PRT",
    "value": 2.0619301880000003
  },
  {
    "from": "GBR",
    "to": "QAT",
    "value": 2.037583631
  },
  {
    "from": "GBR",
    "to": "ROU",
    "value": 1.5332101699999998
  },
  {
    "from": "GBR",
    "to": "RUS",
    "value": 2.843594059
  },
  {
    "from": "GBR",
    "to": "SAU",
    "value": 3.0943073909999996
  },
  {
    "from": "GBR",
    "to": "SEN",
    "value": 0.11913166
  },
  {
    "from": "GBR",
    "to": "SGP",
    "value": 5.96235968
  },
  {
    "from": "GBR",
    "to": "SRB",
    "value": 0.257968054
  },
  {
    "from": "GBR",
    "to": "SVK",
    "value": 1.23610784
  },
  {
    "from": "GBR",
    "to": "SVN",
    "value": 0.409644164
  },
  {
    "from": "GBR",
    "to": "SWE",
    "value": 5.908783938
  },
  {
    "from": "GBR",
    "to": "THA",
    "value": 1.465819383
  },
  {
    "from": "GBR",
    "to": "TTO",
    "value": 0.187687941
  },
  {
    "from": "GBR",
    "to": "TUN",
    "value": 0.20214077
  },
  {
    "from": "GBR",
    "to": "TUR",
    "value": 6.224930375
  },
  {
    "from": "GBR",
    "to": "TWN",
    "value": 1.732483293
  },
  {
    "from": "GBR",
    "to": "TZA",
    "value": 0.119438706
  },
  {
    "from": "GBR",
    "to": "UKR",
    "value": 0.706105117
  },
  {
    "from": "GBR",
    "to": "USA",
    "value": 51.74750675
  },
  {
    "from": "GBR",
    "to": "VNM",
    "value": 0.743301172
  },
  {
    "from": "GBR",
    "to": "ZAF",
    "value": 1.536569773
  },
  {
    "from": "GEO",
    "to": "ARM",
    "value": 0.184785172
  },
  {
    "from": "GEO",
    "to": "AZE",
    "value": 0.44120545699999997
  },
  {
    "from": "GEO",
    "to": "BGR",
    "value": 0.39060324
  },
  {
    "from": "GEO",
    "to": "CHE",
    "value": 0.198761375
  },
  {
    "from": "GEO",
    "to": "CHN",
    "value": 0.499159684
  },
  {
    "from": "GEO",
    "to": "RUS",
    "value": 0.45974259
  },
  {
    "from": "GEO",
    "to": "TUR",
    "value": 0.227561453
  },
  {
    "from": "GEO",
    "to": "UKR",
    "value": 0.215476358
  },
  {
    "from": "GEO",
    "to": "USA",
    "value": 0.12582828599999998
  },
  {
    "from": "GHA",
    "to": "ARE",
    "value": 1.6357275009999999
  },
  {
    "from": "GHA",
    "to": "AUS",
    "value": 0.18831429500000002
  },
  {
    "from": "GHA",
    "to": "BFA",
    "value": 0.254850523
  },
  {
    "from": "GHA",
    "to": "CHE",
    "value": 3.07485993
  },
  {
    "from": "GHA",
    "to": "CHN",
    "value": 1.528248477
  },
  {
    "from": "GHA",
    "to": "DEU",
    "value": 0.29324407799999996
  },
  {
    "from": "GHA",
    "to": "ESP",
    "value": 0.189868984
  },
  {
    "from": "GHA",
    "to": "FRA",
    "value": 0.289426438
  },
  {
    "from": "GHA",
    "to": "GBR",
    "value": 0.193677695
  },
  {
    "from": "GHA",
    "to": "IND",
    "value": 1.1799698589999998
  },
  {
    "from": "GHA",
    "to": "ITA",
    "value": 0.155353109
  },
  {
    "from": "GHA",
    "to": "JPN",
    "value": 0.12394960000000001
  },
  {
    "from": "GHA",
    "to": "MYS",
    "value": 0.19275764499999998
  },
  {
    "from": "GHA",
    "to": "NLD",
    "value": 0.6978578440000001
  },
  {
    "from": "GHA",
    "to": "SEN",
    "value": 0.101885054
  },
  {
    "from": "GHA",
    "to": "SGP",
    "value": 0.11536974
  },
  {
    "from": "GHA",
    "to": "TGO",
    "value": 0.11956506600000001
  },
  {
    "from": "GHA",
    "to": "THA",
    "value": 0.130733465
  },
  {
    "from": "GHA",
    "to": "TUR",
    "value": 0.28982953899999997
  },
  {
    "from": "GHA",
    "to": "UKR",
    "value": 0.119618192
  },
  {
    "from": "GHA",
    "to": "USA",
    "value": 0.6763193279999999
  },
  {
    "from": "GHA",
    "to": "VNM",
    "value": 0.21704251500000002
  },
  {
    "from": "GHA",
    "to": "ZAF",
    "value": 0.515376902
  },
  {
    "from": "GIN",
    "to": "ARE",
    "value": 6.806104093999999
  },
  {
    "from": "GIN",
    "to": "BEL",
    "value": 0.253503092
  },
  {
    "from": "GIN",
    "to": "CHE",
    "value": 0.27698960600000005
  },
  {
    "from": "GIN",
    "to": "CHN",
    "value": 2.1311025499999996
  },
  {
    "from": "GIN",
    "to": "DEU",
    "value": 0.130569818
  },
  {
    "from": "GIN",
    "to": "ESP",
    "value": 0.173670248
  },
  {
    "from": "GIN",
    "to": "IND",
    "value": 0.9848034059999999
  },
  {
    "from": "GIN",
    "to": "IRL",
    "value": 0.122602809
  },
  {
    "from": "GIN",
    "to": "TUR",
    "value": 0.161708994
  },
  {
    "from": "GIN",
    "to": "UKR",
    "value": 0.125692247
  },
  {
    "from": "GMB",
    "to": "UGA",
    "value": 0.212871328
  },
  {
    "from": "GNB",
    "to": "IND",
    "value": 0.123656051
  },
  {
    "from": "GNQ",
    "to": "CHN",
    "value": 1.013270603
  },
  {
    "from": "GNQ",
    "to": "ESP",
    "value": 0.36653513299999996
  },
  {
    "from": "GNQ",
    "to": "IND",
    "value": 0.31544542999999997
  },
  {
    "from": "GNQ",
    "to": "KOR",
    "value": 0.128012637
  },
  {
    "from": "GNQ",
    "to": "PRT",
    "value": 0.348445569
  },
  {
    "from": "GNQ",
    "to": "USA",
    "value": 0.114467363
  },
  {
    "from": "GRC",
    "to": "ALB",
    "value": 0.543178938
  },
  {
    "from": "GRC",
    "to": "ARE",
    "value": 0.265850777
  },
  {
    "from": "GRC",
    "to": "AUS",
    "value": 0.248294925
  },
  {
    "from": "GRC",
    "to": "AUT",
    "value": 0.421626492
  },
  {
    "from": "GRC",
    "to": "BEL",
    "value": 0.385520949
  },
  {
    "from": "GRC",
    "to": "BGR",
    "value": 1.722597531
  },
  {
    "from": "GRC",
    "to": "CAN",
    "value": 0.219403035
  },
  {
    "from": "GRC",
    "to": "CHE",
    "value": 0.23477610000000002
  },
  {
    "from": "GRC",
    "to": "CHN",
    "value": 0.9989454059999999
  },
  {
    "from": "GRC",
    "to": "CYP",
    "value": 2.001782156
  },
  {
    "from": "GRC",
    "to": "CZE",
    "value": 0.32170198499999997
  },
  {
    "from": "GRC",
    "to": "DEU",
    "value": 2.6129878829999997
  },
  {
    "from": "GRC",
    "to": "DNK",
    "value": 0.32294170899999997
  },
  {
    "from": "GRC",
    "to": "DZA",
    "value": 0.145421461
  },
  {
    "from": "GRC",
    "to": "EGY",
    "value": 0.651827594
  },
  {
    "from": "GRC",
    "to": "ESP",
    "value": 1.2539858130000001
  },
  {
    "from": "GRC",
    "to": "FRA",
    "value": 2.156061344
  },
  {
    "from": "GRC",
    "to": "GBR",
    "value": 1.341111492
  },
  {
    "from": "GRC",
    "to": "GIB",
    "value": 0.49637685200000004
  },
  {
    "from": "GRC",
    "to": "HRV",
    "value": 0.296276078
  },
  {
    "from": "GRC",
    "to": "HUN",
    "value": 0.26233308
  },
  {
    "from": "GRC",
    "to": "IND",
    "value": 0.109585621
  },
  {
    "from": "GRC",
    "to": "IRL",
    "value": 0.120620426
  },
  {
    "from": "GRC",
    "to": "ISR",
    "value": 0.458325094
  },
  {
    "from": "GRC",
    "to": "ITA",
    "value": 3.393279
  },
  {
    "from": "GRC",
    "to": "JPN",
    "value": 0.49099818900000003
  },
  {
    "from": "GRC",
    "to": "KOR",
    "value": 0.8268063440000001
  },
  {
    "from": "GRC",
    "to": "LBN",
    "value": 0.7929605550000001
  },
  {
    "from": "GRC",
    "to": "LBR",
    "value": 0.12048527499999999
  },
  {
    "from": "GRC",
    "to": "LBY",
    "value": 0.719058148
  },
  {
    "from": "GRC",
    "to": "MEX",
    "value": 0.123753558
  },
  {
    "from": "GRC",
    "to": "MHL",
    "value": 0.110097543
  },
  {
    "from": "GRC",
    "to": "MKD",
    "value": 0.585334969
  },
  {
    "from": "GRC",
    "to": "MLT",
    "value": 0.207658375
  },
  {
    "from": "GRC",
    "to": "MNE",
    "value": 0.101190395
  },
  {
    "from": "GRC",
    "to": "NGA",
    "value": 0.17800956599999998
  },
  {
    "from": "GRC",
    "to": "NLD",
    "value": 0.8544267929999999
  },
  {
    "from": "GRC",
    "to": "POL",
    "value": 0.7323415919999999
  },
  {
    "from": "GRC",
    "to": "PRT",
    "value": 0.183366253
  },
  {
    "from": "GRC",
    "to": "ROU",
    "value": 1.3169302109999999
  },
  {
    "from": "GRC",
    "to": "RUS",
    "value": 0.20458182
  },
  {
    "from": "GRC",
    "to": "SAU",
    "value": 0.41820321899999996
  },
  {
    "from": "GRC",
    "to": "SGP",
    "value": 0.115523314
  },
  {
    "from": "GRC",
    "to": "SRB",
    "value": 0.371765705
  },
  {
    "from": "GRC",
    "to": "SVK",
    "value": 0.151069411
  },
  {
    "from": "GRC",
    "to": "SVN",
    "value": 0.366825211
  },
  {
    "from": "GRC",
    "to": "SWE",
    "value": 0.205805252
  },
  {
    "from": "GRC",
    "to": "TGO",
    "value": 0.115337835
  },
  {
    "from": "GRC",
    "to": "TUN",
    "value": 0.205480029
  },
  {
    "from": "GRC",
    "to": "TUR",
    "value": 1.5576955
  },
  {
    "from": "GRC",
    "to": "UKR",
    "value": 0.268778563
  },
  {
    "from": "GRC",
    "to": "USA",
    "value": 1.3734237660000002
  },
  {
    "from": "GRL",
    "to": "CHN",
    "value": 0.255146469
  },
  {
    "from": "GRL",
    "to": "DNK",
    "value": 0.697159742
  },
  {
    "from": "GTM",
    "to": "ARE",
    "value": 0.237571428
  },
  {
    "from": "GTM",
    "to": "CAN",
    "value": 0.376762727
  },
  {
    "from": "GTM",
    "to": "CHN",
    "value": 0.23162866399999998
  },
  {
    "from": "GTM",
    "to": "CRI",
    "value": 0.44720824
  },
  {
    "from": "GTM",
    "to": "DEU",
    "value": 0.105692801
  },
  {
    "from": "GTM",
    "to": "DOM",
    "value": 0.17158747
  },
  {
    "from": "GTM",
    "to": "EGY",
    "value": 0.135393661
  },
  {
    "from": "GTM",
    "to": "ESP",
    "value": 0.21788074600000001
  },
  {
    "from": "GTM",
    "to": "HND",
    "value": 1.018351441
  },
  {
    "from": "GTM",
    "to": "ITA",
    "value": 0.18946381299999998
  },
  {
    "from": "GTM",
    "to": "JPN",
    "value": 0.166565156
  },
  {
    "from": "GTM",
    "to": "MEX",
    "value": 0.465899195
  },
  {
    "from": "GTM",
    "to": "NIC",
    "value": 0.6611207149999999
  },
  {
    "from": "GTM",
    "to": "NLD",
    "value": 0.370996191
  },
  {
    "from": "GTM",
    "to": "PAN",
    "value": 0.21493218900000002
  },
  {
    "from": "GTM",
    "to": "SAU",
    "value": 0.32442407500000003
  },
  {
    "from": "GTM",
    "to": "SLV",
    "value": 1.3158341880000002
  },
  {
    "from": "GTM",
    "to": "USA",
    "value": 3.871193469
  },
  {
    "from": "GUY",
    "to": "ARE",
    "value": 0.179382
  },
  {
    "from": "GUY",
    "to": "BRB",
    "value": 0.136728259
  },
  {
    "from": "GUY",
    "to": "CAN",
    "value": 0.387987588
  },
  {
    "from": "GUY",
    "to": "CHN",
    "value": 0.13985545600000002
  },
  {
    "from": "GUY",
    "to": "JAM",
    "value": 0.175202988
  },
  {
    "from": "GUY",
    "to": "SGP",
    "value": 0.126102454
  },
  {
    "from": "GUY",
    "to": "TTO",
    "value": 0.282047283
  },
  {
    "from": "GUY",
    "to": "USA",
    "value": 0.779296781
  },
  {
    "from": "HKG",
    "to": "ARE",
    "value": 2.295452063
  },
  {
    "from": "HKG",
    "to": "AUS",
    "value": 0.9332681700000001
  },
  {
    "from": "HKG",
    "to": "AUT",
    "value": 0.114066276
  },
  {
    "from": "HKG",
    "to": "BEL",
    "value": 0.486926352
  },
  {
    "from": "HKG",
    "to": "BGD",
    "value": 1.289152413
  },
  {
    "from": "HKG",
    "to": "BGR",
    "value": 0.124868203
  },
  {
    "from": "HKG",
    "to": "BRA",
    "value": 0.738673573
  },
  {
    "from": "HKG",
    "to": "CAN",
    "value": 0.5149256489999999
  },
  {
    "from": "HKG",
    "to": "CHE",
    "value": 12.080887781
  },
  {
    "from": "HKG",
    "to": "CHN",
    "value": 26.00116575
  },
  {
    "from": "HKG",
    "to": "CRI",
    "value": 0.120447004
  },
  {
    "from": "HKG",
    "to": "CZE",
    "value": 0.111171203
  },
  {
    "from": "HKG",
    "to": "DEU",
    "value": 1.9725487860000002
  },
  {
    "from": "HKG",
    "to": "DNK",
    "value": 0.124417552
  },
  {
    "from": "HKG",
    "to": "DZA",
    "value": 0.13093279700000002
  },
  {
    "from": "HKG",
    "to": "EGY",
    "value": 0.126128492
  },
  {
    "from": "HKG",
    "to": "ESP",
    "value": 0.392444104
  },
  {
    "from": "HKG",
    "to": "FRA",
    "value": 0.6844760409999999
  },
  {
    "from": "HKG",
    "to": "GBR",
    "value": 14.855387959000002
  },
  {
    "from": "HKG",
    "to": "GTM",
    "value": 0.244114775
  },
  {
    "from": "HKG",
    "to": "HUN",
    "value": 1.2107914240000002
  },
  {
    "from": "HKG",
    "to": "IDN",
    "value": 2.795639875
  },
  {
    "from": "HKG",
    "to": "IND",
    "value": 14.286758438
  },
  {
    "from": "HKG",
    "to": "IRL",
    "value": 0.130932114
  },
  {
    "from": "HKG",
    "to": "ISR",
    "value": 1.995804439
  },
  {
    "from": "HKG",
    "to": "ITA",
    "value": 0.485913195
  },
  {
    "from": "HKG",
    "to": "JPN",
    "value": 1.824179906
  },
  {
    "from": "HKG",
    "to": "KAZ",
    "value": 0.176309135
  },
  {
    "from": "HKG",
    "to": "KHM",
    "value": 0.51111723
  },
  {
    "from": "HKG",
    "to": "KOR",
    "value": 1.778204313
  },
  {
    "from": "HKG",
    "to": "LBN",
    "value": 0.199562305
  },
  {
    "from": "HKG",
    "to": "LKA",
    "value": 0.240239873
  },
  {
    "from": "HKG",
    "to": "MAC",
    "value": 1.555989137
  },
  {
    "from": "HKG",
    "to": "MEX",
    "value": 0.720091777
  },
  {
    "from": "HKG",
    "to": "MMR",
    "value": 0.315209781
  },
  {
    "from": "HKG",
    "to": "MYS",
    "value": 3.607873398
  },
  {
    "from": "HKG",
    "to": "NGA",
    "value": 0.28623335600000005
  },
  {
    "from": "HKG",
    "to": "NLD",
    "value": 5.724360895999999
  },
  {
    "from": "HKG",
    "to": "NOR",
    "value": 0.11171693799999999
  },
  {
    "from": "HKG",
    "to": "NPL",
    "value": 0.130336776
  },
  {
    "from": "HKG",
    "to": "NZL",
    "value": 0.117124375
  },
  {
    "from": "HKG",
    "to": "PAK",
    "value": 0.201232465
  },
  {
    "from": "HKG",
    "to": "PAN",
    "value": 0.153081348
  },
  {
    "from": "HKG",
    "to": "PHL",
    "value": 2.8396019
  },
  {
    "from": "HKG",
    "to": "POL",
    "value": 0.268800847
  },
  {
    "from": "HKG",
    "to": "PRT",
    "value": 0.114466955
  },
  {
    "from": "HKG",
    "to": "QAT",
    "value": 0.60270023
  },
  {
    "from": "HKG",
    "to": "RUS",
    "value": 0.677573828
  },
  {
    "from": "HKG",
    "to": "SAU",
    "value": 0.483698946
  },
  {
    "from": "HKG",
    "to": "SEN",
    "value": 0.202984766
  },
  {
    "from": "HKG",
    "to": "SGP",
    "value": 4.505120652
  },
  {
    "from": "HKG",
    "to": "SRB",
    "value": 0.132968234
  },
  {
    "from": "HKG",
    "to": "SWE",
    "value": 0.23756772
  },
  {
    "from": "HKG",
    "to": "TGO",
    "value": 0.130113262
  },
  {
    "from": "HKG",
    "to": "THA",
    "value": 2.592299836
  },
  {
    "from": "HKG",
    "to": "TUN",
    "value": 0.242957125
  },
  {
    "from": "HKG",
    "to": "TUR",
    "value": 0.400560914
  },
  {
    "from": "HKG",
    "to": "TWN",
    "value": 2.089542648
  },
  {
    "from": "HKG",
    "to": "TZA",
    "value": 0.10377676300000001
  },
  {
    "from": "HKG",
    "to": "USA",
    "value": 4.04033193
  },
  {
    "from": "HKG",
    "to": "VNM",
    "value": 2.027984281
  },
  {
    "from": "HKG",
    "to": "ZAF",
    "value": 0.19126717000000001
  },
  {
    "from": "HND",
    "to": "CAN",
    "value": 0.279978664
  },
  {
    "from": "HND",
    "to": "CRI",
    "value": 0.11198025199999999
  },
  {
    "from": "HND",
    "to": "DEU",
    "value": 0.350848336
  },
  {
    "from": "HND",
    "to": "DOM",
    "value": 0.105257971
  },
  {
    "from": "HND",
    "to": "GBR",
    "value": 0.14696092000000002
  },
  {
    "from": "HND",
    "to": "GTM",
    "value": 0.47716396899999997
  },
  {
    "from": "HND",
    "to": "ITA",
    "value": 0.104092648
  },
  {
    "from": "HND",
    "to": "MEX",
    "value": 0.28529920400000003
  },
  {
    "from": "HND",
    "to": "NIC",
    "value": 0.459106044
  },
  {
    "from": "HND",
    "to": "NLD",
    "value": 0.258146432
  },
  {
    "from": "HND",
    "to": "SLV",
    "value": 0.6570072929999999
  },
  {
    "from": "HND",
    "to": "TWN",
    "value": 0.104342527
  },
  {
    "from": "HND",
    "to": "USA",
    "value": 3.9648365
  },
  {
    "from": "HRV",
    "to": "AUT",
    "value": 1.059366195
  },
  {
    "from": "HRV",
    "to": "BEL",
    "value": 0.307535768
  },
  {
    "from": "HRV",
    "to": "BGR",
    "value": 0.228613922
  },
  {
    "from": "HRV",
    "to": "BIH",
    "value": 1.347408031
  },
  {
    "from": "HRV",
    "to": "CAN",
    "value": 0.106297587
  },
  {
    "from": "HRV",
    "to": "CHE",
    "value": 0.27435289500000004
  },
  {
    "from": "HRV",
    "to": "CHN",
    "value": 0.139069945
  },
  {
    "from": "HRV",
    "to": "CZE",
    "value": 0.285246597
  },
  {
    "from": "HRV",
    "to": "DEU",
    "value": 2.175000813
  },
  {
    "from": "HRV",
    "to": "ESP",
    "value": 0.34284127000000003
  },
  {
    "from": "HRV",
    "to": "FRA",
    "value": 0.529415579
  },
  {
    "from": "HRV",
    "to": "GBR",
    "value": 0.306699495
  },
  {
    "from": "HRV",
    "to": "HUN",
    "value": 1.260328375
  },
  {
    "from": "HRV",
    "to": "ITA",
    "value": 2.107731938
  },
  {
    "from": "HRV",
    "to": "LUX",
    "value": 0.14606382
  },
  {
    "from": "HRV",
    "to": "MKD",
    "value": 0.155388141
  },
  {
    "from": "HRV",
    "to": "MNE",
    "value": 0.205267578
  },
  {
    "from": "HRV",
    "to": "NLD",
    "value": 0.290154895
  },
  {
    "from": "HRV",
    "to": "POL",
    "value": 0.316345186
  },
  {
    "from": "HRV",
    "to": "ROU",
    "value": 0.35614457400000005
  },
  {
    "from": "HRV",
    "to": "RUS",
    "value": 0.238763188
  },
  {
    "from": "HRV",
    "to": "SRB",
    "value": 0.897802938
  },
  {
    "from": "HRV",
    "to": "SVK",
    "value": 0.167395856
  },
  {
    "from": "HRV",
    "to": "SVN",
    "value": 1.72815525
  },
  {
    "from": "HRV",
    "to": "SWE",
    "value": 0.169670365
  },
  {
    "from": "HRV",
    "to": "TUR",
    "value": 0.24646448399999998
  },
  {
    "from": "HRV",
    "to": "USA",
    "value": 0.6021807659999999
  },
  {
    "from": "HTI",
    "to": "USA",
    "value": 0.851829321
  },
  {
    "from": "HUN",
    "to": "ARE",
    "value": 0.304278782
  },
  {
    "from": "HUN",
    "to": "ARG",
    "value": 0.156577524
  },
  {
    "from": "HUN",
    "to": "AUS",
    "value": 0.437657968
  },
  {
    "from": "HUN",
    "to": "AUT",
    "value": 4.9503345
  },
  {
    "from": "HUN",
    "to": "BEL",
    "value": 2.9457168339999997
  },
  {
    "from": "HUN",
    "to": "BGR",
    "value": 1.3621007269999998
  },
  {
    "from": "HUN",
    "to": "BIH",
    "value": 0.355858203
  },
  {
    "from": "HUN",
    "to": "BLR",
    "value": 0.12245655100000001
  },
  {
    "from": "HUN",
    "to": "BRA",
    "value": 0.256478954
  },
  {
    "from": "HUN",
    "to": "CAN",
    "value": 0.38740122
  },
  {
    "from": "HUN",
    "to": "CHE",
    "value": 1.338412173
  },
  {
    "from": "HUN",
    "to": "CHN",
    "value": 2.164566494
  },
  {
    "from": "HUN",
    "to": "CZE",
    "value": 4.562458406
  },
  {
    "from": "HUN",
    "to": "DEU",
    "value": 31.442669625
  },
  {
    "from": "HUN",
    "to": "DNK",
    "value": 0.760141441
  },
  {
    "from": "HUN",
    "to": "EGY",
    "value": 0.26015662700000003
  },
  {
    "from": "HUN",
    "to": "ESP",
    "value": 3.4349226579999996
  },
  {
    "from": "HUN",
    "to": "EST",
    "value": 0.105419963
  },
  {
    "from": "HUN",
    "to": "FIN",
    "value": 0.47276811700000004
  },
  {
    "from": "HUN",
    "to": "FRA",
    "value": 4.9723823629999995
  },
  {
    "from": "HUN",
    "to": "GBR",
    "value": 3.646205826
  },
  {
    "from": "HUN",
    "to": "GRC",
    "value": 0.585636301
  },
  {
    "from": "HUN",
    "to": "HKG",
    "value": 0.342511628
  },
  {
    "from": "HUN",
    "to": "HRV",
    "value": 1.987353563
  },
  {
    "from": "HUN",
    "to": "IND",
    "value": 0.28633462800000004
  },
  {
    "from": "HUN",
    "to": "IRL",
    "value": 0.35168415399999997
  },
  {
    "from": "HUN",
    "to": "ISR",
    "value": 0.365883951
  },
  {
    "from": "HUN",
    "to": "ITA",
    "value": 5.866321
  },
  {
    "from": "HUN",
    "to": "JPN",
    "value": 0.7928271800000001
  },
  {
    "from": "HUN",
    "to": "KAZ",
    "value": 0.170057859
  },
  {
    "from": "HUN",
    "to": "KOR",
    "value": 0.6052995640000001
  },
  {
    "from": "HUN",
    "to": "LTU",
    "value": 0.270128064
  },
  {
    "from": "HUN",
    "to": "LUX",
    "value": 0.140897369
  },
  {
    "from": "HUN",
    "to": "LVA",
    "value": 0.230943807
  },
  {
    "from": "HUN",
    "to": "MAR",
    "value": 0.19046789
  },
  {
    "from": "HUN",
    "to": "MDA",
    "value": 0.10087242
  },
  {
    "from": "HUN",
    "to": "MEX",
    "value": 0.8289102190000001
  },
  {
    "from": "HUN",
    "to": "MKD",
    "value": 0.386631058
  },
  {
    "from": "HUN",
    "to": "MYS",
    "value": 0.16299206400000002
  },
  {
    "from": "HUN",
    "to": "NLD",
    "value": 3.999475883
  },
  {
    "from": "HUN",
    "to": "NOR",
    "value": 0.33240661800000004
  },
  {
    "from": "HUN",
    "to": "POL",
    "value": 4.715415516
  },
  {
    "from": "HUN",
    "to": "PRT",
    "value": 0.575945993
  },
  {
    "from": "HUN",
    "to": "ROU",
    "value": 6.278655
  },
  {
    "from": "HUN",
    "to": "RUS",
    "value": 1.946694297
  },
  {
    "from": "HUN",
    "to": "SAU",
    "value": 0.267964604
  },
  {
    "from": "HUN",
    "to": "SGP",
    "value": 0.2826787
  },
  {
    "from": "HUN",
    "to": "SRB",
    "value": 1.914442625
  },
  {
    "from": "HUN",
    "to": "SVK",
    "value": 5.437910906000001
  },
  {
    "from": "HUN",
    "to": "SVN",
    "value": 1.177611594
  },
  {
    "from": "HUN",
    "to": "SWE",
    "value": 1.858999079
  },
  {
    "from": "HUN",
    "to": "THA",
    "value": 0.183669482
  },
  {
    "from": "HUN",
    "to": "TUR",
    "value": 2.070275273
  },
  {
    "from": "HUN",
    "to": "TWN",
    "value": 0.254580246
  },
  {
    "from": "HUN",
    "to": "UKR",
    "value": 2.205080156
  },
  {
    "from": "HUN",
    "to": "USA",
    "value": 3.9259625430000002
  },
  {
    "from": "HUN",
    "to": "UZB",
    "value": 0.129529065
  },
  {
    "from": "HUN",
    "to": "VNM",
    "value": 0.277305635
  },
  {
    "from": "HUN",
    "to": "ZAF",
    "value": 0.17582235999999998
  },
  {
    "from": "IDN",
    "to": "AGO",
    "value": 0.10021859699999999
  },
  {
    "from": "IDN",
    "to": "ARE",
    "value": 1.413543094
  },
  {
    "from": "IDN",
    "to": "ARG",
    "value": 0.235524059
  },
  {
    "from": "IDN",
    "to": "AUS",
    "value": 3.034141688
  },
  {
    "from": "IDN",
    "to": "AUT",
    "value": 0.242712905
  },
  {
    "from": "IDN",
    "to": "BEL",
    "value": 0.943096008
  },
  {
    "from": "IDN",
    "to": "BEN",
    "value": 0.141903302
  },
  {
    "from": "IDN",
    "to": "BGD",
    "value": 1.685807781
  },
  {
    "from": "IDN",
    "to": "BGR",
    "value": 0.144715137
  },
  {
    "from": "IDN",
    "to": "BRA",
    "value": 1.148591953
  },
  {
    "from": "IDN",
    "to": "BRN",
    "value": 0.175431656
  },
  {
    "from": "IDN",
    "to": "CAN",
    "value": 1.109170953
  },
  {
    "from": "IDN",
    "to": "CHE",
    "value": 2.597526656
  },
  {
    "from": "IDN",
    "to": "CHL",
    "value": 0.17293909
  },
  {
    "from": "IDN",
    "to": "CHN",
    "value": 32.583842
  },
  {
    "from": "IDN",
    "to": "COL",
    "value": 0.16541790599999998
  },
  {
    "from": "IDN",
    "to": "CZE",
    "value": 0.285438211
  },
  {
    "from": "IDN",
    "to": "DEU",
    "value": 3.270534875
  },
  {
    "from": "IDN",
    "to": "DJI",
    "value": 0.19559474400000001
  },
  {
    "from": "IDN",
    "to": "DNK",
    "value": 0.198005757
  },
  {
    "from": "IDN",
    "to": "DZA",
    "value": 0.154291472
  },
  {
    "from": "IDN",
    "to": "EGY",
    "value": 1.160116297
  },
  {
    "from": "IDN",
    "to": "ESP",
    "value": 1.811188016
  },
  {
    "from": "IDN",
    "to": "EST",
    "value": 0.211352667
  },
  {
    "from": "IDN",
    "to": "ETH",
    "value": 0.11542495
  },
  {
    "from": "IDN",
    "to": "FIN",
    "value": 0.15851325
  },
  {
    "from": "IDN",
    "to": "FRA",
    "value": 1.070560672
  },
  {
    "from": "IDN",
    "to": "GBR",
    "value": 1.7292854450000001
  },
  {
    "from": "IDN",
    "to": "GHA",
    "value": 0.135084408
  },
  {
    "from": "IDN",
    "to": "GRC",
    "value": 0.23613520999999998
  },
  {
    "from": "IDN",
    "to": "HKG",
    "value": 2.074767656
  },
  {
    "from": "IDN",
    "to": "HTI",
    "value": 0.14063568799999998
  },
  {
    "from": "IDN",
    "to": "HUN",
    "value": 0.11255506600000001
  },
  {
    "from": "IDN",
    "to": "IND",
    "value": 10.9946835
  },
  {
    "from": "IDN",
    "to": "IRL",
    "value": 0.140634206
  },
  {
    "from": "IDN",
    "to": "IRN",
    "value": 0.19826005100000002
  },
  {
    "from": "IDN",
    "to": "IRQ",
    "value": 0.188112246
  },
  {
    "from": "IDN",
    "to": "ISR",
    "value": 0.146431491
  },
  {
    "from": "IDN",
    "to": "ITA",
    "value": 2.106567617
  },
  {
    "from": "IDN",
    "to": "JOR",
    "value": 0.11350024
  },
  {
    "from": "IDN",
    "to": "JPN",
    "value": 14.392268
  },
  {
    "from": "IDN",
    "to": "KEN",
    "value": 0.39856896
  },
  {
    "from": "IDN",
    "to": "KHM",
    "value": 0.596053594
  },
  {
    "from": "IDN",
    "to": "KOR",
    "value": 7.18638925
  },
  {
    "from": "IDN",
    "to": "KWT",
    "value": 0.205108655
  },
  {
    "from": "IDN",
    "to": "LKA",
    "value": 0.342057273
  },
  {
    "from": "IDN",
    "to": "MEX",
    "value": 1.171005094
  },
  {
    "from": "IDN",
    "to": "MMR",
    "value": 1.105324299
  },
  {
    "from": "IDN",
    "to": "MRT",
    "value": 0.12692672800000002
  },
  {
    "from": "IDN",
    "to": "MYS",
    "value": 8.18414525
  },
  {
    "from": "IDN",
    "to": "NGA",
    "value": 0.44668127
  },
  {
    "from": "IDN",
    "to": "NLD",
    "value": 3.171035875
  },
  {
    "from": "IDN",
    "to": "NOR",
    "value": 0.14565493799999998
  },
  {
    "from": "IDN",
    "to": "NZL",
    "value": 0.579951234
  },
  {
    "from": "IDN",
    "to": "OMN",
    "value": 0.18406504199999998
  },
  {
    "from": "IDN",
    "to": "PAK",
    "value": 2.427531406
  },
  {
    "from": "IDN",
    "to": "PER",
    "value": 0.22838133
  },
  {
    "from": "IDN",
    "to": "PHL",
    "value": 6.370735375
  },
  {
    "from": "IDN",
    "to": "PNG",
    "value": 0.1390066
  },
  {
    "from": "IDN",
    "to": "POL",
    "value": 0.6905407929999999
  },
  {
    "from": "IDN",
    "to": "PRT",
    "value": 0.123790238
  },
  {
    "from": "IDN",
    "to": "QAT",
    "value": 0.205021592
  },
  {
    "from": "IDN",
    "to": "ROU",
    "value": 0.13346392999999998
  },
  {
    "from": "IDN",
    "to": "RUS",
    "value": 1.236505102
  },
  {
    "from": "IDN",
    "to": "SAU",
    "value": 1.698220523
  },
  {
    "from": "IDN",
    "to": "SDN",
    "value": 0.11310954499999999
  },
  {
    "from": "IDN",
    "to": "SGP",
    "value": 12.65889625
  },
  {
    "from": "IDN",
    "to": "SVN",
    "value": 0.126310867
  },
  {
    "from": "IDN",
    "to": "SWE",
    "value": 0.207077399
  },
  {
    "from": "IDN",
    "to": "TGO",
    "value": 0.138014365
  },
  {
    "from": "IDN",
    "to": "THA",
    "value": 5.554792375
  },
  {
    "from": "IDN",
    "to": "TLS",
    "value": 0.221388894
  },
  {
    "from": "IDN",
    "to": "TUR",
    "value": 1.1848961089999999
  },
  {
    "from": "IDN",
    "to": "TWN",
    "value": 4.3950535
  },
  {
    "from": "IDN",
    "to": "TZA",
    "value": 0.244098803
  },
  {
    "from": "IDN",
    "to": "UGA",
    "value": 0.159255
  },
  {
    "from": "IDN",
    "to": "UKR",
    "value": 0.27082445899999996
  },
  {
    "from": "IDN",
    "to": "USA",
    "value": 19.548152875
  },
  {
    "from": "IDN",
    "to": "VNM",
    "value": 5.193435688
  },
  {
    "from": "IDN",
    "to": "YEM",
    "value": 0.129935575
  },
  {
    "from": "IDN",
    "to": "ZAF",
    "value": 0.625279324
  },
  {
    "from": "IND",
    "to": "AFG",
    "value": 0.855240172
  },
  {
    "from": "IND",
    "to": "AGO",
    "value": 0.241072748
  },
  {
    "from": "IND",
    "to": "ARE",
    "value": 18.05128
  },
  {
    "from": "IND",
    "to": "ARG",
    "value": 0.798321125
  },
  {
    "from": "IND",
    "to": "AUS",
    "value": 3.709845438
  },
  {
    "from": "IND",
    "to": "AUT",
    "value": 0.6906167750000001
  },
  {
    "from": "IND",
    "to": "BEL",
    "value": 4.187516438
  },
  {
    "from": "IND",
    "to": "BEN",
    "value": 0.439317804
  },
  {
    "from": "IND",
    "to": "BFA",
    "value": 0.217503353
  },
  {
    "from": "IND",
    "to": "BGD",
    "value": 7.9126915
  },
  {
    "from": "IND",
    "to": "BGR",
    "value": 0.173233693
  },
  {
    "from": "IND",
    "to": "BHR",
    "value": 0.45701139500000004
  },
  {
    "from": "IND",
    "to": "BLR",
    "value": 0.121648695
  },
  {
    "from": "IND",
    "to": "BOL",
    "value": 0.144130596
  },
  {
    "from": "IND",
    "to": "BRA",
    "value": 4.136344391
  },
  {
    "from": "IND",
    "to": "BTN",
    "value": 0.623046359
  },
  {
    "from": "IND",
    "to": "BWA",
    "value": 0.16240764300000002
  },
  {
    "from": "IND",
    "to": "CAN",
    "value": 3.18199743
  },
  {
    "from": "IND",
    "to": "CHE",
    "value": 1.780508461
  },
  {
    "from": "IND",
    "to": "CHL",
    "value": 0.768623811
  },
  {
    "from": "IND",
    "to": "CHN",
    "value": 18.507356
  },
  {
    "from": "IND",
    "to": "CIV",
    "value": 0.499074081
  },
  {
    "from": "IND",
    "to": "CMR",
    "value": 0.25387664
  },
  {
    "from": "IND",
    "to": "COD",
    "value": 0.370330651
  },
  {
    "from": "IND",
    "to": "COG",
    "value": 0.10790013000000001
  },
  {
    "from": "IND",
    "to": "COL",
    "value": 0.843358692
  },
  {
    "from": "IND",
    "to": "CRI",
    "value": 0.14477146100000002
  },
  {
    "from": "IND",
    "to": "CZE",
    "value": 0.7740001639999999
  },
  {
    "from": "IND",
    "to": "DEU",
    "value": 8.632323875
  },
  {
    "from": "IND",
    "to": "DJI",
    "value": 0.337344191
  },
  {
    "from": "IND",
    "to": "DNK",
    "value": 0.725424425
  },
  {
    "from": "IND",
    "to": "DOM",
    "value": 0.250753487
  },
  {
    "from": "IND",
    "to": "DZA",
    "value": 0.542728301
  },
  {
    "from": "IND",
    "to": "ECU",
    "value": 0.255687035
  },
  {
    "from": "IND",
    "to": "EGY",
    "value": 2.2505130159999998
  },
  {
    "from": "IND",
    "to": "ESP",
    "value": 3.459572781
  },
  {
    "from": "IND",
    "to": "ETH",
    "value": 0.894794887
  },
  {
    "from": "IND",
    "to": "FIN",
    "value": 0.33826456099999996
  },
  {
    "from": "IND",
    "to": "FRA",
    "value": 4.577189156
  },
  {
    "from": "IND",
    "to": "GBR",
    "value": 7.715627625
  },
  {
    "from": "IND",
    "to": "GHA",
    "value": 0.7491432299999999
  },
  {
    "from": "IND",
    "to": "GIB",
    "value": 0.263467609
  },
  {
    "from": "IND",
    "to": "GIN",
    "value": 0.45401173
  },
  {
    "from": "IND",
    "to": "GMB",
    "value": 0.123113573
  },
  {
    "from": "IND",
    "to": "GRC",
    "value": 0.509568273
  },
  {
    "from": "IND",
    "to": "GTM",
    "value": 0.33095061200000003
  },
  {
    "from": "IND",
    "to": "HKG",
    "value": 9.213326727
  },
  {
    "from": "IND",
    "to": "HND",
    "value": 0.139089993
  },
  {
    "from": "IND",
    "to": "HRV",
    "value": 0.15376584
  },
  {
    "from": "IND",
    "to": "HUN",
    "value": 0.553911436
  },
  {
    "from": "IND",
    "to": "IDN",
    "value": 4.57072275
  },
  {
    "from": "IND",
    "to": "IRL",
    "value": 0.6056016430000001
  },
  {
    "from": "IND",
    "to": "IRN",
    "value": 2.2437243319999998
  },
  {
    "from": "IND",
    "to": "IRQ",
    "value": 1.457930023
  },
  {
    "from": "IND",
    "to": "ISR",
    "value": 2.068278594
  },
  {
    "from": "IND",
    "to": "ITA",
    "value": 4.788390781
  },
  {
    "from": "IND",
    "to": "JOR",
    "value": 0.602630109
  },
  {
    "from": "IND",
    "to": "JPN",
    "value": 4.3371665
  },
  {
    "from": "IND",
    "to": "KAZ",
    "value": 0.320518888
  },
  {
    "from": "IND",
    "to": "KEN",
    "value": 1.9568485
  },
  {
    "from": "IND",
    "to": "KHM",
    "value": 0.16867498
  },
  {
    "from": "IND",
    "to": "KOR",
    "value": 4.623491
  },
  {
    "from": "IND",
    "to": "KWT",
    "value": 1.1648136089999999
  },
  {
    "from": "IND",
    "to": "LBN",
    "value": 0.187233967
  },
  {
    "from": "IND",
    "to": "LBR",
    "value": 0.216639464
  },
  {
    "from": "IND",
    "to": "LBY",
    "value": 0.14232451000000002
  },
  {
    "from": "IND",
    "to": "LKA",
    "value": 3.289632
  },
  {
    "from": "IND",
    "to": "LTU",
    "value": 0.112277711
  },
  {
    "from": "IND",
    "to": "MAR",
    "value": 0.617304211
  },
  {
    "from": "IND",
    "to": "MDG",
    "value": 0.296619258
  },
  {
    "from": "IND",
    "to": "MDV",
    "value": 0.196161996
  },
  {
    "from": "IND",
    "to": "MEX",
    "value": 3.301342777
  },
  {
    "from": "IND",
    "to": "MLI",
    "value": 0.168206832
  },
  {
    "from": "IND",
    "to": "MLT",
    "value": 0.317448973
  },
  {
    "from": "IND",
    "to": "MMR",
    "value": 0.874260434
  },
  {
    "from": "IND",
    "to": "MOZ",
    "value": 1.187362344
  },
  {
    "from": "IND",
    "to": "MUS",
    "value": 0.438753742
  },
  {
    "from": "IND",
    "to": "MWI",
    "value": 0.194353554
  },
  {
    "from": "IND",
    "to": "MYS",
    "value": 6.2699525
  },
  {
    "from": "IND",
    "to": "NAM",
    "value": 0.14643071100000002
  },
  {
    "from": "IND",
    "to": "NER",
    "value": 0.112669819
  },
  {
    "from": "IND",
    "to": "NGA",
    "value": 3.46006675
  },
  {
    "from": "IND",
    "to": "NIC",
    "value": 0.154241527
  },
  {
    "from": "IND",
    "to": "NLD",
    "value": 5.682957125
  },
  {
    "from": "IND",
    "to": "NOR",
    "value": 0.5260435699999999
  },
  {
    "from": "IND",
    "to": "NPL",
    "value": 5.854427
  },
  {
    "from": "IND",
    "to": "NZL",
    "value": 0.507159702
  },
  {
    "from": "IND",
    "to": "OMN",
    "value": 2.308304563
  },
  {
    "from": "IND",
    "to": "PAK",
    "value": 0.29263196399999997
  },
  {
    "from": "IND",
    "to": "PAN",
    "value": 0.154846451
  },
  {
    "from": "IND",
    "to": "PER",
    "value": 0.7995558789999999
  },
  {
    "from": "IND",
    "to": "PHL",
    "value": 1.548960234
  },
  {
    "from": "IND",
    "to": "POL",
    "value": 1.827623773
  },
  {
    "from": "IND",
    "to": "PRT",
    "value": 0.9083932809999999
  },
  {
    "from": "IND",
    "to": "PRY",
    "value": 0.23191707
  },
  {
    "from": "IND",
    "to": "QAT",
    "value": 1.338716727
  },
  {
    "from": "IND",
    "to": "ROU",
    "value": 0.394855293
  },
  {
    "from": "IND",
    "to": "RUS",
    "value": 2.86493282
  },
  {
    "from": "IND",
    "to": "RWA",
    "value": 0.124173327
  },
  {
    "from": "IND",
    "to": "SAU",
    "value": 6.3754054380000005
  },
  {
    "from": "IND",
    "to": "SDN",
    "value": 1.0466325
  },
  {
    "from": "IND",
    "to": "SEN",
    "value": 0.559958366
  },
  {
    "from": "IND",
    "to": "SGP",
    "value": 7.351893
  },
  {
    "from": "IND",
    "to": "SLE",
    "value": 0.124664972
  },
  {
    "from": "IND",
    "to": "SOM",
    "value": 0.543963894
  },
  {
    "from": "IND",
    "to": "SRB",
    "value": 0.138124163
  },
  {
    "from": "IND",
    "to": "SVK",
    "value": 0.21916581400000001
  },
  {
    "from": "IND",
    "to": "SVN",
    "value": 0.354589439
  },
  {
    "from": "IND",
    "to": "SWE",
    "value": 0.731591316
  },
  {
    "from": "IND",
    "to": "SYR",
    "value": 0.12373415700000001
  },
  {
    "from": "IND",
    "to": "TGO",
    "value": 1.198803188
  },
  {
    "from": "IND",
    "to": "THA",
    "value": 4.098797844
  },
  {
    "from": "IND",
    "to": "TUN",
    "value": 0.24145976
  },
  {
    "from": "IND",
    "to": "TUR",
    "value": 4.814353375
  },
  {
    "from": "IND",
    "to": "TWN",
    "value": 2.02567775
  },
  {
    "from": "IND",
    "to": "TZA",
    "value": 1.41146175
  },
  {
    "from": "IND",
    "to": "UGA",
    "value": 0.789542328
  },
  {
    "from": "IND",
    "to": "UKR",
    "value": 0.560520523
  },
  {
    "from": "IND",
    "to": "URY",
    "value": 0.135346295
  },
  {
    "from": "IND",
    "to": "USA",
    "value": 49.649784
  },
  {
    "from": "IND",
    "to": "UZB",
    "value": 0.34474636599999997
  },
  {
    "from": "IND",
    "to": "VEN",
    "value": 0.758464281
  },
  {
    "from": "IND",
    "to": "VNM",
    "value": 4.601504031
  },
  {
    "from": "IND",
    "to": "YEM",
    "value": 0.790709098
  },
  {
    "from": "IND",
    "to": "ZAF",
    "value": 3.590364813
  },
  {
    "from": "IND",
    "to": "ZMB",
    "value": 0.302115344
  },
  {
    "from": "IND",
    "to": "ZWE",
    "value": 0.172153095
  },
  {
    "from": "IRL",
    "to": "ARE",
    "value": 0.6632613399999999
  },
  {
    "from": "IRL",
    "to": "ARG",
    "value": 0.234558949
  },
  {
    "from": "IRL",
    "to": "AUS",
    "value": 1.3656172949999998
  },
  {
    "from": "IRL",
    "to": "AUT",
    "value": 0.671830433
  },
  {
    "from": "IRL",
    "to": "BEL",
    "value": 16.249725961
  },
  {
    "from": "IRL",
    "to": "BGR",
    "value": 0.21289292999999998
  },
  {
    "from": "IRL",
    "to": "BRA",
    "value": 0.49123344
  },
  {
    "from": "IRL",
    "to": "CAN",
    "value": 2.2510219019999997
  },
  {
    "from": "IRL",
    "to": "CHE",
    "value": 4.716258101
  },
  {
    "from": "IRL",
    "to": "CHL",
    "value": 0.13384131400000002
  },
  {
    "from": "IRL",
    "to": "CHN",
    "value": 12.071042994
  },
  {
    "from": "IRL",
    "to": "COL",
    "value": 0.189470387
  },
  {
    "from": "IRL",
    "to": "CZE",
    "value": 0.708635391
  },
  {
    "from": "IRL",
    "to": "DEU",
    "value": 22.489689
  },
  {
    "from": "IRL",
    "to": "DNK",
    "value": 0.836947261
  },
  {
    "from": "IRL",
    "to": "DZA",
    "value": 0.13886648699999998
  },
  {
    "from": "IRL",
    "to": "EGY",
    "value": 0.283840929
  },
  {
    "from": "IRL",
    "to": "ESP",
    "value": 3.313128875
  },
  {
    "from": "IRL",
    "to": "FIN",
    "value": 0.560108594
  },
  {
    "from": "IRL",
    "to": "FRA",
    "value": 7.856180898
  },
  {
    "from": "IRL",
    "to": "GBR",
    "value": 17.552649
  },
  {
    "from": "IRL",
    "to": "GRC",
    "value": 2.1804599959999997
  },
  {
    "from": "IRL",
    "to": "HKG",
    "value": 0.786852098
  },
  {
    "from": "IRL",
    "to": "HRV",
    "value": 0.111941116
  },
  {
    "from": "IRL",
    "to": "HUN",
    "value": 0.47599533899999996
  },
  {
    "from": "IRL",
    "to": "IDN",
    "value": 0.14616199400000002
  },
  {
    "from": "IRL",
    "to": "IND",
    "value": 0.39421520299999996
  },
  {
    "from": "IRL",
    "to": "IRQ",
    "value": 0.168551116
  },
  {
    "from": "IRL",
    "to": "ISR",
    "value": 1.10517295
  },
  {
    "from": "IRL",
    "to": "ITA",
    "value": 5.736646543
  },
  {
    "from": "IRL",
    "to": "JOR",
    "value": 0.142760846
  },
  {
    "from": "IRL",
    "to": "JPN",
    "value": 5.531461256
  },
  {
    "from": "IRL",
    "to": "KAZ",
    "value": 0.112301284
  },
  {
    "from": "IRL",
    "to": "KOR",
    "value": 1.0481285439999999
  },
  {
    "from": "IRL",
    "to": "KWT",
    "value": 0.211167299
  },
  {
    "from": "IRL",
    "to": "LBN",
    "value": 0.157341125
  },
  {
    "from": "IRL",
    "to": "LTU",
    "value": 0.11566624800000001
  },
  {
    "from": "IRL",
    "to": "LUX",
    "value": 0.184146331
  },
  {
    "from": "IRL",
    "to": "MAR",
    "value": 0.148041193
  },
  {
    "from": "IRL",
    "to": "MEX",
    "value": 1.803492263
  },
  {
    "from": "IRL",
    "to": "MYS",
    "value": 0.454375508
  },
  {
    "from": "IRL",
    "to": "NGA",
    "value": 0.34054035
  },
  {
    "from": "IRL",
    "to": "NLD",
    "value": 10.029075203
  },
  {
    "from": "IRL",
    "to": "NOR",
    "value": 0.49171399200000004
  },
  {
    "from": "IRL",
    "to": "NZL",
    "value": 0.168170133
  },
  {
    "from": "IRL",
    "to": "PHL",
    "value": 0.20600890400000002
  },
  {
    "from": "IRL",
    "to": "POL",
    "value": 1.2636429120000001
  },
  {
    "from": "IRL",
    "to": "PRT",
    "value": 0.5409606450000001
  },
  {
    "from": "IRL",
    "to": "QAT",
    "value": 0.169073223
  },
  {
    "from": "IRL",
    "to": "ROU",
    "value": 0.52803878
  },
  {
    "from": "IRL",
    "to": "RUS",
    "value": 1.002599778
  },
  {
    "from": "IRL",
    "to": "SAU",
    "value": 0.812888397
  },
  {
    "from": "IRL",
    "to": "SGP",
    "value": 0.967225355
  },
  {
    "from": "IRL",
    "to": "SRB",
    "value": 0.125231567
  },
  {
    "from": "IRL",
    "to": "SVK",
    "value": 0.23913838699999998
  },
  {
    "from": "IRL",
    "to": "SVN",
    "value": 0.196574674
  },
  {
    "from": "IRL",
    "to": "SWE",
    "value": 1.5513893289999998
  },
  {
    "from": "IRL",
    "to": "THA",
    "value": 0.287110447
  },
  {
    "from": "IRL",
    "to": "TUR",
    "value": 0.894738387
  },
  {
    "from": "IRL",
    "to": "TWN",
    "value": 0.794382334
  },
  {
    "from": "IRL",
    "to": "UKR",
    "value": 0.162133415
  },
  {
    "from": "IRL",
    "to": "USA",
    "value": 57.393492641
  },
  {
    "from": "IRL",
    "to": "VNM",
    "value": 0.226060714
  },
  {
    "from": "IRL",
    "to": "ZAF",
    "value": 0.40669132900000005
  },
  {
    "from": "IRN",
    "to": "ARE",
    "value": 0.344133219
  },
  {
    "from": "IRN",
    "to": "ARM",
    "value": 0.294384875
  },
  {
    "from": "IRN",
    "to": "AZE",
    "value": 0.287292216
  },
  {
    "from": "IRN",
    "to": "BRA",
    "value": 0.10685592
  },
  {
    "from": "IRN",
    "to": "CHN",
    "value": 5.85254075
  },
  {
    "from": "IRN",
    "to": "DEU",
    "value": 0.302082641
  },
  {
    "from": "IRN",
    "to": "IND",
    "value": 0.27588693400000003
  },
  {
    "from": "IRN",
    "to": "ITA",
    "value": 0.118613685
  },
  {
    "from": "IRN",
    "to": "KAZ",
    "value": 0.101942617
  },
  {
    "from": "IRN",
    "to": "KWT",
    "value": 0.213887633
  },
  {
    "from": "IRN",
    "to": "PAK",
    "value": 0.35154363299999997
  },
  {
    "from": "IRN",
    "to": "QAT",
    "value": 0.139368785
  },
  {
    "from": "IRN",
    "to": "TUR",
    "value": 1.155231445
  },
  {
    "from": "IRN",
    "to": "UZB",
    "value": 0.102431177
  },
  {
    "from": "IRQ",
    "to": "ARE",
    "value": 1.1869644380000002
  },
  {
    "from": "IRQ",
    "to": "AUT",
    "value": 0.26275525099999997
  },
  {
    "from": "IRQ",
    "to": "CHN",
    "value": 17.035373889
  },
  {
    "from": "IRQ",
    "to": "DEU",
    "value": 0.40816525
  },
  {
    "from": "IRQ",
    "to": "EGY",
    "value": 0.293287441
  },
  {
    "from": "IRQ",
    "to": "ESP",
    "value": 0.883267787
  },
  {
    "from": "IRQ",
    "to": "FRA",
    "value": 0.248609277
  },
  {
    "from": "IRQ",
    "to": "GRC",
    "value": 2.048219756
  },
  {
    "from": "IRQ",
    "to": "IND",
    "value": 14.46055943
  },
  {
    "from": "IRQ",
    "to": "ITA",
    "value": 2.2717538939999997
  },
  {
    "from": "IRQ",
    "to": "JPN",
    "value": 0.159986139
  },
  {
    "from": "IRQ",
    "to": "KOR",
    "value": 3.7888668500000002
  },
  {
    "from": "IRQ",
    "to": "MYS",
    "value": 0.27448609999999996
  },
  {
    "from": "IRQ",
    "to": "NLD",
    "value": 0.684012427
  },
  {
    "from": "IRQ",
    "to": "ROU",
    "value": 0.12907591599999998
  },
  {
    "from": "IRQ",
    "to": "SGP",
    "value": 1.6258286240000002
  },
  {
    "from": "IRQ",
    "to": "SRB",
    "value": 0.43454857199999997
  },
  {
    "from": "IRQ",
    "to": "TUR",
    "value": 8.189204469
  },
  {
    "from": "IRQ",
    "to": "TWN",
    "value": 0.702817375
  },
  {
    "from": "IRQ",
    "to": "USA",
    "value": 2.867373636
  },
  {
    "from": "ISL",
    "to": "DEU",
    "value": 0.459416828
  },
  {
    "from": "ISL",
    "to": "DNK",
    "value": 0.183662571
  },
  {
    "from": "ISL",
    "to": "ESP",
    "value": 0.7958496629999999
  },
  {
    "from": "ISL",
    "to": "FRA",
    "value": 0.36592540999999995
  },
  {
    "from": "ISL",
    "to": "GBR",
    "value": 0.516633643
  },
  {
    "from": "ISL",
    "to": "NLD",
    "value": 0.9305937639999999
  },
  {
    "from": "ISL",
    "to": "NOR",
    "value": 0.21792994
  },
  {
    "from": "ISL",
    "to": "POL",
    "value": 0.19850130300000002
  },
  {
    "from": "ISL",
    "to": "USA",
    "value": 0.372458129
  },
  {
    "from": "ISR",
    "to": "ARG",
    "value": 0.129850864
  },
  {
    "from": "ISR",
    "to": "AUS",
    "value": 0.5709040670000001
  },
  {
    "from": "ISR",
    "to": "AUT",
    "value": 0.165251888
  },
  {
    "from": "ISR",
    "to": "AZE",
    "value": 0.18516443100000002
  },
  {
    "from": "ISR",
    "to": "BEL",
    "value": 0.9890658590000001
  },
  {
    "from": "ISR",
    "to": "BRA",
    "value": 1.0350537419999999
  },
  {
    "from": "ISR",
    "to": "CAN",
    "value": 0.853152578
  },
  {
    "from": "ISR",
    "to": "CHE",
    "value": 0.43931691100000003
  },
  {
    "from": "ISR",
    "to": "CHL",
    "value": 0.144642379
  },
  {
    "from": "ISR",
    "to": "CHN",
    "value": 4.7601666289999995
  },
  {
    "from": "ISR",
    "to": "CYP",
    "value": 0.29709125
  },
  {
    "from": "ISR",
    "to": "CZE",
    "value": 0.221109519
  },
  {
    "from": "ISR",
    "to": "DEU",
    "value": 1.998958148
  },
  {
    "from": "ISR",
    "to": "EGY",
    "value": 0.10757865700000001
  },
  {
    "from": "ISR",
    "to": "ESP",
    "value": 0.810325598
  },
  {
    "from": "ISR",
    "to": "FRA",
    "value": 1.155914453
  },
  {
    "from": "ISR",
    "to": "GBR",
    "value": 2.010904195
  },
  {
    "from": "ISR",
    "to": "GRC",
    "value": 0.305437047
  },
  {
    "from": "ISR",
    "to": "HKG",
    "value": 1.299265449
  },
  {
    "from": "ISR",
    "to": "HUN",
    "value": 0.214634285
  },
  {
    "from": "ISR",
    "to": "IND",
    "value": 1.7043615630000002
  },
  {
    "from": "ISR",
    "to": "IRL",
    "value": 0.219187326
  },
  {
    "from": "ISR",
    "to": "ITA",
    "value": 0.8616300699999999
  },
  {
    "from": "ISR",
    "to": "JPN",
    "value": 1.142657852
  },
  {
    "from": "ISR",
    "to": "KOR",
    "value": 1.010582336
  },
  {
    "from": "ISR",
    "to": "MEX",
    "value": 0.515177672
  },
  {
    "from": "ISR",
    "to": "NLD",
    "value": 2.321804477
  },
  {
    "from": "ISR",
    "to": "NOR",
    "value": 0.12410252000000001
  },
  {
    "from": "ISR",
    "to": "NZL",
    "value": 0.11104555499999999
  },
  {
    "from": "ISR",
    "to": "PHL",
    "value": 0.231960286
  },
  {
    "from": "ISR",
    "to": "POL",
    "value": 0.353202005
  },
  {
    "from": "ISR",
    "to": "PSE",
    "value": 3.342669125
  },
  {
    "from": "ISR",
    "to": "ROU",
    "value": 0.159541223
  },
  {
    "from": "ISR",
    "to": "RUS",
    "value": 0.734493851
  },
  {
    "from": "ISR",
    "to": "SGP",
    "value": 0.578355215
  },
  {
    "from": "ISR",
    "to": "SVN",
    "value": 0.189257717
  },
  {
    "from": "ISR",
    "to": "SWE",
    "value": 0.19494565
  },
  {
    "from": "ISR",
    "to": "THA",
    "value": 0.384236604
  },
  {
    "from": "ISR",
    "to": "TUR",
    "value": 1.510433625
  },
  {
    "from": "ISR",
    "to": "TWN",
    "value": 1.054846073
  },
  {
    "from": "ISR",
    "to": "UKR",
    "value": 0.156555318
  },
  {
    "from": "ISR",
    "to": "USA",
    "value": 14.152199867
  },
  {
    "from": "ISR",
    "to": "VNM",
    "value": 0.462069415
  },
  {
    "from": "ISR",
    "to": "ZAF",
    "value": 0.19043381099999998
  },
  {
    "from": "ITA",
    "to": "AGO",
    "value": 0.215894684
  },
  {
    "from": "ITA",
    "to": "ALB",
    "value": 1.42478657
  },
  {
    "from": "ITA",
    "to": "ARE",
    "value": 4.473958438
  },
  {
    "from": "ITA",
    "to": "ARG",
    "value": 0.911691221
  },
  {
    "from": "ITA",
    "to": "ARM",
    "value": 0.178353413
  },
  {
    "from": "ITA",
    "to": "AUS",
    "value": 4.270796327999999
  },
  {
    "from": "ITA",
    "to": "AUT",
    "value": 10.390262
  },
  {
    "from": "ITA",
    "to": "AZE",
    "value": 0.337613733
  },
  {
    "from": "ITA",
    "to": "BEL",
    "value": 16.607250563
  },
  {
    "from": "ITA",
    "to": "BFA",
    "value": 0.115710787
  },
  {
    "from": "ITA",
    "to": "BGD",
    "value": 0.45669198499999997
  },
  {
    "from": "ITA",
    "to": "BGR",
    "value": 2.287354
  },
  {
    "from": "ITA",
    "to": "BHR",
    "value": 0.458854429
  },
  {
    "from": "ITA",
    "to": "BIH",
    "value": 0.876625867
  },
  {
    "from": "ITA",
    "to": "BLR",
    "value": 0.479693597
  },
  {
    "from": "ITA",
    "to": "BRA",
    "value": 4.17091973
  },
  {
    "from": "ITA",
    "to": "CAN",
    "value": 5.141691365
  },
  {
    "from": "ITA",
    "to": "CHE",
    "value": 25.111130031
  },
  {
    "from": "ITA",
    "to": "CHL",
    "value": 1.0711435630000001
  },
  {
    "from": "ITA",
    "to": "CHN",
    "value": 14.922888594
  },
  {
    "from": "ITA",
    "to": "CIV",
    "value": 0.209736652
  },
  {
    "from": "ITA",
    "to": "CMR",
    "value": 0.13393311900000002
  },
  {
    "from": "ITA",
    "to": "COG",
    "value": 0.10099279300000001
  },
  {
    "from": "ITA",
    "to": "COL",
    "value": 0.635507877
  },
  {
    "from": "ITA",
    "to": "CRI",
    "value": 0.16812633600000002
  },
  {
    "from": "ITA",
    "to": "CUB",
    "value": 0.211010107
  },
  {
    "from": "ITA",
    "to": "CYM",
    "value": 0.354645049
  },
  {
    "from": "ITA",
    "to": "CYP",
    "value": 0.774793156
  },
  {
    "from": "ITA",
    "to": "CZE",
    "value": 6.522225241999999
  },
  {
    "from": "ITA",
    "to": "DEU",
    "value": 62.174153063
  },
  {
    "from": "ITA",
    "to": "DNK",
    "value": 3.324320824
  },
  {
    "from": "ITA",
    "to": "DOM",
    "value": 0.36981444199999997
  },
  {
    "from": "ITA",
    "to": "DZA",
    "value": 2.072098703
  },
  {
    "from": "ITA",
    "to": "ECU",
    "value": 0.213187852
  },
  {
    "from": "ITA",
    "to": "EGY",
    "value": 2.977217688
  },
  {
    "from": "ITA",
    "to": "ESP",
    "value": 22.07813
  },
  {
    "from": "ITA",
    "to": "EST",
    "value": 0.47482901899999996
  },
  {
    "from": "ITA",
    "to": "ETH",
    "value": 0.251434889
  },
  {
    "from": "ITA",
    "to": "FIN",
    "value": 1.8933285
  },
  {
    "from": "ITA",
    "to": "FRA",
    "value": 49.585463875
  },
  {
    "from": "ITA",
    "to": "GBR",
    "value": 25.003147875
  },
  {
    "from": "ITA",
    "to": "GEO",
    "value": 0.18761044899999998
  },
  {
    "from": "ITA",
    "to": "GHA",
    "value": 0.239858953
  },
  {
    "from": "ITA",
    "to": "GIB",
    "value": 0.6241626330000001
  },
  {
    "from": "ITA",
    "to": "GRC",
    "value": 4.820455063
  },
  {
    "from": "ITA",
    "to": "GTM",
    "value": 0.14238942300000001
  },
  {
    "from": "ITA",
    "to": "HKG",
    "value": 4.631340434
  },
  {
    "from": "ITA",
    "to": "HRV",
    "value": 3.186987469
  },
  {
    "from": "ITA",
    "to": "HUN",
    "value": 4.889808938
  },
  {
    "from": "ITA",
    "to": "IDN",
    "value": 1.2336613589999998
  },
  {
    "from": "ITA",
    "to": "IND",
    "value": 3.520639094
  },
  {
    "from": "ITA",
    "to": "IRL",
    "value": 2.17666591
  },
  {
    "from": "ITA",
    "to": "IRN",
    "value": 0.641387449
  },
  {
    "from": "ITA",
    "to": "IRQ",
    "value": 0.615604704
  },
  {
    "from": "ITA",
    "to": "ISL",
    "value": 0.145045018
  },
  {
    "from": "ITA",
    "to": "ISR",
    "value": 2.7798644240000003
  },
  {
    "from": "ITA",
    "to": "JOR",
    "value": 0.49210345400000005
  },
  {
    "from": "ITA",
    "to": "JPN",
    "value": 8.323531727
  },
  {
    "from": "ITA",
    "to": "KAZ",
    "value": 0.702115947
  },
  {
    "from": "ITA",
    "to": "KEN",
    "value": 0.357809347
  },
  {
    "from": "ITA",
    "to": "KHM",
    "value": 0.136510453
  },
  {
    "from": "ITA",
    "to": "KOR",
    "value": 5.398259781
  },
  {
    "from": "ITA",
    "to": "KWT",
    "value": 1.000024462
  },
  {
    "from": "ITA",
    "to": "LBN",
    "value": 0.618135453
  },
  {
    "from": "ITA",
    "to": "LBY",
    "value": 1.004234031
  },
  {
    "from": "ITA",
    "to": "LKA",
    "value": 0.259658465
  },
  {
    "from": "ITA",
    "to": "LTU",
    "value": 1.243257557
  },
  {
    "from": "ITA",
    "to": "LUX",
    "value": 0.680931807
  },
  {
    "from": "ITA",
    "to": "LVA",
    "value": 0.5753814989999999
  },
  {
    "from": "ITA",
    "to": "MAC",
    "value": 0.285163443
  },
  {
    "from": "ITA",
    "to": "MAR",
    "value": 2.046718656
  },
  {
    "from": "ITA",
    "to": "MDA",
    "value": 0.306752109
  },
  {
    "from": "ITA",
    "to": "MEX",
    "value": 3.69717073
  },
  {
    "from": "ITA",
    "to": "MKD",
    "value": 0.325663836
  },
  {
    "from": "ITA",
    "to": "MLT",
    "value": 1.393743266
  },
  {
    "from": "ITA",
    "to": "MNE",
    "value": 0.151667231
  },
  {
    "from": "ITA",
    "to": "MOZ",
    "value": 0.126035042
  },
  {
    "from": "ITA",
    "to": "MYS",
    "value": 1.335473516
  },
  {
    "from": "ITA",
    "to": "NGA",
    "value": 0.991634406
  },
  {
    "from": "ITA",
    "to": "NLD",
    "value": 13.155338125
  },
  {
    "from": "ITA",
    "to": "NOR",
    "value": 1.9312608740000001
  },
  {
    "from": "ITA",
    "to": "NZL",
    "value": 0.689035043
  },
  {
    "from": "ITA",
    "to": "OMN",
    "value": 0.5404135379999999
  },
  {
    "from": "ITA",
    "to": "PAK",
    "value": 0.5741161330000001
  },
  {
    "from": "ITA",
    "to": "PAN",
    "value": 0.185569747
  },
  {
    "from": "ITA",
    "to": "PER",
    "value": 0.504482729
  },
  {
    "from": "ITA",
    "to": "PHL",
    "value": 0.662755526
  },
  {
    "from": "ITA",
    "to": "POL",
    "value": 14.437433344
  },
  {
    "from": "ITA",
    "to": "PRT",
    "value": 4.128062188
  },
  {
    "from": "ITA",
    "to": "QAT",
    "value": 1.141800511
  },
  {
    "from": "ITA",
    "to": "ROU",
    "value": 7.812396234
  },
  {
    "from": "ITA",
    "to": "RUS",
    "value": 7.712572766
  },
  {
    "from": "ITA",
    "to": "SAU",
    "value": 3.9308063829999997
  },
  {
    "from": "ITA",
    "to": "SEN",
    "value": 0.283426211
  },
  {
    "from": "ITA",
    "to": "SGP",
    "value": 2.375824344
  },
  {
    "from": "ITA",
    "to": "SLV",
    "value": 0.180432769
  },
  {
    "from": "ITA",
    "to": "SRB",
    "value": 1.94683734
  },
  {
    "from": "ITA",
    "to": "SVK",
    "value": 3.22030957
  },
  {
    "from": "ITA",
    "to": "SVN",
    "value": 3.901374125
  },
  {
    "from": "ITA",
    "to": "SWE",
    "value": 5.18158843
  },
  {
    "from": "ITA",
    "to": "THA",
    "value": 1.752324207
  },
  {
    "from": "ITA",
    "to": "TUN",
    "value": 2.72052875
  },
  {
    "from": "ITA",
    "to": "TUR",
    "value": 8.939687187999999
  },
  {
    "from": "ITA",
    "to": "TWN",
    "value": 1.733276539
  },
  {
    "from": "ITA",
    "to": "TZA",
    "value": 0.158752565
  },
  {
    "from": "ITA",
    "to": "UKR",
    "value": 1.951019238
  },
  {
    "from": "ITA",
    "to": "URY",
    "value": 0.204987665
  },
  {
    "from": "ITA",
    "to": "USA",
    "value": 47.909929875
  },
  {
    "from": "ITA",
    "to": "UZB",
    "value": 0.364752718
  },
  {
    "from": "ITA",
    "to": "VEN",
    "value": 0.159084914
  },
  {
    "from": "ITA",
    "to": "VGB",
    "value": 0.31080925
  },
  {
    "from": "ITA",
    "to": "VNM",
    "value": 1.290778908
  },
  {
    "from": "ITA",
    "to": "ZAF",
    "value": 1.786465898
  },
  {
    "from": "JAM",
    "to": "CAN",
    "value": 0.111318174
  },
  {
    "from": "JAM",
    "to": "USA",
    "value": 0.5450683129999999
  },
  {
    "from": "JOR",
    "to": "ARE",
    "value": 0.45304201
  },
  {
    "from": "JOR",
    "to": "CAN",
    "value": 0.10595971700000001
  },
  {
    "from": "JOR",
    "to": "CHE",
    "value": 0.280644452
  },
  {
    "from": "JOR",
    "to": "CHN",
    "value": 0.5597229340000001
  },
  {
    "from": "JOR",
    "to": "EGY",
    "value": 0.18711604199999998
  },
  {
    "from": "JOR",
    "to": "ESP",
    "value": 0.111766054
  },
  {
    "from": "JOR",
    "to": "IDN",
    "value": 0.268017984
  },
  {
    "from": "JOR",
    "to": "IND",
    "value": 1.017211031
  },
  {
    "from": "JOR",
    "to": "IRQ",
    "value": 0.662098357
  },
  {
    "from": "JOR",
    "to": "ISR",
    "value": 0.22426186799999998
  },
  {
    "from": "JOR",
    "to": "KWT",
    "value": 0.237723742
  },
  {
    "from": "JOR",
    "to": "PSE",
    "value": 0.184785016
  },
  {
    "from": "JOR",
    "to": "QAT",
    "value": 0.13165817800000001
  },
  {
    "from": "JOR",
    "to": "SAU",
    "value": 1.1489714690000001
  },
  {
    "from": "JOR",
    "to": "TUR",
    "value": 0.132630037
  },
  {
    "from": "JOR",
    "to": "USA",
    "value": 2.104519348
  },
  {
    "from": "JPN",
    "to": "ARE",
    "value": 6.1084451799999995
  },
  {
    "from": "JPN",
    "to": "ARG",
    "value": 0.662182941
  },
  {
    "from": "JPN",
    "to": "AUS",
    "value": 12.235505813
  },
  {
    "from": "JPN",
    "to": "AUT",
    "value": 1.4848151729999999
  },
  {
    "from": "JPN",
    "to": "AZE",
    "value": 0.114349121
  },
  {
    "from": "JPN",
    "to": "BEL",
    "value": 7.188427086
  },
  {
    "from": "JPN",
    "to": "BGD",
    "value": 1.456665531
  },
  {
    "from": "JPN",
    "to": "BGR",
    "value": 0.17061299700000002
  },
  {
    "from": "JPN",
    "to": "BHR",
    "value": 0.5883824799999999
  },
  {
    "from": "JPN",
    "to": "BHS",
    "value": 0.20505015599999998
  },
  {
    "from": "JPN",
    "to": "BLR",
    "value": 0.132506594
  },
  {
    "from": "JPN",
    "to": "BOL",
    "value": 0.114145212
  },
  {
    "from": "JPN",
    "to": "BRA",
    "value": 3.799619824
  },
  {
    "from": "JPN",
    "to": "BRB",
    "value": 0.11734852800000001
  },
  {
    "from": "JPN",
    "to": "BRN",
    "value": 0.131972621
  },
  {
    "from": "JPN",
    "to": "CAN",
    "value": 8.030067939
  },
  {
    "from": "JPN",
    "to": "CHE",
    "value": 4.791859907
  },
  {
    "from": "JPN",
    "to": "CHL",
    "value": 1.1274589140000002
  },
  {
    "from": "JPN",
    "to": "CHN",
    "value": 132.66737475
  },
  {
    "from": "JPN",
    "to": "COL",
    "value": 0.8578716439999999
  },
  {
    "from": "JPN",
    "to": "CRI",
    "value": 0.27571100400000004
  },
  {
    "from": "JPN",
    "to": "CYP",
    "value": 0.12011685300000001
  },
  {
    "from": "JPN",
    "to": "CZE",
    "value": 1.863893101
  },
  {
    "from": "JPN",
    "to": "DEU",
    "value": 17.828561016
  },
  {
    "from": "JPN",
    "to": "DNK",
    "value": 0.502954533
  },
  {
    "from": "JPN",
    "to": "DOM",
    "value": 0.177324693
  },
  {
    "from": "JPN",
    "to": "DZA",
    "value": 0.198173878
  },
  {
    "from": "JPN",
    "to": "ECU",
    "value": 0.31860985
  },
  {
    "from": "JPN",
    "to": "EGY",
    "value": 0.9957329109999999
  },
  {
    "from": "JPN",
    "to": "ESP",
    "value": 2.4887169279999997
  },
  {
    "from": "JPN",
    "to": "EST",
    "value": 0.216352801
  },
  {
    "from": "JPN",
    "to": "ETH",
    "value": 0.236535164
  },
  {
    "from": "JPN",
    "to": "FIN",
    "value": 0.539089024
  },
  {
    "from": "JPN",
    "to": "FRA",
    "value": 5.528126042999999
  },
  {
    "from": "JPN",
    "to": "GBR",
    "value": 10.439933562999999
  },
  {
    "from": "JPN",
    "to": "GEO",
    "value": 0.143925983
  },
  {
    "from": "JPN",
    "to": "GHA",
    "value": 0.135737278
  },
  {
    "from": "JPN",
    "to": "GIB",
    "value": 0.118916141
  },
  {
    "from": "JPN",
    "to": "GRC",
    "value": 0.251118558
  },
  {
    "from": "JPN",
    "to": "GTM",
    "value": 0.243150169
  },
  {
    "from": "JPN",
    "to": "GUM",
    "value": 0.125554887
  },
  {
    "from": "JPN",
    "to": "HKG",
    "value": 27.208217531
  },
  {
    "from": "JPN",
    "to": "HUN",
    "value": 1.499743381
  },
  {
    "from": "JPN",
    "to": "IDN",
    "value": 9.370058094000001
  },
  {
    "from": "JPN",
    "to": "IND",
    "value": 9.346146219000001
  },
  {
    "from": "JPN",
    "to": "IRL",
    "value": 1.050385402
  },
  {
    "from": "JPN",
    "to": "IRQ",
    "value": 0.36253496399999996
  },
  {
    "from": "JPN",
    "to": "ISR",
    "value": 1.48029743
  },
  {
    "from": "JPN",
    "to": "ITA",
    "value": 4.041224699
  },
  {
    "from": "JPN",
    "to": "JAM",
    "value": 0.17654168599999998
  },
  {
    "from": "JPN",
    "to": "JOR",
    "value": 0.540690746
  },
  {
    "from": "JPN",
    "to": "KAZ",
    "value": 0.429838899
  },
  {
    "from": "JPN",
    "to": "KEN",
    "value": 0.7564774860000001
  },
  {
    "from": "JPN",
    "to": "KHM",
    "value": 0.514073264
  },
  {
    "from": "JPN",
    "to": "KOR",
    "value": 42.822895
  },
  {
    "from": "JPN",
    "to": "KWT",
    "value": 1.503235846
  },
  {
    "from": "JPN",
    "to": "LAO",
    "value": 0.142264467
  },
  {
    "from": "JPN",
    "to": "LBN",
    "value": 0.11188827700000001
  },
  {
    "from": "JPN",
    "to": "LBR",
    "value": 2.15845575
  },
  {
    "from": "JPN",
    "to": "LKA",
    "value": 0.457788407
  },
  {
    "from": "JPN",
    "to": "LUX",
    "value": 0.596069266
  },
  {
    "from": "JPN",
    "to": "MAC",
    "value": 0.269215521
  },
  {
    "from": "JPN",
    "to": "MAR",
    "value": 0.29738683899999996
  },
  {
    "from": "JPN",
    "to": "MEX",
    "value": 9.770188859
  },
  {
    "from": "JPN",
    "to": "MHL",
    "value": 1.288495063
  },
  {
    "from": "JPN",
    "to": "MKD",
    "value": 0.14752964799999999
  },
  {
    "from": "JPN",
    "to": "MLT",
    "value": 0.11388175
  },
  {
    "from": "JPN",
    "to": "MMR",
    "value": 0.671865964
  },
  {
    "from": "JPN",
    "to": "MNG",
    "value": 0.358659448
  },
  {
    "from": "JPN",
    "to": "MOZ",
    "value": 0.163188266
  },
  {
    "from": "JPN",
    "to": "MUS",
    "value": 0.1220981
  },
  {
    "from": "JPN",
    "to": "MYS",
    "value": 12.109943375
  },
  {
    "from": "JPN",
    "to": "NGA",
    "value": 0.5403205849999999
  },
  {
    "from": "JPN",
    "to": "NLD",
    "value": 10.168868469000001
  },
  {
    "from": "JPN",
    "to": "NOR",
    "value": 1.353103628
  },
  {
    "from": "JPN",
    "to": "NZL",
    "value": 1.87260457
  },
  {
    "from": "JPN",
    "to": "OMN",
    "value": 1.279383937
  },
  {
    "from": "JPN",
    "to": "PAK",
    "value": 1.23009034
  },
  {
    "from": "JPN",
    "to": "PAN",
    "value": 4.595480463
  },
  {
    "from": "JPN",
    "to": "PER",
    "value": 0.6080286389999999
  },
  {
    "from": "JPN",
    "to": "PHL",
    "value": 8.209038336
  },
  {
    "from": "JPN",
    "to": "PNG",
    "value": 0.154670801
  },
  {
    "from": "JPN",
    "to": "POL",
    "value": 3.730011332
  },
  {
    "from": "JPN",
    "to": "PRT",
    "value": 0.513897941
  },
  {
    "from": "JPN",
    "to": "PRY",
    "value": 0.227817
  },
  {
    "from": "JPN",
    "to": "QAT",
    "value": 1.107642661
  },
  {
    "from": "JPN",
    "to": "ROU",
    "value": 0.36998703600000005
  },
  {
    "from": "JPN",
    "to": "RUS",
    "value": 5.642694102
  },
  {
    "from": "JPN",
    "to": "SAU",
    "value": 5.045875484
  },
  {
    "from": "JPN",
    "to": "SEN",
    "value": 0.103353554
  },
  {
    "from": "JPN",
    "to": "SGP",
    "value": 15.813682125
  },
  {
    "from": "JPN",
    "to": "SLV",
    "value": 0.154799238
  },
  {
    "from": "JPN",
    "to": "SRB",
    "value": 0.120457182
  },
  {
    "from": "JPN",
    "to": "SVK",
    "value": 0.320001081
  },
  {
    "from": "JPN",
    "to": "SVN",
    "value": 0.258217652
  },
  {
    "from": "JPN",
    "to": "SWE",
    "value": 1.260663021
  },
  {
    "from": "JPN",
    "to": "TGO",
    "value": 0.10435844500000001
  },
  {
    "from": "JPN",
    "to": "THA",
    "value": 24.372991594000002
  },
  {
    "from": "JPN",
    "to": "TKM",
    "value": 0.11559057
  },
  {
    "from": "JPN",
    "to": "TTO",
    "value": 0.12300700199999999
  },
  {
    "from": "JPN",
    "to": "TUR",
    "value": 3.150832408
  },
  {
    "from": "JPN",
    "to": "TWN",
    "value": 42.477447875
  },
  {
    "from": "JPN",
    "to": "TZA",
    "value": 0.242400737
  },
  {
    "from": "JPN",
    "to": "UGA",
    "value": 0.19380329000000002
  },
  {
    "from": "JPN",
    "to": "UKR",
    "value": 0.721531889
  },
  {
    "from": "JPN",
    "to": "USA",
    "value": 112.65528056299999
  },
  {
    "from": "JPN",
    "to": "UZB",
    "value": 0.187596419
  },
  {
    "from": "JPN",
    "to": "VNM",
    "value": 16.195835
  },
  {
    "from": "JPN",
    "to": "YEM",
    "value": 0.187043795
  },
  {
    "from": "JPN",
    "to": "ZAF",
    "value": 1.69134218
  },
  {
    "from": "KAZ",
    "to": "AFG",
    "value": 0.621926422
  },
  {
    "from": "KAZ",
    "to": "ARE",
    "value": 0.495486516
  },
  {
    "from": "KAZ",
    "to": "AUT",
    "value": 0.8765375259999999
  },
  {
    "from": "KAZ",
    "to": "BEL",
    "value": 0.24535641
  },
  {
    "from": "KAZ",
    "to": "BGR",
    "value": 0.22051541200000002
  },
  {
    "from": "KAZ",
    "to": "BRN",
    "value": 0.346330154
  },
  {
    "from": "KAZ",
    "to": "CAN",
    "value": 0.28475502
  },
  {
    "from": "KAZ",
    "to": "CHE",
    "value": 1.529171781
  },
  {
    "from": "KAZ",
    "to": "CHN",
    "value": 9.422719
  },
  {
    "from": "KAZ",
    "to": "CZE",
    "value": 0.29007307
  },
  {
    "from": "KAZ",
    "to": "DEU",
    "value": 0.36967371899999996
  },
  {
    "from": "KAZ",
    "to": "ESP",
    "value": 1.242237922
  },
  {
    "from": "KAZ",
    "to": "FIN",
    "value": 0.18538929699999998
  },
  {
    "from": "KAZ",
    "to": "FRA",
    "value": 1.85706575
  },
  {
    "from": "KAZ",
    "to": "GBR",
    "value": 0.790400318
  },
  {
    "from": "KAZ",
    "to": "GRC",
    "value": 1.448220242
  },
  {
    "from": "KAZ",
    "to": "HRV",
    "value": 0.312145762
  },
  {
    "from": "KAZ",
    "to": "HUN",
    "value": 0.140764204
  },
  {
    "from": "KAZ",
    "to": "IND",
    "value": 1.985016594
  },
  {
    "from": "KAZ",
    "to": "IRN",
    "value": 0.128951383
  },
  {
    "from": "KAZ",
    "to": "ISR",
    "value": 0.327061243
  },
  {
    "from": "KAZ",
    "to": "ITA",
    "value": 6.761454969
  },
  {
    "from": "KAZ",
    "to": "JPN",
    "value": 0.680169688
  },
  {
    "from": "KAZ",
    "to": "KGZ",
    "value": 0.581103422
  },
  {
    "from": "KAZ",
    "to": "KOR",
    "value": 1.1815166559999999
  },
  {
    "from": "KAZ",
    "to": "LTU",
    "value": 0.403332064
  },
  {
    "from": "KAZ",
    "to": "NLD",
    "value": 3.1409012030000003
  },
  {
    "from": "KAZ",
    "to": "POL",
    "value": 0.383884516
  },
  {
    "from": "KAZ",
    "to": "ROU",
    "value": 1.287471381
  },
  {
    "from": "KAZ",
    "to": "RUS",
    "value": 5.19087875
  },
  {
    "from": "KAZ",
    "to": "SRB",
    "value": 0.103211341
  },
  {
    "from": "KAZ",
    "to": "TJK",
    "value": 0.701045625
  },
  {
    "from": "KAZ",
    "to": "TUR",
    "value": 2.342376938
  },
  {
    "from": "KAZ",
    "to": "UKR",
    "value": 0.45711306300000004
  },
  {
    "from": "KAZ",
    "to": "USA",
    "value": 0.9665828129999999
  },
  {
    "from": "KAZ",
    "to": "UZB",
    "value": 2.137831688
  },
  {
    "from": "KEN",
    "to": "ARE",
    "value": 0.336992594
  },
  {
    "from": "KEN",
    "to": "CHN",
    "value": 0.149742234
  },
  {
    "from": "KEN",
    "to": "COD",
    "value": 0.13680873600000001
  },
  {
    "from": "KEN",
    "to": "DEU",
    "value": 0.156229539
  },
  {
    "from": "KEN",
    "to": "EGY",
    "value": 0.19031850700000003
  },
  {
    "from": "KEN",
    "to": "GBR",
    "value": 0.43542805900000003
  },
  {
    "from": "KEN",
    "to": "NLD",
    "value": 0.501977609
  },
  {
    "from": "KEN",
    "to": "PAK",
    "value": 0.5147476280000001
  },
  {
    "from": "KEN",
    "to": "RWA",
    "value": 0.236665625
  },
  {
    "from": "KEN",
    "to": "SOM",
    "value": 0.10692114200000001
  },
  {
    "from": "KEN",
    "to": "SSD",
    "value": 0.216149082
  },
  {
    "from": "KEN",
    "to": "TZA",
    "value": 0.294744534
  },
  {
    "from": "KEN",
    "to": "UGA",
    "value": 0.9406710309999999
  },
  {
    "from": "KEN",
    "to": "USA",
    "value": 0.494278141
  },
  {
    "from": "KGZ",
    "to": "GBR",
    "value": 1.8032495149999999
  },
  {
    "from": "KGZ",
    "to": "KAZ",
    "value": 0.255300867
  },
  {
    "from": "KGZ",
    "to": "RUS",
    "value": 0.255886867
  },
  {
    "from": "KGZ",
    "to": "UZB",
    "value": 0.155087516
  },
  {
    "from": "KHM",
    "to": "ARE",
    "value": 0.15948884700000002
  },
  {
    "from": "KHM",
    "to": "AUS",
    "value": 0.224594649
  },
  {
    "from": "KHM",
    "to": "AUT",
    "value": 0.24278978599999998
  },
  {
    "from": "KHM",
    "to": "BEL",
    "value": 0.211600027
  },
  {
    "from": "KHM",
    "to": "CAN",
    "value": 1.150420269
  },
  {
    "from": "KHM",
    "to": "CHE",
    "value": 0.32151015899999996
  },
  {
    "from": "KHM",
    "to": "CHN",
    "value": 1.457934227
  },
  {
    "from": "KHM",
    "to": "CZE",
    "value": 0.256231034
  },
  {
    "from": "KHM",
    "to": "DEU",
    "value": 1.813328071
  },
  {
    "from": "KHM",
    "to": "DNK",
    "value": 0.123308646
  },
  {
    "from": "KHM",
    "to": "ESP",
    "value": 0.7540865579999999
  },
  {
    "from": "KHM",
    "to": "FRA",
    "value": 0.5354015280000001
  },
  {
    "from": "KHM",
    "to": "GBR",
    "value": 1.040320201
  },
  {
    "from": "KHM",
    "to": "HKG",
    "value": 0.8084200629999999
  },
  {
    "from": "KHM",
    "to": "ITA",
    "value": 0.351310836
  },
  {
    "from": "KHM",
    "to": "JPN",
    "value": 1.627926518
  },
  {
    "from": "KHM",
    "to": "KOR",
    "value": 0.31462962699999997
  },
  {
    "from": "KHM",
    "to": "MEX",
    "value": 0.113125063
  },
  {
    "from": "KHM",
    "to": "MYS",
    "value": 0.133807105
  },
  {
    "from": "KHM",
    "to": "NLD",
    "value": 0.442394844
  },
  {
    "from": "KHM",
    "to": "POL",
    "value": 0.422773024
  },
  {
    "from": "KHM",
    "to": "RUS",
    "value": 0.191067932
  },
  {
    "from": "KHM",
    "to": "SGP",
    "value": 5.064645969
  },
  {
    "from": "KHM",
    "to": "THA",
    "value": 1.155101672
  },
  {
    "from": "KHM",
    "to": "TWN",
    "value": 0.124946303
  },
  {
    "from": "KHM",
    "to": "USA",
    "value": 7.2373435310000005
  },
  {
    "from": "KHM",
    "to": "VNM",
    "value": 1.200974
  },
  {
    "from": "KOR",
    "to": "ARE",
    "value": 3.935272375
  },
  {
    "from": "KOR",
    "to": "ARG",
    "value": 0.370806549
  },
  {
    "from": "KOR",
    "to": "AUS",
    "value": 6.379475375
  },
  {
    "from": "KOR",
    "to": "AUT",
    "value": 1.053564078
  },
  {
    "from": "KOR",
    "to": "AZE",
    "value": 0.129614373
  },
  {
    "from": "KOR",
    "to": "BEL",
    "value": 2.661247125
  },
  {
    "from": "KOR",
    "to": "BGD",
    "value": 1.033570473
  },
  {
    "from": "KOR",
    "to": "BGR",
    "value": 0.17031486199999998
  },
  {
    "from": "KOR",
    "to": "BHR",
    "value": 0.382920666
  },
  {
    "from": "KOR",
    "to": "BHS",
    "value": 0.44752980800000003
  },
  {
    "from": "KOR",
    "to": "BMU",
    "value": 1.244657122
  },
  {
    "from": "KOR",
    "to": "BRA",
    "value": 4.580575781
  },
  {
    "from": "KOR",
    "to": "BRN",
    "value": 0.12319125
  },
  {
    "from": "KOR",
    "to": "CAN",
    "value": 6.4401086780000005
  },
  {
    "from": "KOR",
    "to": "CHE",
    "value": 0.984722655
  },
  {
    "from": "KOR",
    "to": "CHL",
    "value": 0.991791258
  },
  {
    "from": "KOR",
    "to": "CHN",
    "value": 131.5124525
  },
  {
    "from": "KOR",
    "to": "CIV",
    "value": 0.113396006
  },
  {
    "from": "KOR",
    "to": "COL",
    "value": 0.6998619030000001
  },
  {
    "from": "KOR",
    "to": "CRI",
    "value": 0.141568928
  },
  {
    "from": "KOR",
    "to": "CZE",
    "value": 3.116133266
  },
  {
    "from": "KOR",
    "to": "DEU",
    "value": 10.570723703
  },
  {
    "from": "KOR",
    "to": "DNK",
    "value": 0.489770546
  },
  {
    "from": "KOR",
    "to": "DOM",
    "value": 0.212160296
  },
  {
    "from": "KOR",
    "to": "DZA",
    "value": 0.254420838
  },
  {
    "from": "KOR",
    "to": "ECU",
    "value": 0.41178457799999996
  },
  {
    "from": "KOR",
    "to": "EGY",
    "value": 1.3093126869999998
  },
  {
    "from": "KOR",
    "to": "ESP",
    "value": 2.462998479
  },
  {
    "from": "KOR",
    "to": "EST",
    "value": 0.127562429
  },
  {
    "from": "KOR",
    "to": "ETH",
    "value": 0.16004527
  },
  {
    "from": "KOR",
    "to": "FIN",
    "value": 0.389992243
  },
  {
    "from": "KOR",
    "to": "FJI",
    "value": 0.130478381
  },
  {
    "from": "KOR",
    "to": "FRA",
    "value": 3.328878621
  },
  {
    "from": "KOR",
    "to": "GBR",
    "value": 4.659505125
  },
  {
    "from": "KOR",
    "to": "GHA",
    "value": 0.224677652
  },
  {
    "from": "KOR",
    "to": "GRC",
    "value": 0.880170577
  },
  {
    "from": "KOR",
    "to": "GTM",
    "value": 0.24627944000000002
  },
  {
    "from": "KOR",
    "to": "GUM",
    "value": 0.109175043
  },
  {
    "from": "KOR",
    "to": "HKG",
    "value": 30.944789125
  },
  {
    "from": "KOR",
    "to": "HND",
    "value": 0.108093749
  },
  {
    "from": "KOR",
    "to": "HUN",
    "value": 3.246631303
  },
  {
    "from": "KOR",
    "to": "IDN",
    "value": 6.525617063
  },
  {
    "from": "KOR",
    "to": "IND",
    "value": 12.081203687999999
  },
  {
    "from": "KOR",
    "to": "IRL",
    "value": 1.13788281
  },
  {
    "from": "KOR",
    "to": "IRN",
    "value": 0.18616727
  },
  {
    "from": "KOR",
    "to": "IRQ",
    "value": 0.935039659
  },
  {
    "from": "KOR",
    "to": "ISR",
    "value": 1.5078228980000001
  },
  {
    "from": "KOR",
    "to": "ITA",
    "value": 3.43701868
  },
  {
    "from": "KOR",
    "to": "JOR",
    "value": 0.48342488699999997
  },
  {
    "from": "KOR",
    "to": "JPN",
    "value": 25.17422675
  },
  {
    "from": "KOR",
    "to": "KAZ",
    "value": 2.300863896
  },
  {
    "from": "KOR",
    "to": "KEN",
    "value": 0.237562152
  },
  {
    "from": "KOR",
    "to": "KHM",
    "value": 0.613935066
  },
  {
    "from": "KOR",
    "to": "KWT",
    "value": 0.694003151
  },
  {
    "from": "KOR",
    "to": "LBR",
    "value": 2.136400987
  },
  {
    "from": "KOR",
    "to": "LBY",
    "value": 0.33795827100000003
  },
  {
    "from": "KOR",
    "to": "LKA",
    "value": 0.195630943
  },
  {
    "from": "KOR",
    "to": "LTU",
    "value": 0.170704408
  },
  {
    "from": "KOR",
    "to": "MAR",
    "value": 0.365947158
  },
  {
    "from": "KOR",
    "to": "MEX",
    "value": 10.640424594
  },
  {
    "from": "KOR",
    "to": "MHL",
    "value": 4.841425944
  },
  {
    "from": "KOR",
    "to": "MLT",
    "value": 2.0217817190000003
  },
  {
    "from": "KOR",
    "to": "MMR",
    "value": 0.725928642
  },
  {
    "from": "KOR",
    "to": "MNG",
    "value": 0.26914945500000004
  },
  {
    "from": "KOR",
    "to": "MYS",
    "value": 11.5884185
  },
  {
    "from": "KOR",
    "to": "NGA",
    "value": 0.66352141
  },
  {
    "from": "KOR",
    "to": "NIC",
    "value": 0.10331339599999999
  },
  {
    "from": "KOR",
    "to": "NLD",
    "value": 4.533594438
  },
  {
    "from": "KOR",
    "to": "NOR",
    "value": 1.36368577
  },
  {
    "from": "KOR",
    "to": "NZL",
    "value": 1.6335830630000001
  },
  {
    "from": "KOR",
    "to": "OMN",
    "value": 0.61072101
  },
  {
    "from": "KOR",
    "to": "PAK",
    "value": 1.184309844
  },
  {
    "from": "KOR",
    "to": "PAN",
    "value": 1.3707637819999998
  },
  {
    "from": "KOR",
    "to": "PER",
    "value": 0.5681716189999999
  },
  {
    "from": "KOR",
    "to": "PHL",
    "value": 7.319831563
  },
  {
    "from": "KOR",
    "to": "POL",
    "value": 5.729632115
  },
  {
    "from": "KOR",
    "to": "PRT",
    "value": 0.648513204
  },
  {
    "from": "KOR",
    "to": "PRY",
    "value": 0.14193265100000002
  },
  {
    "from": "KOR",
    "to": "QAT",
    "value": 0.35783917
  },
  {
    "from": "KOR",
    "to": "ROU",
    "value": 0.604618274
  },
  {
    "from": "KOR",
    "to": "RUS",
    "value": 7.921781297
  },
  {
    "from": "KOR",
    "to": "SAU",
    "value": 4.119943945
  },
  {
    "from": "KOR",
    "to": "SDN",
    "value": 0.14198395000000003
  },
  {
    "from": "KOR",
    "to": "SGP",
    "value": 10.941242
  },
  {
    "from": "KOR",
    "to": "SLV",
    "value": 0.17166124
  },
  {
    "from": "KOR",
    "to": "SRB",
    "value": 0.238718617
  },
  {
    "from": "KOR",
    "to": "SVK",
    "value": 2.524217021
  },
  {
    "from": "KOR",
    "to": "SVN",
    "value": 0.828878566
  },
  {
    "from": "KOR",
    "to": "SWE",
    "value": 0.9821985919999999
  },
  {
    "from": "KOR",
    "to": "TGO",
    "value": 0.8123849179999999
  },
  {
    "from": "KOR",
    "to": "THA",
    "value": 7.295668625
  },
  {
    "from": "KOR",
    "to": "TUN",
    "value": 0.15565742999999999
  },
  {
    "from": "KOR",
    "to": "TUR",
    "value": 5.7093803439999995
  },
  {
    "from": "KOR",
    "to": "TWN",
    "value": 17.35294875
  },
  {
    "from": "KOR",
    "to": "TZA",
    "value": 0.151389127
  },
  {
    "from": "KOR",
    "to": "UKR",
    "value": 0.482470946
  },
  {
    "from": "KOR",
    "to": "USA",
    "value": 74.993721
  },
  {
    "from": "KOR",
    "to": "UZB",
    "value": 1.85243541
  },
  {
    "from": "KOR",
    "to": "VNM",
    "value": 48.024277875
  },
  {
    "from": "KOR",
    "to": "YEM",
    "value": 0.157919873
  },
  {
    "from": "KOR",
    "to": "ZAF",
    "value": 0.708038578
  },
  {
    "from": "KWT",
    "to": "ARE",
    "value": 1.373787531
  },
  {
    "from": "KWT",
    "to": "CHN",
    "value": 9.821402375
  },
  {
    "from": "KWT",
    "to": "EGY",
    "value": 1.745401625
  },
  {
    "from": "KWT",
    "to": "ETH",
    "value": 0.53070768
  },
  {
    "from": "KWT",
    "to": "FRA",
    "value": 0.16098252700000001
  },
  {
    "from": "KWT",
    "to": "GBR",
    "value": 0.284585082
  },
  {
    "from": "KWT",
    "to": "IDN",
    "value": 0.279659766
  },
  {
    "from": "KWT",
    "to": "IND",
    "value": 5.917802625
  },
  {
    "from": "KWT",
    "to": "IRQ",
    "value": 0.387143195
  },
  {
    "from": "KWT",
    "to": "JOR",
    "value": 0.119536968
  },
  {
    "from": "KWT",
    "to": "JPN",
    "value": 4.038421153
  },
  {
    "from": "KWT",
    "to": "KEN",
    "value": 0.19594422
  },
  {
    "from": "KWT",
    "to": "KOR",
    "value": 5.166668951
  },
  {
    "from": "KWT",
    "to": "LBN",
    "value": 0.184715383
  },
  {
    "from": "KWT",
    "to": "MYS",
    "value": 0.135934152
  },
  {
    "from": "KWT",
    "to": "NLD",
    "value": 0.354192869
  },
  {
    "from": "KWT",
    "to": "OMN",
    "value": 0.176915188
  },
  {
    "from": "KWT",
    "to": "PAK",
    "value": 0.7937411879999999
  },
  {
    "from": "KWT",
    "to": "PHL",
    "value": 0.431034838
  },
  {
    "from": "KWT",
    "to": "QAT",
    "value": 0.33870943800000003
  },
  {
    "from": "KWT",
    "to": "SAU",
    "value": 0.724173187
  },
  {
    "from": "KWT",
    "to": "SGP",
    "value": 1.399450418
  },
  {
    "from": "KWT",
    "to": "THA",
    "value": 0.5360350779999999
  },
  {
    "from": "KWT",
    "to": "TWN",
    "value": 2.248974688
  },
  {
    "from": "KWT",
    "to": "USA",
    "value": 0.553020297
  },
  {
    "from": "KWT",
    "to": "VNM",
    "value": 2.844848523
  },
  {
    "from": "LAO",
    "to": "CHN",
    "value": 1.6850950630000001
  },
  {
    "from": "LAO",
    "to": "DEU",
    "value": 0.117817228
  },
  {
    "from": "LAO",
    "to": "JPN",
    "value": 0.126868503
  },
  {
    "from": "LAO",
    "to": "KHM",
    "value": 0.102851282
  },
  {
    "from": "LAO",
    "to": "THA",
    "value": 2.951272875
  },
  {
    "from": "LAO",
    "to": "USA",
    "value": 0.104372687
  },
  {
    "from": "LAO",
    "to": "VNM",
    "value": 0.441227859
  },
  {
    "from": "LBN",
    "to": "ARE",
    "value": 0.5742142659999999
  },
  {
    "from": "LBN",
    "to": "CHE",
    "value": 1.101376574
  },
  {
    "from": "LBN",
    "to": "EGY",
    "value": 0.154636195
  },
  {
    "from": "LBN",
    "to": "GRC",
    "value": 0.120458194
  },
  {
    "from": "LBN",
    "to": "IRQ",
    "value": 0.136108309
  },
  {
    "from": "LBN",
    "to": "KWT",
    "value": 0.105585951
  },
  {
    "from": "LBN",
    "to": "QAT",
    "value": 0.161219086
  },
  {
    "from": "LBN",
    "to": "SAU",
    "value": 0.235519494
  },
  {
    "from": "LBN",
    "to": "SYR",
    "value": 0.12232834299999999
  },
  {
    "from": "LBN",
    "to": "TUR",
    "value": 0.10350801700000001
  },
  {
    "from": "LBN",
    "to": "USA",
    "value": 0.182149257
  },
  {
    "from": "LBR",
    "to": "CHE",
    "value": 0.10132039100000001
  },
  {
    "from": "LBR",
    "to": "FRA",
    "value": 0.11879652099999999
  },
  {
    "from": "LBY",
    "to": "ARE",
    "value": 0.88795425
  },
  {
    "from": "LBY",
    "to": "AUT",
    "value": 0.12254939599999999
  },
  {
    "from": "LBY",
    "to": "CHE",
    "value": 0.1279775
  },
  {
    "from": "LBY",
    "to": "CHN",
    "value": 0.7149114769999999
  },
  {
    "from": "LBY",
    "to": "DEU",
    "value": 0.768168266
  },
  {
    "from": "LBY",
    "to": "ESP",
    "value": 0.632733616
  },
  {
    "from": "LBY",
    "to": "FRA",
    "value": 0.46986375199999997
  },
  {
    "from": "LBY",
    "to": "ITA",
    "value": 1.768416748
  },
  {
    "from": "LBY",
    "to": "SGP",
    "value": 0.17390967000000002
  },
  {
    "from": "LBY",
    "to": "THA",
    "value": 0.292113154
  },
  {
    "from": "LBY",
    "to": "TUR",
    "value": 1.649829859
  },
  {
    "from": "LBY",
    "to": "USA",
    "value": 0.19782212400000002
  },
  {
    "from": "LKA",
    "to": "ARE",
    "value": 0.226414063
  },
  {
    "from": "LKA",
    "to": "AUS",
    "value": 0.193372693
  },
  {
    "from": "LKA",
    "to": "BEL",
    "value": 0.309162938
  },
  {
    "from": "LKA",
    "to": "BGD",
    "value": 0.160771988
  },
  {
    "from": "LKA",
    "to": "CAN",
    "value": 0.239492805
  },
  {
    "from": "LKA",
    "to": "CHE",
    "value": 0.182477456
  },
  {
    "from": "LKA",
    "to": "CHN",
    "value": 0.269678324
  },
  {
    "from": "LKA",
    "to": "DEU",
    "value": 0.671951332
  },
  {
    "from": "LKA",
    "to": "ESP",
    "value": 0.108926129
  },
  {
    "from": "LKA",
    "to": "FRA",
    "value": 0.204837774
  },
  {
    "from": "LKA",
    "to": "GBR",
    "value": 0.928981001
  },
  {
    "from": "LKA",
    "to": "HKG",
    "value": 0.131522886
  },
  {
    "from": "LKA",
    "to": "IND",
    "value": 0.7412216949999999
  },
  {
    "from": "LKA",
    "to": "IRQ",
    "value": 0.11950222
  },
  {
    "from": "LKA",
    "to": "ITA",
    "value": 0.461258701
  },
  {
    "from": "LKA",
    "to": "JPN",
    "value": 0.217132191
  },
  {
    "from": "LKA",
    "to": "KOR",
    "value": 0.10097983
  },
  {
    "from": "LKA",
    "to": "MEX",
    "value": 0.151278182
  },
  {
    "from": "LKA",
    "to": "NLD",
    "value": 0.312042211
  },
  {
    "from": "LKA",
    "to": "POL",
    "value": 0.110951014
  },
  {
    "from": "LKA",
    "to": "RUS",
    "value": 0.211562456
  },
  {
    "from": "LKA",
    "to": "SGP",
    "value": 0.120210758
  },
  {
    "from": "LKA",
    "to": "TUR",
    "value": 0.192335168
  },
  {
    "from": "LKA",
    "to": "USA",
    "value": 2.6042947340000002
  },
  {
    "from": "LSO",
    "to": "BEL",
    "value": 0.280496832
  },
  {
    "from": "LSO",
    "to": "USA",
    "value": 0.296070695
  },
  {
    "from": "LSO",
    "to": "ZAF",
    "value": 0.26934939799999996
  },
  {
    "from": "LTU",
    "to": "AUS",
    "value": 0.123718566
  },
  {
    "from": "LTU",
    "to": "AUT",
    "value": 0.34848637
  },
  {
    "from": "LTU",
    "to": "BEL",
    "value": 0.693145984
  },
  {
    "from": "LTU",
    "to": "BGR",
    "value": 0.10276108
  },
  {
    "from": "LTU",
    "to": "BLR",
    "value": 1.127219359
  },
  {
    "from": "LTU",
    "to": "CAN",
    "value": 0.152985586
  },
  {
    "from": "LTU",
    "to": "CHE",
    "value": 0.193823433
  },
  {
    "from": "LTU",
    "to": "CHN",
    "value": 0.380607992
  },
  {
    "from": "LTU",
    "to": "CZE",
    "value": 0.440975406
  },
  {
    "from": "LTU",
    "to": "DEU",
    "value": 2.5742681409999997
  },
  {
    "from": "LTU",
    "to": "DNK",
    "value": 0.894414375
  },
  {
    "from": "LTU",
    "to": "DZA",
    "value": 0.11260471300000001
  },
  {
    "from": "LTU",
    "to": "ESP",
    "value": 0.436508789
  },
  {
    "from": "LTU",
    "to": "EST",
    "value": 1.340398594
  },
  {
    "from": "LTU",
    "to": "FIN",
    "value": 0.651624086
  },
  {
    "from": "LTU",
    "to": "FRA",
    "value": 0.7796515509999999
  },
  {
    "from": "LTU",
    "to": "GBR",
    "value": 1.379338633
  },
  {
    "from": "LTU",
    "to": "HUN",
    "value": 0.22697673999999998
  },
  {
    "from": "LTU",
    "to": "IND",
    "value": 0.198533898
  },
  {
    "from": "LTU",
    "to": "IRL",
    "value": 0.119868467
  },
  {
    "from": "LTU",
    "to": "ISR",
    "value": 0.112591758
  },
  {
    "from": "LTU",
    "to": "ITA",
    "value": 0.710343875
  },
  {
    "from": "LTU",
    "to": "JPN",
    "value": 0.148340374
  },
  {
    "from": "LTU",
    "to": "KAZ",
    "value": 0.401313173
  },
  {
    "from": "LTU",
    "to": "LVA",
    "value": 2.951700563
  },
  {
    "from": "LTU",
    "to": "NGA",
    "value": 0.569928275
  },
  {
    "from": "LTU",
    "to": "NLD",
    "value": 1.809110469
  },
  {
    "from": "LTU",
    "to": "NOR",
    "value": 1.068758967
  },
  {
    "from": "LTU",
    "to": "POL",
    "value": 2.006316031
  },
  {
    "from": "LTU",
    "to": "ROU",
    "value": 0.143743415
  },
  {
    "from": "LTU",
    "to": "RUS",
    "value": 4.117436078
  },
  {
    "from": "LTU",
    "to": "SAU",
    "value": 0.252292008
  },
  {
    "from": "LTU",
    "to": "SGP",
    "value": 0.10426993700000001
  },
  {
    "from": "LTU",
    "to": "SVK",
    "value": 0.121134164
  },
  {
    "from": "LTU",
    "to": "SWE",
    "value": 1.442505527
  },
  {
    "from": "LTU",
    "to": "TUR",
    "value": 0.42531347999999997
  },
  {
    "from": "LTU",
    "to": "UKR",
    "value": 0.965799125
  },
  {
    "from": "LTU",
    "to": "USA",
    "value": 1.413372844
  },
  {
    "from": "LTU",
    "to": "UZB",
    "value": 0.311583778
  },
  {
    "from": "LTU",
    "to": "ZAF",
    "value": 0.102329633
  },
  {
    "from": "LUX",
    "to": "AUT",
    "value": 0.33791007900000003
  },
  {
    "from": "LUX",
    "to": "BEL",
    "value": 1.779957109
  },
  {
    "from": "LUX",
    "to": "CAN",
    "value": 0.14404088099999998
  },
  {
    "from": "LUX",
    "to": "CHE",
    "value": 0.23711428
  },
  {
    "from": "LUX",
    "to": "CHN",
    "value": 0.237622771
  },
  {
    "from": "LUX",
    "to": "CZE",
    "value": 0.176056726
  },
  {
    "from": "LUX",
    "to": "DEU",
    "value": 3.5265529530000004
  },
  {
    "from": "LUX",
    "to": "DNK",
    "value": 0.158971404
  },
  {
    "from": "LUX",
    "to": "ESP",
    "value": 0.42595461700000004
  },
  {
    "from": "LUX",
    "to": "FRA",
    "value": 2.559618586
  },
  {
    "from": "LUX",
    "to": "GBR",
    "value": 0.523807964
  },
  {
    "from": "LUX",
    "to": "HKG",
    "value": 0.11564123
  },
  {
    "from": "LUX",
    "to": "HUN",
    "value": 0.128824413
  },
  {
    "from": "LUX",
    "to": "ISR",
    "value": 0.15904819699999997
  },
  {
    "from": "LUX",
    "to": "ITA",
    "value": 0.590642273
  },
  {
    "from": "LUX",
    "to": "MLT",
    "value": 0.238074758
  },
  {
    "from": "LUX",
    "to": "NLD",
    "value": 0.943768674
  },
  {
    "from": "LUX",
    "to": "POL",
    "value": 0.37944682199999996
  },
  {
    "from": "LUX",
    "to": "ROU",
    "value": 0.115862486
  },
  {
    "from": "LUX",
    "to": "RUS",
    "value": 0.150001633
  },
  {
    "from": "LUX",
    "to": "SGP",
    "value": 0.112297996
  },
  {
    "from": "LUX",
    "to": "SWE",
    "value": 0.232259073
  },
  {
    "from": "LUX",
    "to": "TUR",
    "value": 0.19676953400000002
  },
  {
    "from": "LUX",
    "to": "USA",
    "value": 0.38827738
  },
  {
    "from": "LVA",
    "to": "ARE",
    "value": 0.101831602
  },
  {
    "from": "LVA",
    "to": "BEL",
    "value": 0.219669422
  },
  {
    "from": "LVA",
    "to": "BLR",
    "value": 0.202440333
  },
  {
    "from": "LVA",
    "to": "CHN",
    "value": 0.185366891
  },
  {
    "from": "LVA",
    "to": "CZE",
    "value": 0.16422034700000002
  },
  {
    "from": "LVA",
    "to": "DEU",
    "value": 1.091702844
  },
  {
    "from": "LVA",
    "to": "DNK",
    "value": 0.7504236409999999
  },
  {
    "from": "LVA",
    "to": "ESP",
    "value": 0.20084882
  },
  {
    "from": "LVA",
    "to": "EST",
    "value": 1.6008465630000002
  },
  {
    "from": "LVA",
    "to": "FIN",
    "value": 0.386391625
  },
  {
    "from": "LVA",
    "to": "FRA",
    "value": 0.331610246
  },
  {
    "from": "LVA",
    "to": "GBR",
    "value": 0.8932376559999999
  },
  {
    "from": "LVA",
    "to": "IND",
    "value": 0.15755989499999998
  },
  {
    "from": "LVA",
    "to": "ITA",
    "value": 0.23511230900000002
  },
  {
    "from": "LVA",
    "to": "LTU",
    "value": 2.467259813
  },
  {
    "from": "LVA",
    "to": "NGA",
    "value": 0.200882275
  },
  {
    "from": "LVA",
    "to": "NLD",
    "value": 0.564278156
  },
  {
    "from": "LVA",
    "to": "NOR",
    "value": 0.31450528299999997
  },
  {
    "from": "LVA",
    "to": "POL",
    "value": 0.669627262
  },
  {
    "from": "LVA",
    "to": "RUS",
    "value": 1.268315676
  },
  {
    "from": "LVA",
    "to": "SAU",
    "value": 0.151610732
  },
  {
    "from": "LVA",
    "to": "SWE",
    "value": 0.847577
  },
  {
    "from": "LVA",
    "to": "TUR",
    "value": 0.18015773399999999
  },
  {
    "from": "LVA",
    "to": "UKR",
    "value": 0.25523543
  },
  {
    "from": "LVA",
    "to": "USA",
    "value": 0.455262
  },
  {
    "from": "LVA",
    "to": "UZB",
    "value": 0.238852271
  },
  {
    "from": "MAC",
    "to": "CHN",
    "value": 0.142930158
  },
  {
    "from": "MAC",
    "to": "HKG",
    "value": 0.827477219
  },
  {
    "from": "MAR",
    "to": "ARE",
    "value": 0.136555594
  },
  {
    "from": "MAR",
    "to": "ARG",
    "value": 0.246534094
  },
  {
    "from": "MAR",
    "to": "AUT",
    "value": 0.24954796299999998
  },
  {
    "from": "MAR",
    "to": "BEL",
    "value": 0.450975996
  },
  {
    "from": "MAR",
    "to": "BGD",
    "value": 0.112039778
  },
  {
    "from": "MAR",
    "to": "BRA",
    "value": 1.158310922
  },
  {
    "from": "MAR",
    "to": "CAN",
    "value": 0.26756805300000003
  },
  {
    "from": "MAR",
    "to": "CHE",
    "value": 0.27080575
  },
  {
    "from": "MAR",
    "to": "CHN",
    "value": 0.412539172
  },
  {
    "from": "MAR",
    "to": "CIV",
    "value": 0.24984545000000002
  },
  {
    "from": "MAR",
    "to": "CZE",
    "value": 0.221859886
  },
  {
    "from": "MAR",
    "to": "DEU",
    "value": 1.2021177809999999
  },
  {
    "from": "MAR",
    "to": "DJI",
    "value": 0.248682238
  },
  {
    "from": "MAR",
    "to": "DZA",
    "value": 0.133687373
  },
  {
    "from": "MAR",
    "to": "ESP",
    "value": 6.964238031000001
  },
  {
    "from": "MAR",
    "to": "ETH",
    "value": 0.2573805
  },
  {
    "from": "MAR",
    "to": "FRA",
    "value": 6.1245074299999995
  },
  {
    "from": "MAR",
    "to": "GBR",
    "value": 0.765228244
  },
  {
    "from": "MAR",
    "to": "GHA",
    "value": 0.127367227
  },
  {
    "from": "MAR",
    "to": "HKG",
    "value": 0.107588276
  },
  {
    "from": "MAR",
    "to": "IND",
    "value": 1.3889536880000002
  },
  {
    "from": "MAR",
    "to": "IRL",
    "value": 0.118892655
  },
  {
    "from": "MAR",
    "to": "ITA",
    "value": 1.603314105
  },
  {
    "from": "MAR",
    "to": "JPN",
    "value": 0.282609891
  },
  {
    "from": "MAR",
    "to": "KOR",
    "value": 0.14959021900000002
  },
  {
    "from": "MAR",
    "to": "MEX",
    "value": 0.272016328
  },
  {
    "from": "MAR",
    "to": "MRT",
    "value": 0.189043837
  },
  {
    "from": "MAR",
    "to": "NGA",
    "value": 0.18612537599999998
  },
  {
    "from": "MAR",
    "to": "NLD",
    "value": 0.969734977
  },
  {
    "from": "MAR",
    "to": "PAK",
    "value": 0.31808625799999996
  },
  {
    "from": "MAR",
    "to": "POL",
    "value": 0.5395866090000001
  },
  {
    "from": "MAR",
    "to": "PRT",
    "value": 0.357718821
  },
  {
    "from": "MAR",
    "to": "ROU",
    "value": 0.21757583600000002
  },
  {
    "from": "MAR",
    "to": "RUS",
    "value": 0.34520660200000003
  },
  {
    "from": "MAR",
    "to": "SAU",
    "value": 0.203357383
  },
  {
    "from": "MAR",
    "to": "SEN",
    "value": 0.224711093
  },
  {
    "from": "MAR",
    "to": "SGP",
    "value": 0.23424612
  },
  {
    "from": "MAR",
    "to": "SVK",
    "value": 0.100437255
  },
  {
    "from": "MAR",
    "to": "SWE",
    "value": 0.108126516
  },
  {
    "from": "MAR",
    "to": "TUR",
    "value": 0.759867523
  },
  {
    "from": "MAR",
    "to": "USA",
    "value": 1.120252838
  },
  {
    "from": "MDA",
    "to": "DEU",
    "value": 0.263236355
  },
  {
    "from": "MDA",
    "to": "ITA",
    "value": 0.24085937899999998
  },
  {
    "from": "MDA",
    "to": "POL",
    "value": 0.14171106400000003
  },
  {
    "from": "MDA",
    "to": "ROU",
    "value": 0.792377953
  },
  {
    "from": "MDA",
    "to": "RUS",
    "value": 0.278054542
  },
  {
    "from": "MDA",
    "to": "TUR",
    "value": 0.18054609400000002
  },
  {
    "from": "MDG",
    "to": "ARE",
    "value": 0.199113969
  },
  {
    "from": "MDG",
    "to": "CHN",
    "value": 0.131517789
  },
  {
    "from": "MDG",
    "to": "DEU",
    "value": 0.197393695
  },
  {
    "from": "MDG",
    "to": "FRA",
    "value": 0.482969453
  },
  {
    "from": "MDG",
    "to": "USA",
    "value": 0.498231855
  },
  {
    "from": "MEX",
    "to": "ARE",
    "value": 0.906669772
  },
  {
    "from": "MEX",
    "to": "ARG",
    "value": 0.902235614
  },
  {
    "from": "MEX",
    "to": "AUS",
    "value": 1.845088055
  },
  {
    "from": "MEX",
    "to": "AUT",
    "value": 0.358236689
  },
  {
    "from": "MEX",
    "to": "BEL",
    "value": 1.536320906
  },
  {
    "from": "MEX",
    "to": "BLZ",
    "value": 0.13601639699999998
  },
  {
    "from": "MEX",
    "to": "BOL",
    "value": 0.150001402
  },
  {
    "from": "MEX",
    "to": "BRA",
    "value": 3.612636656
  },
  {
    "from": "MEX",
    "to": "CAN",
    "value": 15.735110594
  },
  {
    "from": "MEX",
    "to": "CHE",
    "value": 1.172235875
  },
  {
    "from": "MEX",
    "to": "CHL",
    "value": 1.502208688
  },
  {
    "from": "MEX",
    "to": "CHN",
    "value": 11.54252025
  },
  {
    "from": "MEX",
    "to": "COL",
    "value": 2.7666375309999998
  },
  {
    "from": "MEX",
    "to": "CRI",
    "value": 0.902150447
  },
  {
    "from": "MEX",
    "to": "CUB",
    "value": 0.160594138
  },
  {
    "from": "MEX",
    "to": "CZE",
    "value": 0.735769439
  },
  {
    "from": "MEX",
    "to": "DEU",
    "value": 8.152545109
  },
  {
    "from": "MEX",
    "to": "DNK",
    "value": 0.21967054
  },
  {
    "from": "MEX",
    "to": "DOM",
    "value": 0.643212355
  },
  {
    "from": "MEX",
    "to": "ECU",
    "value": 0.526019039
  },
  {
    "from": "MEX",
    "to": "EGY",
    "value": 0.142753948
  },
  {
    "from": "MEX",
    "to": "ESP",
    "value": 3.595372375
  },
  {
    "from": "MEX",
    "to": "FIN",
    "value": 0.29651659
  },
  {
    "from": "MEX",
    "to": "FRA",
    "value": 1.599820445
  },
  {
    "from": "MEX",
    "to": "GBR",
    "value": 3.059949047
  },
  {
    "from": "MEX",
    "to": "GTM",
    "value": 2.074647219
  },
  {
    "from": "MEX",
    "to": "HKG",
    "value": 1.603140594
  },
  {
    "from": "MEX",
    "to": "HND",
    "value": 0.547041349
  },
  {
    "from": "MEX",
    "to": "HUN",
    "value": 0.274141155
  },
  {
    "from": "MEX",
    "to": "IDN",
    "value": 0.273648457
  },
  {
    "from": "MEX",
    "to": "IND",
    "value": 2.928263313
  },
  {
    "from": "MEX",
    "to": "IRL",
    "value": 0.413051928
  },
  {
    "from": "MEX",
    "to": "ISR",
    "value": 0.147377276
  },
  {
    "from": "MEX",
    "to": "ITA",
    "value": 1.109634906
  },
  {
    "from": "MEX",
    "to": "JOR",
    "value": 0.17058856400000003
  },
  {
    "from": "MEX",
    "to": "JPN",
    "value": 4.738041563
  },
  {
    "from": "MEX",
    "to": "KOR",
    "value": 5.861925
  },
  {
    "from": "MEX",
    "to": "KWT",
    "value": 0.238715477
  },
  {
    "from": "MEX",
    "to": "MYS",
    "value": 0.398669289
  },
  {
    "from": "MEX",
    "to": "NGA",
    "value": 0.13479353
  },
  {
    "from": "MEX",
    "to": "NIC",
    "value": 0.783721385
  },
  {
    "from": "MEX",
    "to": "NLD",
    "value": 2.080793453
  },
  {
    "from": "MEX",
    "to": "NOR",
    "value": 0.27962093800000004
  },
  {
    "from": "MEX",
    "to": "NZL",
    "value": 0.273936667
  },
  {
    "from": "MEX",
    "to": "PAK",
    "value": 0.132279203
  },
  {
    "from": "MEX",
    "to": "PAN",
    "value": 0.520432918
  },
  {
    "from": "MEX",
    "to": "PER",
    "value": 1.327897338
  },
  {
    "from": "MEX",
    "to": "PHL",
    "value": 0.10688927000000001
  },
  {
    "from": "MEX",
    "to": "POL",
    "value": 0.6515694129999999
  },
  {
    "from": "MEX",
    "to": "PRY",
    "value": 0.122090963
  },
  {
    "from": "MEX",
    "to": "QAT",
    "value": 0.184927821
  },
  {
    "from": "MEX",
    "to": "RUS",
    "value": 0.9299031310000001
  },
  {
    "from": "MEX",
    "to": "SAU",
    "value": 0.7518748980000001
  },
  {
    "from": "MEX",
    "to": "SGP",
    "value": 1.516606078
  },
  {
    "from": "MEX",
    "to": "SLV",
    "value": 0.974516941
  },
  {
    "from": "MEX",
    "to": "SVK",
    "value": 0.120599666
  },
  {
    "from": "MEX",
    "to": "SWE",
    "value": 0.157290805
  },
  {
    "from": "MEX",
    "to": "THA",
    "value": 0.6308838179999999
  },
  {
    "from": "MEX",
    "to": "TUR",
    "value": 0.801773297
  },
  {
    "from": "MEX",
    "to": "TWN",
    "value": 4.809560875
  },
  {
    "from": "MEX",
    "to": "UKR",
    "value": 0.21620588300000002
  },
  {
    "from": "MEX",
    "to": "URY",
    "value": 0.167477932
  },
  {
    "from": "MEX",
    "to": "USA",
    "value": 321.032447
  },
  {
    "from": "MEX",
    "to": "VEN",
    "value": 0.22292162899999998
  },
  {
    "from": "MEX",
    "to": "VNM",
    "value": 0.495191295
  },
  {
    "from": "MEX",
    "to": "ZAF",
    "value": 0.414800432
  },
  {
    "from": "MHL",
    "to": "DNK",
    "value": 0.136094141
  },
  {
    "from": "MHL",
    "to": "NLD",
    "value": 0.211673578
  },
  {
    "from": "MKD",
    "to": "BEL",
    "value": 0.181876703
  },
  {
    "from": "MKD",
    "to": "BGR",
    "value": 0.31815182799999997
  },
  {
    "from": "MKD",
    "to": "CHN",
    "value": 0.188659227
  },
  {
    "from": "MKD",
    "to": "CZE",
    "value": 0.264022977
  },
  {
    "from": "MKD",
    "to": "DEU",
    "value": 3.1407414530000004
  },
  {
    "from": "MKD",
    "to": "ESP",
    "value": 0.10496700199999999
  },
  {
    "from": "MKD",
    "to": "GBR",
    "value": 0.16766546499999999
  },
  {
    "from": "MKD",
    "to": "GRC",
    "value": 0.208932844
  },
  {
    "from": "MKD",
    "to": "HUN",
    "value": 0.190605731
  },
  {
    "from": "MKD",
    "to": "ITA",
    "value": 0.17178318299999998
  },
  {
    "from": "MKD",
    "to": "NLD",
    "value": 0.12758641499999998
  },
  {
    "from": "MKD",
    "to": "POL",
    "value": 0.140796072
  },
  {
    "from": "MKD",
    "to": "ROU",
    "value": 0.123488537
  },
  {
    "from": "MKD",
    "to": "SRB",
    "value": 0.521835164
  },
  {
    "from": "MKD",
    "to": "SVK",
    "value": 0.104498776
  },
  {
    "from": "MKD",
    "to": "TUR",
    "value": 0.127684097
  },
  {
    "from": "MKD",
    "to": "USA",
    "value": 0.14399792800000003
  },
  {
    "from": "MLI",
    "to": "ARE",
    "value": 2.94963075
  },
  {
    "from": "MLI",
    "to": "AUS",
    "value": 0.28366582799999995
  },
  {
    "from": "MLI",
    "to": "CHE",
    "value": 1.49991458
  },
  {
    "from": "MLI",
    "to": "CHN",
    "value": 0.154224727
  },
  {
    "from": "MLT",
    "to": "CHN",
    "value": 0.116199814
  },
  {
    "from": "MLT",
    "to": "DEU",
    "value": 0.498542097
  },
  {
    "from": "MLT",
    "to": "ESP",
    "value": 0.107082306
  },
  {
    "from": "MLT",
    "to": "FRA",
    "value": 0.307399407
  },
  {
    "from": "MLT",
    "to": "HKG",
    "value": 0.17621104099999998
  },
  {
    "from": "MLT",
    "to": "IND",
    "value": 0.13417181
  },
  {
    "from": "MLT",
    "to": "ITA",
    "value": 0.258266453
  },
  {
    "from": "MLT",
    "to": "JPN",
    "value": 0.183729861
  },
  {
    "from": "MLT",
    "to": "MYS",
    "value": 0.10251631900000001
  },
  {
    "from": "MLT",
    "to": "SGP",
    "value": 0.18663134
  },
  {
    "from": "MLT",
    "to": "TUR",
    "value": 0.110250338
  },
  {
    "from": "MLT",
    "to": "USA",
    "value": 0.167486136
  },
  {
    "from": "MMR",
    "to": "ARE",
    "value": 0.109776769
  },
  {
    "from": "MMR",
    "to": "AUT",
    "value": 0.175950405
  },
  {
    "from": "MMR",
    "to": "BEL",
    "value": 0.211740526
  },
  {
    "from": "MMR",
    "to": "CAN",
    "value": 0.13464205799999998
  },
  {
    "from": "MMR",
    "to": "CHE",
    "value": 0.14326507500000002
  },
  {
    "from": "MMR",
    "to": "CHN",
    "value": 5.3891285
  },
  {
    "from": "MMR",
    "to": "CZE",
    "value": 0.124249095
  },
  {
    "from": "MMR",
    "to": "DEU",
    "value": 1.308900349
  },
  {
    "from": "MMR",
    "to": "DNK",
    "value": 0.16866592000000002
  },
  {
    "from": "MMR",
    "to": "ESP",
    "value": 0.7545577809999999
  },
  {
    "from": "MMR",
    "to": "FRA",
    "value": 0.258694771
  },
  {
    "from": "MMR",
    "to": "GBR",
    "value": 0.39777361
  },
  {
    "from": "MMR",
    "to": "HKG",
    "value": 0.150143788
  },
  {
    "from": "MMR",
    "to": "IDN",
    "value": 0.202127815
  },
  {
    "from": "MMR",
    "to": "IND",
    "value": 0.645041508
  },
  {
    "from": "MMR",
    "to": "ITA",
    "value": 0.301166009
  },
  {
    "from": "MMR",
    "to": "JPN",
    "value": 1.452632449
  },
  {
    "from": "MMR",
    "to": "KOR",
    "value": 0.517133488
  },
  {
    "from": "MMR",
    "to": "MYS",
    "value": 0.285139242
  },
  {
    "from": "MMR",
    "to": "NLD",
    "value": 0.35599068300000003
  },
  {
    "from": "MMR",
    "to": "PHL",
    "value": 0.172296117
  },
  {
    "from": "MMR",
    "to": "POL",
    "value": 0.361345131
  },
  {
    "from": "MMR",
    "to": "RUS",
    "value": 0.147248451
  },
  {
    "from": "MMR",
    "to": "SGP",
    "value": 0.140125834
  },
  {
    "from": "MMR",
    "to": "THA",
    "value": 2.751580188
  },
  {
    "from": "MMR",
    "to": "USA",
    "value": 1.147033087
  },
  {
    "from": "MMR",
    "to": "VNM",
    "value": 0.249330758
  },
  {
    "from": "MNE",
    "to": "SRB",
    "value": 0.117277703
  },
  {
    "from": "MNG",
    "to": "CHE",
    "value": 2.584359795
  },
  {
    "from": "MNG",
    "to": "CHN",
    "value": 5.3979932029999995
  },
  {
    "from": "MNG",
    "to": "SGP",
    "value": 0.152017188
  },
  {
    "from": "MOZ",
    "to": "ARE",
    "value": 0.217910164
  },
  {
    "from": "MOZ",
    "to": "CHN",
    "value": 0.417440016
  },
  {
    "from": "MOZ",
    "to": "DEU",
    "value": 0.13947595699999998
  },
  {
    "from": "MOZ",
    "to": "ESP",
    "value": 0.20328141
  },
  {
    "from": "MOZ",
    "to": "GBR",
    "value": 0.377136645
  },
  {
    "from": "MOZ",
    "to": "IND",
    "value": 0.709318656
  },
  {
    "from": "MOZ",
    "to": "ITA",
    "value": 0.33632811300000004
  },
  {
    "from": "MOZ",
    "to": "KOR",
    "value": 0.190847283
  },
  {
    "from": "MOZ",
    "to": "NLD",
    "value": 0.20807169699999997
  },
  {
    "from": "MOZ",
    "to": "POL",
    "value": 0.178771457
  },
  {
    "from": "MOZ",
    "to": "SGP",
    "value": 0.145385866
  },
  {
    "from": "MOZ",
    "to": "USA",
    "value": 0.121835629
  },
  {
    "from": "MOZ",
    "to": "ZAF",
    "value": 0.731674156
  },
  {
    "from": "MOZ",
    "to": "ZWE",
    "value": 0.14277791399999998
  },
  {
    "from": "MRT",
    "to": "CAN",
    "value": 0.283585615
  },
  {
    "from": "MRT",
    "to": "CHE",
    "value": 0.562516998
  },
  {
    "from": "MRT",
    "to": "CHN",
    "value": 1.252300078
  },
  {
    "from": "MRT",
    "to": "DEU",
    "value": 0.130556195
  },
  {
    "from": "MRT",
    "to": "ESP",
    "value": 0.30553468
  },
  {
    "from": "MRT",
    "to": "ITA",
    "value": 0.137385738
  },
  {
    "from": "MRT",
    "to": "JPN",
    "value": 0.208868094
  },
  {
    "from": "MUS",
    "to": "FRA",
    "value": 0.201812873
  },
  {
    "from": "MUS",
    "to": "GBR",
    "value": 0.154507131
  },
  {
    "from": "MUS",
    "to": "ITA",
    "value": 0.100916597
  },
  {
    "from": "MUS",
    "to": "MDG",
    "value": 0.11235242
  },
  {
    "from": "MUS",
    "to": "USA",
    "value": 0.185103779
  },
  {
    "from": "MUS",
    "to": "ZAF",
    "value": 0.17030081700000002
  },
  {
    "from": "MUS",
    "to": "ZWE",
    "value": 0.147658336
  },
  {
    "from": "MWI",
    "to": "BEL",
    "value": 0.161079076
  },
  {
    "from": "MYS",
    "to": "AFG",
    "value": 0.1184285
  },
  {
    "from": "MYS",
    "to": "AGO",
    "value": 0.14022485099999998
  },
  {
    "from": "MYS",
    "to": "ARE",
    "value": 2.171051875
  },
  {
    "from": "MYS",
    "to": "ARG",
    "value": 0.25153158400000003
  },
  {
    "from": "MYS",
    "to": "AUS",
    "value": 6.37645
  },
  {
    "from": "MYS",
    "to": "AUT",
    "value": 0.347827537
  },
  {
    "from": "MYS",
    "to": "BEL",
    "value": 1.105238172
  },
  {
    "from": "MYS",
    "to": "BGD",
    "value": 1.228386625
  },
  {
    "from": "MYS",
    "to": "BGR",
    "value": 0.101508213
  },
  {
    "from": "MYS",
    "to": "BRA",
    "value": 1.029900879
  },
  {
    "from": "MYS",
    "to": "BRN",
    "value": 0.8461725
  },
  {
    "from": "MYS",
    "to": "CAN",
    "value": 1.504269074
  },
  {
    "from": "MYS",
    "to": "CHE",
    "value": 1.003982906
  },
  {
    "from": "MYS",
    "to": "CHL",
    "value": 0.211645337
  },
  {
    "from": "MYS",
    "to": "CHN",
    "value": 38.665944
  },
  {
    "from": "MYS",
    "to": "CIV",
    "value": 0.11495076700000001
  },
  {
    "from": "MYS",
    "to": "COL",
    "value": 0.161673119
  },
  {
    "from": "MYS",
    "to": "CRI",
    "value": 0.217114754
  },
  {
    "from": "MYS",
    "to": "CZE",
    "value": 1.3245988089999998
  },
  {
    "from": "MYS",
    "to": "DEU",
    "value": 7.112201656000001
  },
  {
    "from": "MYS",
    "to": "DJI",
    "value": 0.109434939
  },
  {
    "from": "MYS",
    "to": "DNK",
    "value": 0.236913388
  },
  {
    "from": "MYS",
    "to": "EGY",
    "value": 0.429530352
  },
  {
    "from": "MYS",
    "to": "ESP",
    "value": 1.25820843
  },
  {
    "from": "MYS",
    "to": "EST",
    "value": 0.109179201
  },
  {
    "from": "MYS",
    "to": "ETH",
    "value": 0.129933236
  },
  {
    "from": "MYS",
    "to": "FIN",
    "value": 0.288653777
  },
  {
    "from": "MYS",
    "to": "FRA",
    "value": 1.547224578
  },
  {
    "from": "MYS",
    "to": "GBR",
    "value": 2.3589310780000003
  },
  {
    "from": "MYS",
    "to": "GHA",
    "value": 0.299049164
  },
  {
    "from": "MYS",
    "to": "GRC",
    "value": 0.112581052
  },
  {
    "from": "MYS",
    "to": "HKG",
    "value": 18.234444625
  },
  {
    "from": "MYS",
    "to": "HUN",
    "value": 0.750571435
  },
  {
    "from": "MYS",
    "to": "IDN",
    "value": 7.3731315
  },
  {
    "from": "MYS",
    "to": "IND",
    "value": 7.283935875
  },
  {
    "from": "MYS",
    "to": "IRL",
    "value": 0.397696473
  },
  {
    "from": "MYS",
    "to": "IRN",
    "value": 0.320438105
  },
  {
    "from": "MYS",
    "to": "IRQ",
    "value": 0.119474167
  },
  {
    "from": "MYS",
    "to": "ITA",
    "value": 1.3630232660000001
  },
  {
    "from": "MYS",
    "to": "JOR",
    "value": 0.132505706
  },
  {
    "from": "MYS",
    "to": "JPN",
    "value": 15.537725
  },
  {
    "from": "MYS",
    "to": "KAZ",
    "value": 0.130478382
  },
  {
    "from": "MYS",
    "to": "KEN",
    "value": 0.5170608130000001
  },
  {
    "from": "MYS",
    "to": "KHM",
    "value": 0.470090273
  },
  {
    "from": "MYS",
    "to": "KOR",
    "value": 8.514745
  },
  {
    "from": "MYS",
    "to": "KWT",
    "value": 0.18481024799999998
  },
  {
    "from": "MYS",
    "to": "LKA",
    "value": 0.698707063
  },
  {
    "from": "MYS",
    "to": "MAR",
    "value": 0.110404005
  },
  {
    "from": "MYS",
    "to": "MDG",
    "value": 0.120894676
  },
  {
    "from": "MYS",
    "to": "MEX",
    "value": 10.267017133
  },
  {
    "from": "MYS",
    "to": "MMR",
    "value": 0.816376578
  },
  {
    "from": "MYS",
    "to": "MOZ",
    "value": 0.22680055100000002
  },
  {
    "from": "MYS",
    "to": "MRT",
    "value": 0.103108034
  },
  {
    "from": "MYS",
    "to": "MUS",
    "value": 0.10792647400000001
  },
  {
    "from": "MYS",
    "to": "NGA",
    "value": 0.729037672
  },
  {
    "from": "MYS",
    "to": "NLD",
    "value": 6.065531953
  },
  {
    "from": "MYS",
    "to": "NOR",
    "value": 0.27427289299999996
  },
  {
    "from": "MYS",
    "to": "NZL",
    "value": 1.007743125
  },
  {
    "from": "MYS",
    "to": "OMN",
    "value": 0.177036765
  },
  {
    "from": "MYS",
    "to": "PAK",
    "value": 1.144407953
  },
  {
    "from": "MYS",
    "to": "PER",
    "value": 0.207815066
  },
  {
    "from": "MYS",
    "to": "PHL",
    "value": 4.268319625
  },
  {
    "from": "MYS",
    "to": "PNG",
    "value": 0.24587289799999998
  },
  {
    "from": "MYS",
    "to": "POL",
    "value": 0.863350364
  },
  {
    "from": "MYS",
    "to": "QAT",
    "value": 0.31380699
  },
  {
    "from": "MYS",
    "to": "ROU",
    "value": 0.16874920399999999
  },
  {
    "from": "MYS",
    "to": "RUS",
    "value": 0.9526687439999999
  },
  {
    "from": "MYS",
    "to": "SAU",
    "value": 1.414140172
  },
  {
    "from": "MYS",
    "to": "SEN",
    "value": 0.108069371
  },
  {
    "from": "MYS",
    "to": "SGP",
    "value": 36.465866
  },
  {
    "from": "MYS",
    "to": "SVK",
    "value": 0.324240469
  },
  {
    "from": "MYS",
    "to": "SVN",
    "value": 0.27294524400000003
  },
  {
    "from": "MYS",
    "to": "SWE",
    "value": 0.403562715
  },
  {
    "from": "MYS",
    "to": "TGO",
    "value": 0.165000784
  },
  {
    "from": "MYS",
    "to": "THA",
    "value": 10.8888315
  },
  {
    "from": "MYS",
    "to": "TUN",
    "value": 0.11492203699999999
  },
  {
    "from": "MYS",
    "to": "TUR",
    "value": 2.045777305
  },
  {
    "from": "MYS",
    "to": "TWN",
    "value": 8.3978205
  },
  {
    "from": "MYS",
    "to": "TZA",
    "value": 0.15786814600000001
  },
  {
    "from": "MYS",
    "to": "UGA",
    "value": 0.111879549
  },
  {
    "from": "MYS",
    "to": "UKR",
    "value": 0.189235722
  },
  {
    "from": "MYS",
    "to": "USA",
    "value": 33.700465969
  },
  {
    "from": "MYS",
    "to": "VNM",
    "value": 7.27817075
  },
  {
    "from": "MYS",
    "to": "YEM",
    "value": 0.197613332
  },
  {
    "from": "MYS",
    "to": "ZAF",
    "value": 0.695808023
  },
  {
    "from": "NAM",
    "to": "ARE",
    "value": 0.14276444500000002
  },
  {
    "from": "NAM",
    "to": "BEL",
    "value": 0.34649565600000004
  },
  {
    "from": "NAM",
    "to": "BWA",
    "value": 0.498164441
  },
  {
    "from": "NAM",
    "to": "CAN",
    "value": 0.176310188
  },
  {
    "from": "NAM",
    "to": "CHN",
    "value": 1.818034828
  },
  {
    "from": "NAM",
    "to": "COD",
    "value": 0.129927923
  },
  {
    "from": "NAM",
    "to": "DEU",
    "value": 0.142124677
  },
  {
    "from": "NAM",
    "to": "ESP",
    "value": 0.251712739
  },
  {
    "from": "NAM",
    "to": "ITA",
    "value": 0.126622918
  },
  {
    "from": "NAM",
    "to": "NLD",
    "value": 0.113568685
  },
  {
    "from": "NAM",
    "to": "UGA",
    "value": 0.155869991
  },
  {
    "from": "NAM",
    "to": "ZAF",
    "value": 1.211086734
  },
  {
    "from": "NAM",
    "to": "ZMB",
    "value": 0.225823927
  },
  {
    "from": "NCL",
    "to": "CHN",
    "value": 1.091013875
  },
  {
    "from": "NCL",
    "to": "JPN",
    "value": 0.19047894899999998
  },
  {
    "from": "NCL",
    "to": "KOR",
    "value": 0.24081759
  },
  {
    "from": "NER",
    "to": "ARE",
    "value": 1.749445875
  },
  {
    "from": "NER",
    "to": "BFA",
    "value": 0.10054851
  },
  {
    "from": "NER",
    "to": "CAN",
    "value": 0.18044837100000002
  },
  {
    "from": "NER",
    "to": "CHN",
    "value": 0.224777229
  },
  {
    "from": "NER",
    "to": "MLI",
    "value": 0.108076527
  },
  {
    "from": "NGA",
    "to": "ARE",
    "value": 0.320389883
  },
  {
    "from": "NGA",
    "to": "AUS",
    "value": 0.189860146
  },
  {
    "from": "NGA",
    "to": "AUT",
    "value": 0.118672978
  },
  {
    "from": "NGA",
    "to": "BEL",
    "value": 0.372226854
  },
  {
    "from": "NGA",
    "to": "BRA",
    "value": 0.48057936700000004
  },
  {
    "from": "NGA",
    "to": "CAN",
    "value": 0.44918450400000004
  },
  {
    "from": "NGA",
    "to": "CHE",
    "value": 0.338013548
  },
  {
    "from": "NGA",
    "to": "CHN",
    "value": 2.508816375
  },
  {
    "from": "NGA",
    "to": "CIV",
    "value": 0.89863702
  },
  {
    "from": "NGA",
    "to": "CMR",
    "value": 1.205178813
  },
  {
    "from": "NGA",
    "to": "DEU",
    "value": 1.771479129
  },
  {
    "from": "NGA",
    "to": "DNK",
    "value": 0.29903649200000004
  },
  {
    "from": "NGA",
    "to": "ESP",
    "value": 4.79138575
  },
  {
    "from": "NGA",
    "to": "FRA",
    "value": 1.970244281
  },
  {
    "from": "NGA",
    "to": "GBR",
    "value": 1.2878378670000001
  },
  {
    "from": "NGA",
    "to": "GHA",
    "value": 0.38216845299999996
  },
  {
    "from": "NGA",
    "to": "GIB",
    "value": 0.301137031
  },
  {
    "from": "NGA",
    "to": "GNQ",
    "value": 0.375760734
  },
  {
    "from": "NGA",
    "to": "IDN",
    "value": 0.847702975
  },
  {
    "from": "NGA",
    "to": "IND",
    "value": 6.252995648
  },
  {
    "from": "NGA",
    "to": "ITA",
    "value": 0.973048406
  },
  {
    "from": "NGA",
    "to": "JPN",
    "value": 0.716033508
  },
  {
    "from": "NGA",
    "to": "KOR",
    "value": 0.748460355
  },
  {
    "from": "NGA",
    "to": "MYS",
    "value": 0.224219337
  },
  {
    "from": "NGA",
    "to": "NER",
    "value": 0.138210563
  },
  {
    "from": "NGA",
    "to": "NLD",
    "value": 2.2608030780000004
  },
  {
    "from": "NGA",
    "to": "NOR",
    "value": 0.335837703
  },
  {
    "from": "NGA",
    "to": "PAK",
    "value": 0.11597808500000001
  },
  {
    "from": "NGA",
    "to": "PER",
    "value": 0.177998365
  },
  {
    "from": "NGA",
    "to": "PHL",
    "value": 0.144809633
  },
  {
    "from": "NGA",
    "to": "POL",
    "value": 0.561137199
  },
  {
    "from": "NGA",
    "to": "PRT",
    "value": 1.1733965
  },
  {
    "from": "NGA",
    "to": "SEN",
    "value": 0.438653643
  },
  {
    "from": "NGA",
    "to": "SGP",
    "value": 0.44742783
  },
  {
    "from": "NGA",
    "to": "SWE",
    "value": 0.500444055
  },
  {
    "from": "NGA",
    "to": "TGO",
    "value": 0.6556401289999999
  },
  {
    "from": "NGA",
    "to": "THA",
    "value": 1.048440177
  },
  {
    "from": "NGA",
    "to": "TUR",
    "value": 1.223134567
  },
  {
    "from": "NGA",
    "to": "TWN",
    "value": 0.185883694
  },
  {
    "from": "NGA",
    "to": "USA",
    "value": 1.685004922
  },
  {
    "from": "NGA",
    "to": "VNM",
    "value": 0.35275267200000004
  },
  {
    "from": "NGA",
    "to": "ZAF",
    "value": 2.177534733
  },
  {
    "from": "NIC",
    "to": "CHE",
    "value": 0.12112714599999999
  },
  {
    "from": "NIC",
    "to": "CRI",
    "value": 0.154640102
  },
  {
    "from": "NIC",
    "to": "GTM",
    "value": 0.13124305300000003
  },
  {
    "from": "NIC",
    "to": "HND",
    "value": 0.190092639
  },
  {
    "from": "NIC",
    "to": "MEX",
    "value": 0.401675758
  },
  {
    "from": "NIC",
    "to": "SLV",
    "value": 0.336652244
  },
  {
    "from": "NIC",
    "to": "TWN",
    "value": 0.129148035
  },
  {
    "from": "NIC",
    "to": "USA",
    "value": 3.195531813
  },
  {
    "from": "NLD",
    "to": "ABW",
    "value": 0.131510233
  },
  {
    "from": "NLD",
    "to": "AGO",
    "value": 0.168592461
  },
  {
    "from": "NLD",
    "to": "ARE",
    "value": 2.515375297
  },
  {
    "from": "NLD",
    "to": "ARG",
    "value": 0.485420422
  },
  {
    "from": "NLD",
    "to": "AUS",
    "value": 2.55889525
  },
  {
    "from": "NLD",
    "to": "AUT",
    "value": 5.941954844
  },
  {
    "from": "NLD",
    "to": "AZE",
    "value": 0.186953334
  },
  {
    "from": "NLD",
    "to": "BEL",
    "value": 56.551667
  },
  {
    "from": "NLD",
    "to": "BEN",
    "value": 0.103818419
  },
  {
    "from": "NLD",
    "to": "BFA",
    "value": 0.102512146
  },
  {
    "from": "NLD",
    "to": "BGD",
    "value": 0.250930598
  },
  {
    "from": "NLD",
    "to": "BGR",
    "value": 1.3494395
  },
  {
    "from": "NLD",
    "to": "BHR",
    "value": 0.19169041699999997
  },
  {
    "from": "NLD",
    "to": "BIH",
    "value": 0.182941806
  },
  {
    "from": "NLD",
    "to": "BLR",
    "value": 0.350245832
  },
  {
    "from": "NLD",
    "to": "BMU",
    "value": 0.217162234
  },
  {
    "from": "NLD",
    "to": "BRA",
    "value": 2.121026125
  },
  {
    "from": "NLD",
    "to": "CAN",
    "value": 3.131974625
  },
  {
    "from": "NLD",
    "to": "CHE",
    "value": 6.099279875
  },
  {
    "from": "NLD",
    "to": "CHL",
    "value": 0.5019693439999999
  },
  {
    "from": "NLD",
    "to": "CHN",
    "value": 15.625265062999999
  },
  {
    "from": "NLD",
    "to": "CIV",
    "value": 0.372999277
  },
  {
    "from": "NLD",
    "to": "CMR",
    "value": 0.172556672
  },
  {
    "from": "NLD",
    "to": "COD",
    "value": 0.12270118799999999
  },
  {
    "from": "NLD",
    "to": "COL",
    "value": 0.367921787
  },
  {
    "from": "NLD",
    "to": "CPV",
    "value": 0.14562794099999998
  },
  {
    "from": "NLD",
    "to": "CRI",
    "value": 0.1392915
  },
  {
    "from": "NLD",
    "to": "CUB",
    "value": 0.151843843
  },
  {
    "from": "NLD",
    "to": "CUW",
    "value": 0.23967427
  },
  {
    "from": "NLD",
    "to": "CYM",
    "value": 1.993639125
  },
  {
    "from": "NLD",
    "to": "CYP",
    "value": 0.54260025
  },
  {
    "from": "NLD",
    "to": "CZE",
    "value": 6.680790281
  },
  {
    "from": "NLD",
    "to": "DEU",
    "value": 106.693758
  },
  {
    "from": "NLD",
    "to": "DNK",
    "value": 7.933941313
  },
  {
    "from": "NLD",
    "to": "DOM",
    "value": 0.235398836
  },
  {
    "from": "NLD",
    "to": "DZA",
    "value": 0.5693404179999999
  },
  {
    "from": "NLD",
    "to": "ECU",
    "value": 0.159566277
  },
  {
    "from": "NLD",
    "to": "EGY",
    "value": 1.595147141
  },
  {
    "from": "NLD",
    "to": "ESP",
    "value": 15.448579875
  },
  {
    "from": "NLD",
    "to": "EST",
    "value": 0.8465167659999999
  },
  {
    "from": "NLD",
    "to": "ETH",
    "value": 0.207618426
  },
  {
    "from": "NLD",
    "to": "FIN",
    "value": 4.293578
  },
  {
    "from": "NLD",
    "to": "FRA",
    "value": 43.738219
  },
  {
    "from": "NLD",
    "to": "GBR",
    "value": 40.740075
  },
  {
    "from": "NLD",
    "to": "GEO",
    "value": 0.164275263
  },
  {
    "from": "NLD",
    "to": "GHA",
    "value": 0.866682156
  },
  {
    "from": "NLD",
    "to": "GIB",
    "value": 0.8701664379999999
  },
  {
    "from": "NLD",
    "to": "GIN",
    "value": 0.215719305
  },
  {
    "from": "NLD",
    "to": "GRC",
    "value": 3.248899594
  },
  {
    "from": "NLD",
    "to": "GTM",
    "value": 0.112436811
  },
  {
    "from": "NLD",
    "to": "HKG",
    "value": 2.204191938
  },
  {
    "from": "NLD",
    "to": "HRV",
    "value": 1.003726512
  },
  {
    "from": "NLD",
    "to": "HUN",
    "value": 4.607709563
  },
  {
    "from": "NLD",
    "to": "IDN",
    "value": 0.892522105
  },
  {
    "from": "NLD",
    "to": "IND",
    "value": 2.4466015309999998
  },
  {
    "from": "NLD",
    "to": "IRL",
    "value": 4.6668678439999995
  },
  {
    "from": "NLD",
    "to": "IRN",
    "value": 0.390284742
  },
  {
    "from": "NLD",
    "to": "IRQ",
    "value": 0.428553594
  },
  {
    "from": "NLD",
    "to": "ISL",
    "value": 0.627293094
  },
  {
    "from": "NLD",
    "to": "ISR",
    "value": 2.5379908280000003
  },
  {
    "from": "NLD",
    "to": "ITA",
    "value": 23.255654
  },
  {
    "from": "NLD",
    "to": "JAM",
    "value": 0.12180773299999999
  },
  {
    "from": "NLD",
    "to": "JOR",
    "value": 0.38164324800000005
  },
  {
    "from": "NLD",
    "to": "JPN",
    "value": 4.4244210310000005
  },
  {
    "from": "NLD",
    "to": "KAZ",
    "value": 0.534678576
  },
  {
    "from": "NLD",
    "to": "KEN",
    "value": 0.47163193800000003
  },
  {
    "from": "NLD",
    "to": "KOR",
    "value": 6.855656938
  },
  {
    "from": "NLD",
    "to": "KWT",
    "value": 0.4779968
  },
  {
    "from": "NLD",
    "to": "LBN",
    "value": 0.36374585200000004
  },
  {
    "from": "NLD",
    "to": "LBY",
    "value": 0.565964375
  },
  {
    "from": "NLD",
    "to": "LKA",
    "value": 0.108477042
  },
  {
    "from": "NLD",
    "to": "LTU",
    "value": 1.741419125
  },
  {
    "from": "NLD",
    "to": "LUX",
    "value": 1.299609531
  },
  {
    "from": "NLD",
    "to": "LVA",
    "value": 0.725417133
  },
  {
    "from": "NLD",
    "to": "MAR",
    "value": 1.002473938
  },
  {
    "from": "NLD",
    "to": "MDA",
    "value": 0.10114305400000001
  },
  {
    "from": "NLD",
    "to": "MEX",
    "value": 2.355924813
  },
  {
    "from": "NLD",
    "to": "MHL",
    "value": 0.239331057
  },
  {
    "from": "NLD",
    "to": "MKD",
    "value": 0.147065203
  },
  {
    "from": "NLD",
    "to": "MLI",
    "value": 0.13821224799999998
  },
  {
    "from": "NLD",
    "to": "MLT",
    "value": 0.381198984
  },
  {
    "from": "NLD",
    "to": "MRT",
    "value": 0.108077284
  },
  {
    "from": "NLD",
    "to": "MYS",
    "value": 1.2047273440000001
  },
  {
    "from": "NLD",
    "to": "NGA",
    "value": 4.589485
  },
  {
    "from": "NLD",
    "to": "NOR",
    "value": 4.321735188
  },
  {
    "from": "NLD",
    "to": "NZL",
    "value": 0.496879592
  },
  {
    "from": "NLD",
    "to": "OMN",
    "value": 0.381347312
  },
  {
    "from": "NLD",
    "to": "PAK",
    "value": 0.631421063
  },
  {
    "from": "NLD",
    "to": "PAN",
    "value": 0.134588775
  },
  {
    "from": "NLD",
    "to": "PER",
    "value": 0.247117249
  },
  {
    "from": "NLD",
    "to": "PHL",
    "value": 0.588487058
  },
  {
    "from": "NLD",
    "to": "POL",
    "value": 14.573067687999998
  },
  {
    "from": "NLD",
    "to": "PRT",
    "value": 4.185881625
  },
  {
    "from": "NLD",
    "to": "PRY",
    "value": 0.11261658000000001
  },
  {
    "from": "NLD",
    "to": "QAT",
    "value": 0.620460984
  },
  {
    "from": "NLD",
    "to": "ROU",
    "value": 3.383651
  },
  {
    "from": "NLD",
    "to": "RUS",
    "value": 6.556550375
  },
  {
    "from": "NLD",
    "to": "SAU",
    "value": 3.384380813
  },
  {
    "from": "NLD",
    "to": "SEN",
    "value": 0.561634625
  },
  {
    "from": "NLD",
    "to": "SGP",
    "value": 2.761449281
  },
  {
    "from": "NLD",
    "to": "SRB",
    "value": 0.6757054570000001
  },
  {
    "from": "NLD",
    "to": "SUR",
    "value": 0.20433176
  },
  {
    "from": "NLD",
    "to": "SVK",
    "value": 1.577526406
  },
  {
    "from": "NLD",
    "to": "SVN",
    "value": 0.871032422
  },
  {
    "from": "NLD",
    "to": "SWE",
    "value": 11.58574425
  },
  {
    "from": "NLD",
    "to": "TGO",
    "value": 1.378952875
  },
  {
    "from": "NLD",
    "to": "THA",
    "value": 1.026243797
  },
  {
    "from": "NLD",
    "to": "TUN",
    "value": 0.276648748
  },
  {
    "from": "NLD",
    "to": "TUR",
    "value": 5.690182875
  },
  {
    "from": "NLD",
    "to": "TWN",
    "value": 7.063234577999999
  },
  {
    "from": "NLD",
    "to": "TZA",
    "value": 0.167327522
  },
  {
    "from": "NLD",
    "to": "UKR",
    "value": 1.174174273
  },
  {
    "from": "NLD",
    "to": "USA",
    "value": 23.82949375
  },
  {
    "from": "NLD",
    "to": "UZB",
    "value": 0.191403471
  },
  {
    "from": "NLD",
    "to": "VNM",
    "value": 1.093102219
  },
  {
    "from": "NLD",
    "to": "ZAF",
    "value": 1.435906406
  },
  {
    "from": "NOR",
    "to": "AGO",
    "value": 0.15017777100000002
  },
  {
    "from": "NOR",
    "to": "ARE",
    "value": 0.26595486700000004
  },
  {
    "from": "NOR",
    "to": "AUS",
    "value": 0.260251593
  },
  {
    "from": "NOR",
    "to": "AUT",
    "value": 0.321109609
  },
  {
    "from": "NOR",
    "to": "AZE",
    "value": 0.11123504399999999
  },
  {
    "from": "NOR",
    "to": "BEL",
    "value": 2.941135375
  },
  {
    "from": "NOR",
    "to": "BLR",
    "value": 0.156008285
  },
  {
    "from": "NOR",
    "to": "BRA",
    "value": 0.682036668
  },
  {
    "from": "NOR",
    "to": "CAN",
    "value": 0.731716438
  },
  {
    "from": "NOR",
    "to": "CHE",
    "value": 0.43121023599999997
  },
  {
    "from": "NOR",
    "to": "CHL",
    "value": 0.20153226800000001
  },
  {
    "from": "NOR",
    "to": "CHN",
    "value": 6.78682725
  },
  {
    "from": "NOR",
    "to": "CZE",
    "value": 0.290478895
  },
  {
    "from": "NOR",
    "to": "DEU",
    "value": 10.01709425
  },
  {
    "from": "NOR",
    "to": "DNK",
    "value": 3.390649688
  },
  {
    "from": "NOR",
    "to": "EGY",
    "value": 0.230576219
  },
  {
    "from": "NOR",
    "to": "ESP",
    "value": 1.7214169380000002
  },
  {
    "from": "NOR",
    "to": "EST",
    "value": 0.17520849
  },
  {
    "from": "NOR",
    "to": "FIN",
    "value": 1.4342775
  },
  {
    "from": "NOR",
    "to": "FRA",
    "value": 4.235734375
  },
  {
    "from": "NOR",
    "to": "GBR",
    "value": 14.04514625
  },
  {
    "from": "NOR",
    "to": "GRC",
    "value": 0.22740203099999998
  },
  {
    "from": "NOR",
    "to": "HKG",
    "value": 0.166735348
  },
  {
    "from": "NOR",
    "to": "IDN",
    "value": 0.216946547
  },
  {
    "from": "NOR",
    "to": "IND",
    "value": 0.445103141
  },
  {
    "from": "NOR",
    "to": "IRL",
    "value": 0.5852378909999999
  },
  {
    "from": "NOR",
    "to": "ISL",
    "value": 0.489354609
  },
  {
    "from": "NOR",
    "to": "ISR",
    "value": 0.210805962
  },
  {
    "from": "NOR",
    "to": "ITA",
    "value": 1.5482376880000002
  },
  {
    "from": "NOR",
    "to": "JPN",
    "value": 1.100239938
  },
  {
    "from": "NOR",
    "to": "KOR",
    "value": 1.472315125
  },
  {
    "from": "NOR",
    "to": "LTU",
    "value": 0.739261266
  },
  {
    "from": "NOR",
    "to": "MAR",
    "value": 0.117977133
  },
  {
    "from": "NOR",
    "to": "MEX",
    "value": 0.103244324
  },
  {
    "from": "NOR",
    "to": "MYS",
    "value": 0.201337617
  },
  {
    "from": "NOR",
    "to": "NGA",
    "value": 0.769962367
  },
  {
    "from": "NOR",
    "to": "NLD",
    "value": 8.12416775
  },
  {
    "from": "NOR",
    "to": "POL",
    "value": 2.359119281
  },
  {
    "from": "NOR",
    "to": "PRT",
    "value": 0.525582039
  },
  {
    "from": "NOR",
    "to": "ROU",
    "value": 0.10717426399999999
  },
  {
    "from": "NOR",
    "to": "RUS",
    "value": 0.375936074
  },
  {
    "from": "NOR",
    "to": "SAU",
    "value": 0.184170547
  },
  {
    "from": "NOR",
    "to": "SGP",
    "value": 0.5987193519999999
  },
  {
    "from": "NOR",
    "to": "SWE",
    "value": 9.0911125
  },
  {
    "from": "NOR",
    "to": "THA",
    "value": 0.346388365
  },
  {
    "from": "NOR",
    "to": "TUR",
    "value": 1.496571313
  },
  {
    "from": "NOR",
    "to": "TWN",
    "value": 0.251920172
  },
  {
    "from": "NOR",
    "to": "UKR",
    "value": 0.242260656
  },
  {
    "from": "NOR",
    "to": "USA",
    "value": 3.635923875
  },
  {
    "from": "NOR",
    "to": "VNM",
    "value": 0.23559419099999998
  },
  {
    "from": "NOR",
    "to": "ZAF",
    "value": 0.110240742
  },
  {
    "from": "NPL",
    "to": "IND",
    "value": 0.612085029
  },
  {
    "from": "NZL",
    "to": "ARE",
    "value": 0.561101354
  },
  {
    "from": "NZL",
    "to": "AUS",
    "value": 5.196113375
  },
  {
    "from": "NZL",
    "to": "BEL",
    "value": 0.401289595
  },
  {
    "from": "NZL",
    "to": "BGD",
    "value": 0.245998125
  },
  {
    "from": "NZL",
    "to": "CAN",
    "value": 0.551089257
  },
  {
    "from": "NZL",
    "to": "CHE",
    "value": 0.109731332
  },
  {
    "from": "NZL",
    "to": "CHL",
    "value": 0.120909223
  },
  {
    "from": "NZL",
    "to": "CHN",
    "value": 10.8566425
  },
  {
    "from": "NZL",
    "to": "DEU",
    "value": 0.741017094
  },
  {
    "from": "NZL",
    "to": "DZA",
    "value": 0.261539077
  },
  {
    "from": "NZL",
    "to": "EGY",
    "value": 0.160599854
  },
  {
    "from": "NZL",
    "to": "ESP",
    "value": 0.127854269
  },
  {
    "from": "NZL",
    "to": "FJI",
    "value": 0.25614543700000003
  },
  {
    "from": "NZL",
    "to": "FRA",
    "value": 0.321410893
  },
  {
    "from": "NZL",
    "to": "GBR",
    "value": 1.0076100590000001
  },
  {
    "from": "NZL",
    "to": "HKG",
    "value": 0.766848906
  },
  {
    "from": "NZL",
    "to": "IDN",
    "value": 0.707373902
  },
  {
    "from": "NZL",
    "to": "IND",
    "value": 0.399598141
  },
  {
    "from": "NZL",
    "to": "ITA",
    "value": 0.196516648
  },
  {
    "from": "NZL",
    "to": "JPN",
    "value": 2.342320719
  },
  {
    "from": "NZL",
    "to": "KOR",
    "value": 1.125794281
  },
  {
    "from": "NZL",
    "to": "LKA",
    "value": 0.29103520400000005
  },
  {
    "from": "NZL",
    "to": "MEX",
    "value": 0.216227292
  },
  {
    "from": "NZL",
    "to": "MYS",
    "value": 0.712130613
  },
  {
    "from": "NZL",
    "to": "NGA",
    "value": 0.133237326
  },
  {
    "from": "NZL",
    "to": "NLD",
    "value": 0.45423437099999997
  },
  {
    "from": "NZL",
    "to": "PHL",
    "value": 0.479403797
  },
  {
    "from": "NZL",
    "to": "PNG",
    "value": 0.11102131900000001
  },
  {
    "from": "NZL",
    "to": "PYF",
    "value": 0.117746266
  },
  {
    "from": "NZL",
    "to": "RUS",
    "value": 0.22346680900000002
  },
  {
    "from": "NZL",
    "to": "SAU",
    "value": 0.592302122
  },
  {
    "from": "NZL",
    "to": "SGP",
    "value": 0.801028695
  },
  {
    "from": "NZL",
    "to": "THA",
    "value": 0.667645484
  },
  {
    "from": "NZL",
    "to": "TWN",
    "value": 0.8723393669999999
  },
  {
    "from": "NZL",
    "to": "USA",
    "value": 4.351224203
  },
  {
    "from": "NZL",
    "to": "VNM",
    "value": 0.5463703050000001
  },
  {
    "from": "NZL",
    "to": "ZAF",
    "value": 0.13657139000000001
  },
  {
    "from": "OMN",
    "to": "ARE",
    "value": 1.745031063
  },
  {
    "from": "OMN",
    "to": "BRA",
    "value": 0.148280885
  },
  {
    "from": "OMN",
    "to": "CHN",
    "value": 13.81741225
  },
  {
    "from": "OMN",
    "to": "EGY",
    "value": 0.272894609
  },
  {
    "from": "OMN",
    "to": "HKG",
    "value": 0.103251299
  },
  {
    "from": "OMN",
    "to": "IDN",
    "value": 0.309129068
  },
  {
    "from": "OMN",
    "to": "IND",
    "value": 2.76208425
  },
  {
    "from": "OMN",
    "to": "JPN",
    "value": 1.295950848
  },
  {
    "from": "OMN",
    "to": "KOR",
    "value": 1.931106766
  },
  {
    "from": "OMN",
    "to": "KWT",
    "value": 0.226041609
  },
  {
    "from": "OMN",
    "to": "LKA",
    "value": 0.15971000800000001
  },
  {
    "from": "OMN",
    "to": "MYS",
    "value": 0.5771969840000001
  },
  {
    "from": "OMN",
    "to": "NLD",
    "value": 0.120017455
  },
  {
    "from": "OMN",
    "to": "PAK",
    "value": 0.564148836
  },
  {
    "from": "OMN",
    "to": "QAT",
    "value": 0.560723266
  },
  {
    "from": "OMN",
    "to": "SAU",
    "value": 1.565793672
  },
  {
    "from": "OMN",
    "to": "SGP",
    "value": 0.256003305
  },
  {
    "from": "OMN",
    "to": "THA",
    "value": 0.511752047
  },
  {
    "from": "OMN",
    "to": "TUR",
    "value": 0.30282035100000004
  },
  {
    "from": "OMN",
    "to": "TWN",
    "value": 0.650321875
  },
  {
    "from": "OMN",
    "to": "USA",
    "value": 0.7984797419999999
  },
  {
    "from": "OMN",
    "to": "ZAF",
    "value": 0.664640148
  },
  {
    "from": "PAK",
    "to": "AFG",
    "value": 0.8702536949999999
  },
  {
    "from": "PAK",
    "to": "ARE",
    "value": 1.0868792809999999
  },
  {
    "from": "PAK",
    "to": "AUS",
    "value": 0.261853101
  },
  {
    "from": "PAK",
    "to": "AUT",
    "value": 0.239285539
  },
  {
    "from": "PAK",
    "to": "BEL",
    "value": 0.4238875
  },
  {
    "from": "PAK",
    "to": "BGD",
    "value": 0.5833825429999999
  },
  {
    "from": "PAK",
    "to": "CAN",
    "value": 0.325976544
  },
  {
    "from": "PAK",
    "to": "CHE",
    "value": 0.20531362
  },
  {
    "from": "PAK",
    "to": "CHN",
    "value": 1.9675493910000001
  },
  {
    "from": "PAK",
    "to": "CZE",
    "value": 0.213466798
  },
  {
    "from": "PAK",
    "to": "DEU",
    "value": 2.132107047
  },
  {
    "from": "PAK",
    "to": "DNK",
    "value": 0.228348612
  },
  {
    "from": "PAK",
    "to": "ESP",
    "value": 0.954859688
  },
  {
    "from": "PAK",
    "to": "FRA",
    "value": 0.6413267659999999
  },
  {
    "from": "PAK",
    "to": "GBR",
    "value": 1.7300117579999998
  },
  {
    "from": "PAK",
    "to": "IDN",
    "value": 0.190551456
  },
  {
    "from": "PAK",
    "to": "ITA",
    "value": 0.759922141
  },
  {
    "from": "PAK",
    "to": "JPN",
    "value": 0.244260988
  },
  {
    "from": "PAK",
    "to": "KEN",
    "value": 0.234260008
  },
  {
    "from": "PAK",
    "to": "KOR",
    "value": 0.241041102
  },
  {
    "from": "PAK",
    "to": "KWT",
    "value": 0.195497918
  },
  {
    "from": "PAK",
    "to": "LKA",
    "value": 0.361562967
  },
  {
    "from": "PAK",
    "to": "MEX",
    "value": 0.13859771299999998
  },
  {
    "from": "PAK",
    "to": "MOZ",
    "value": 0.124476
  },
  {
    "from": "PAK",
    "to": "MYS",
    "value": 0.271028109
  },
  {
    "from": "PAK",
    "to": "NLD",
    "value": 0.836316156
  },
  {
    "from": "PAK",
    "to": "NOR",
    "value": 0.106498941
  },
  {
    "from": "PAK",
    "to": "OMN",
    "value": 0.149208693
  },
  {
    "from": "PAK",
    "to": "PHL",
    "value": 0.125232178
  },
  {
    "from": "PAK",
    "to": "POL",
    "value": 0.5258632750000001
  },
  {
    "from": "PAK",
    "to": "PRT",
    "value": 0.18271476199999998
  },
  {
    "from": "PAK",
    "to": "QAT",
    "value": 0.187060715
  },
  {
    "from": "PAK",
    "to": "RUS",
    "value": 0.277608884
  },
  {
    "from": "PAK",
    "to": "SAU",
    "value": 0.516072001
  },
  {
    "from": "PAK",
    "to": "SWE",
    "value": 0.14968415799999998
  },
  {
    "from": "PAK",
    "to": "THA",
    "value": 0.16532539300000001
  },
  {
    "from": "PAK",
    "to": "TUR",
    "value": 0.393842489
  },
  {
    "from": "PAK",
    "to": "USA",
    "value": 4.0464938980000005
  },
  {
    "from": "PAK",
    "to": "VNM",
    "value": 0.157972693
  },
  {
    "from": "PAK",
    "to": "ZAF",
    "value": 0.170843703
  },
  {
    "from": "PAN",
    "to": "BRA",
    "value": 0.12082546000000001
  },
  {
    "from": "PAN",
    "to": "CHN",
    "value": 0.4063685
  },
  {
    "from": "PAN",
    "to": "CRI",
    "value": 0.193957177
  },
  {
    "from": "PAN",
    "to": "DEU",
    "value": 0.115378359
  },
  {
    "from": "PAN",
    "to": "ECU",
    "value": 0.14200030900000002
  },
  {
    "from": "PAN",
    "to": "ESP",
    "value": 0.236110186
  },
  {
    "from": "PAN",
    "to": "GTM",
    "value": 0.61260602
  },
  {
    "from": "PAN",
    "to": "JPN",
    "value": 0.16780143
  },
  {
    "from": "PAN",
    "to": "KOR",
    "value": 0.24949555499999998
  },
  {
    "from": "PAN",
    "to": "NLD",
    "value": 0.299011385
  },
  {
    "from": "PAN",
    "to": "USA",
    "value": 0.23851229300000001
  },
  {
    "from": "PER",
    "to": "ARE",
    "value": 0.730596421
  },
  {
    "from": "PER",
    "to": "ARG",
    "value": 0.11457418899999999
  },
  {
    "from": "PER",
    "to": "AUS",
    "value": 0.154835195
  },
  {
    "from": "PER",
    "to": "AUT",
    "value": 0.109558462
  },
  {
    "from": "PER",
    "to": "BEL",
    "value": 0.432910641
  },
  {
    "from": "PER",
    "to": "BGR",
    "value": 0.237037598
  },
  {
    "from": "PER",
    "to": "BOL",
    "value": 0.534991563
  },
  {
    "from": "PER",
    "to": "BRA",
    "value": 0.768306469
  },
  {
    "from": "PER",
    "to": "CAN",
    "value": 2.415474125
  },
  {
    "from": "PER",
    "to": "CHE",
    "value": 1.438517477
  },
  {
    "from": "PER",
    "to": "CHL",
    "value": 1.070314938
  },
  {
    "from": "PER",
    "to": "CHN",
    "value": 11.2938535
  },
  {
    "from": "PER",
    "to": "COL",
    "value": 0.6728017070000001
  },
  {
    "from": "PER",
    "to": "DEU",
    "value": 0.76916275
  },
  {
    "from": "PER",
    "to": "ECU",
    "value": 0.645411926
  },
  {
    "from": "PER",
    "to": "ESP",
    "value": 1.0921508130000002
  },
  {
    "from": "PER",
    "to": "FRA",
    "value": 0.212146906
  },
  {
    "from": "PER",
    "to": "GBR",
    "value": 0.440970121
  },
  {
    "from": "PER",
    "to": "HKG",
    "value": 0.1854617
  },
  {
    "from": "PER",
    "to": "IND",
    "value": 1.105396547
  },
  {
    "from": "PER",
    "to": "ITA",
    "value": 0.504975328
  },
  {
    "from": "PER",
    "to": "JPN",
    "value": 1.9109276880000001
  },
  {
    "from": "PER",
    "to": "KOR",
    "value": 2.709979094
  },
  {
    "from": "PER",
    "to": "MEX",
    "value": 0.428769977
  },
  {
    "from": "PER",
    "to": "NAM",
    "value": 0.115304218
  },
  {
    "from": "PER",
    "to": "NLD",
    "value": 1.429234859
  },
  {
    "from": "PER",
    "to": "NOR",
    "value": 0.11462325599999999
  },
  {
    "from": "PER",
    "to": "PAN",
    "value": 0.197635836
  },
  {
    "from": "PER",
    "to": "PHL",
    "value": 0.22418303
  },
  {
    "from": "PER",
    "to": "RUS",
    "value": 0.151022016
  },
  {
    "from": "PER",
    "to": "THA",
    "value": 0.130322877
  },
  {
    "from": "PER",
    "to": "TUR",
    "value": 0.12016911599999999
  },
  {
    "from": "PER",
    "to": "TWN",
    "value": 0.200545258
  },
  {
    "from": "PER",
    "to": "USA",
    "value": 6.356435375
  },
  {
    "from": "PHL",
    "to": "ARE",
    "value": 0.39811051799999997
  },
  {
    "from": "PHL",
    "to": "AUS",
    "value": 0.453132427
  },
  {
    "from": "PHL",
    "to": "AUT",
    "value": 0.178788682
  },
  {
    "from": "PHL",
    "to": "BEL",
    "value": 0.173616815
  },
  {
    "from": "PHL",
    "to": "BRA",
    "value": 0.266205712
  },
  {
    "from": "PHL",
    "to": "CAN",
    "value": 0.8358762049999999
  },
  {
    "from": "PHL",
    "to": "CHE",
    "value": 0.813189144
  },
  {
    "from": "PHL",
    "to": "CHN",
    "value": 13.421197625
  },
  {
    "from": "PHL",
    "to": "CZE",
    "value": 0.431472944
  },
  {
    "from": "PHL",
    "to": "DEU",
    "value": 3.6228160430000003
  },
  {
    "from": "PHL",
    "to": "ESP",
    "value": 0.272412752
  },
  {
    "from": "PHL",
    "to": "FRA",
    "value": 0.5776461310000001
  },
  {
    "from": "PHL",
    "to": "GBR",
    "value": 0.578889617
  },
  {
    "from": "PHL",
    "to": "HKG",
    "value": 10.009494375
  },
  {
    "from": "PHL",
    "to": "HUN",
    "value": 0.14032239600000002
  },
  {
    "from": "PHL",
    "to": "IDN",
    "value": 0.592555352
  },
  {
    "from": "PHL",
    "to": "IND",
    "value": 0.6052529799999999
  },
  {
    "from": "PHL",
    "to": "IRL",
    "value": 0.24971351800000002
  },
  {
    "from": "PHL",
    "to": "ITA",
    "value": 0.315034506
  },
  {
    "from": "PHL",
    "to": "JPN",
    "value": 10.28732025
  },
  {
    "from": "PHL",
    "to": "KOR",
    "value": 3.052959719
  },
  {
    "from": "PHL",
    "to": "MEX",
    "value": 2.609070604
  },
  {
    "from": "PHL",
    "to": "MYS",
    "value": 2.001424969
  },
  {
    "from": "PHL",
    "to": "NLD",
    "value": 1.634125109
  },
  {
    "from": "PHL",
    "to": "POL",
    "value": 0.481067593
  },
  {
    "from": "PHL",
    "to": "RUS",
    "value": 0.324665836
  },
  {
    "from": "PHL",
    "to": "SAU",
    "value": 0.15950465900000002
  },
  {
    "from": "PHL",
    "to": "SGP",
    "value": 6.0742215
  },
  {
    "from": "PHL",
    "to": "THA",
    "value": 3.001165469
  },
  {
    "from": "PHL",
    "to": "TUR",
    "value": 0.134375581
  },
  {
    "from": "PHL",
    "to": "TWN",
    "value": 2.1383366639999997
  },
  {
    "from": "PHL",
    "to": "USA",
    "value": 10.731009132999999
  },
  {
    "from": "PHL",
    "to": "VNM",
    "value": 1.572222449
  },
  {
    "from": "PHL",
    "to": "ZAF",
    "value": 0.11680800999999999
  },
  {
    "from": "PNG",
    "to": "AUS",
    "value": 2.394148859
  },
  {
    "from": "PNG",
    "to": "BGR",
    "value": 0.12183372599999999
  },
  {
    "from": "PNG",
    "to": "CHN",
    "value": 2.089235625
  },
  {
    "from": "PNG",
    "to": "DEU",
    "value": 0.157628449
  },
  {
    "from": "PNG",
    "to": "ITA",
    "value": 0.10753679
  },
  {
    "from": "PNG",
    "to": "JPN",
    "value": 1.892303056
  },
  {
    "from": "PNG",
    "to": "KOR",
    "value": 0.487170939
  },
  {
    "from": "PNG",
    "to": "MYS",
    "value": 0.17950140599999997
  },
  {
    "from": "PNG",
    "to": "NLD",
    "value": 0.34977362900000003
  },
  {
    "from": "PNG",
    "to": "PHL",
    "value": 0.116037258
  },
  {
    "from": "PNG",
    "to": "SGP",
    "value": 0.26287430900000003
  },
  {
    "from": "PNG",
    "to": "TWN",
    "value": 0.605371344
  },
  {
    "from": "POL",
    "to": "ARE",
    "value": 0.6660576119999999
  },
  {
    "from": "POL",
    "to": "ARG",
    "value": 0.12336831100000001
  },
  {
    "from": "POL",
    "to": "ATG",
    "value": 0.114462179
  },
  {
    "from": "POL",
    "to": "AUS",
    "value": 1.007289326
  },
  {
    "from": "POL",
    "to": "AUT",
    "value": 5.2113278130000005
  },
  {
    "from": "POL",
    "to": "AZE",
    "value": 0.126161611
  },
  {
    "from": "POL",
    "to": "BEL",
    "value": 6.2948245
  },
  {
    "from": "POL",
    "to": "BGR",
    "value": 1.2842707469999999
  },
  {
    "from": "POL",
    "to": "BHS",
    "value": 0.210994785
  },
  {
    "from": "POL",
    "to": "BIH",
    "value": 0.24976748199999999
  },
  {
    "from": "POL",
    "to": "BLR",
    "value": 1.714473953
  },
  {
    "from": "POL",
    "to": "BRA",
    "value": 0.520616996
  },
  {
    "from": "POL",
    "to": "CAN",
    "value": 1.396123055
  },
  {
    "from": "POL",
    "to": "CHE",
    "value": 2.639797652
  },
  {
    "from": "POL",
    "to": "CHL",
    "value": 0.17463767600000002
  },
  {
    "from": "POL",
    "to": "CHN",
    "value": 3.3930622340000003
  },
  {
    "from": "POL",
    "to": "CYP",
    "value": 0.249975458
  },
  {
    "from": "POL",
    "to": "CZE",
    "value": 15.053453063
  },
  {
    "from": "POL",
    "to": "DEU",
    "value": 73.333304
  },
  {
    "from": "POL",
    "to": "DNK",
    "value": 4.491379343999999
  },
  {
    "from": "POL",
    "to": "DZA",
    "value": 0.434806828
  },
  {
    "from": "POL",
    "to": "EGY",
    "value": 0.399811235
  },
  {
    "from": "POL",
    "to": "ESP",
    "value": 6.723709468999999
  },
  {
    "from": "POL",
    "to": "EST",
    "value": 1.3283948829999999
  },
  {
    "from": "POL",
    "to": "FIN",
    "value": 2.194268031
  },
  {
    "from": "POL",
    "to": "FRA",
    "value": 14.737525030999999
  },
  {
    "from": "POL",
    "to": "GBR",
    "value": 15.131234391000001
  },
  {
    "from": "POL",
    "to": "GEO",
    "value": 0.130659364
  },
  {
    "from": "POL",
    "to": "GHA",
    "value": 0.103755132
  },
  {
    "from": "POL",
    "to": "GRC",
    "value": 1.133414035
  },
  {
    "from": "POL",
    "to": "HKG",
    "value": 0.462666039
  },
  {
    "from": "POL",
    "to": "HRV",
    "value": 1.051620494
  },
  {
    "from": "POL",
    "to": "HUN",
    "value": 6.632810406000001
  },
  {
    "from": "POL",
    "to": "IDN",
    "value": 0.29332110499999997
  },
  {
    "from": "POL",
    "to": "IND",
    "value": 0.667130688
  },
  {
    "from": "POL",
    "to": "IRL",
    "value": 1.065570176
  },
  {
    "from": "POL",
    "to": "IRQ",
    "value": 0.14606225399999997
  },
  {
    "from": "POL",
    "to": "ISL",
    "value": 0.123791135
  },
  {
    "from": "POL",
    "to": "ISR",
    "value": 0.7094570570000001
  },
  {
    "from": "POL",
    "to": "ITA",
    "value": 11.152421938
  },
  {
    "from": "POL",
    "to": "JPN",
    "value": 0.815973262
  },
  {
    "from": "POL",
    "to": "KAZ",
    "value": 0.7720822430000001
  },
  {
    "from": "POL",
    "to": "KOR",
    "value": 0.942625906
  },
  {
    "from": "POL",
    "to": "KWT",
    "value": 0.15337130499999999
  },
  {
    "from": "POL",
    "to": "LBR",
    "value": 0.14269264199999998
  },
  {
    "from": "POL",
    "to": "LTU",
    "value": 3.98323825
  },
  {
    "from": "POL",
    "to": "LUX",
    "value": 0.428767142
  },
  {
    "from": "POL",
    "to": "LVA",
    "value": 1.642565477
  },
  {
    "from": "POL",
    "to": "MAR",
    "value": 0.491273664
  },
  {
    "from": "POL",
    "to": "MDA",
    "value": 0.263429323
  },
  {
    "from": "POL",
    "to": "MEX",
    "value": 0.905573181
  },
  {
    "from": "POL",
    "to": "MKD",
    "value": 0.16817949299999999
  },
  {
    "from": "POL",
    "to": "MYS",
    "value": 0.206489975
  },
  {
    "from": "POL",
    "to": "NGA",
    "value": 0.215237625
  },
  {
    "from": "POL",
    "to": "NLD",
    "value": 11.41685425
  },
  {
    "from": "POL",
    "to": "NOR",
    "value": 2.792138984
  },
  {
    "from": "POL",
    "to": "NZL",
    "value": 0.158103026
  },
  {
    "from": "POL",
    "to": "PAK",
    "value": 0.11688330899999999
  },
  {
    "from": "POL",
    "to": "PER",
    "value": 0.10795822000000001
  },
  {
    "from": "POL",
    "to": "PHL",
    "value": 0.20325847700000002
  },
  {
    "from": "POL",
    "to": "PRT",
    "value": 1.401705051
  },
  {
    "from": "POL",
    "to": "QAT",
    "value": 0.10980707
  },
  {
    "from": "POL",
    "to": "ROU",
    "value": 5.585965547000001
  },
  {
    "from": "POL",
    "to": "RUS",
    "value": 7.653153468999999
  },
  {
    "from": "POL",
    "to": "SAU",
    "value": 1.293805469
  },
  {
    "from": "POL",
    "to": "SGP",
    "value": 0.36260056300000004
  },
  {
    "from": "POL",
    "to": "SRB",
    "value": 0.951125938
  },
  {
    "from": "POL",
    "to": "SVK",
    "value": 6.395599344
  },
  {
    "from": "POL",
    "to": "SVN",
    "value": 1.0614580230000001
  },
  {
    "from": "POL",
    "to": "SWE",
    "value": 7.326112227
  },
  {
    "from": "POL",
    "to": "THA",
    "value": 0.282526991
  },
  {
    "from": "POL",
    "to": "TUN",
    "value": 0.124310333
  },
  {
    "from": "POL",
    "to": "TUR",
    "value": 2.679622125
  },
  {
    "from": "POL",
    "to": "TWN",
    "value": 0.27752763900000005
  },
  {
    "from": "POL",
    "to": "UKR",
    "value": 5.669406531000001
  },
  {
    "from": "POL",
    "to": "USA",
    "value": 7.640540309
  },
  {
    "from": "POL",
    "to": "UZB",
    "value": 0.178946582
  },
  {
    "from": "POL",
    "to": "VNM",
    "value": 0.402351799
  },
  {
    "from": "POL",
    "to": "ZAF",
    "value": 0.795237016
  },
  {
    "from": "PRT",
    "to": "AGO",
    "value": 0.995528439
  },
  {
    "from": "PRT",
    "to": "ARE",
    "value": 0.190806045
  },
  {
    "from": "PRT",
    "to": "AUS",
    "value": 0.20443548499999997
  },
  {
    "from": "PRT",
    "to": "AUT",
    "value": 0.537838385
  },
  {
    "from": "PRT",
    "to": "BEL",
    "value": 1.396535469
  },
  {
    "from": "PRT",
    "to": "BRA",
    "value": 0.8374107340000001
  },
  {
    "from": "PRT",
    "to": "CAN",
    "value": 0.394642266
  },
  {
    "from": "PRT",
    "to": "CHE",
    "value": 0.985532354
  },
  {
    "from": "PRT",
    "to": "CHL",
    "value": 0.127087167
  },
  {
    "from": "PRT",
    "to": "CHN",
    "value": 0.727536078
  },
  {
    "from": "PRT",
    "to": "CPV",
    "value": 0.44859546100000003
  },
  {
    "from": "PRT",
    "to": "CZE",
    "value": 0.490615494
  },
  {
    "from": "PRT",
    "to": "DEU",
    "value": 7.252274313
  },
  {
    "from": "PRT",
    "to": "DNK",
    "value": 0.533744781
  },
  {
    "from": "PRT",
    "to": "DZA",
    "value": 0.18293736300000002
  },
  {
    "from": "PRT",
    "to": "EGY",
    "value": 0.22766902900000002
  },
  {
    "from": "PRT",
    "to": "ESP",
    "value": 14.811678375
  },
  {
    "from": "PRT",
    "to": "FIN",
    "value": 0.344709156
  },
  {
    "from": "PRT",
    "to": "FRA",
    "value": 8.007517609
  },
  {
    "from": "PRT",
    "to": "GBR",
    "value": 3.555023836
  },
  {
    "from": "PRT",
    "to": "GIB",
    "value": 0.213556605
  },
  {
    "from": "PRT",
    "to": "GRC",
    "value": 0.175436247
  },
  {
    "from": "PRT",
    "to": "GUY",
    "value": 0.407308031
  },
  {
    "from": "PRT",
    "to": "HKG",
    "value": 0.138101253
  },
  {
    "from": "PRT",
    "to": "HUN",
    "value": 0.32834507799999996
  },
  {
    "from": "PRT",
    "to": "IND",
    "value": 0.13081199400000001
  },
  {
    "from": "PRT",
    "to": "IRL",
    "value": 0.63602971
  },
  {
    "from": "PRT",
    "to": "ISR",
    "value": 0.320698875
  },
  {
    "from": "PRT",
    "to": "ITA",
    "value": 2.670989289
  },
  {
    "from": "PRT",
    "to": "JPN",
    "value": 0.312721216
  },
  {
    "from": "PRT",
    "to": "KOR",
    "value": 0.246528581
  },
  {
    "from": "PRT",
    "to": "LTU",
    "value": 0.104146917
  },
  {
    "from": "PRT",
    "to": "LUX",
    "value": 0.125047492
  },
  {
    "from": "PRT",
    "to": "MAR",
    "value": 0.8423113440000001
  },
  {
    "from": "PRT",
    "to": "MEX",
    "value": 0.32151024699999997
  },
  {
    "from": "PRT",
    "to": "MOZ",
    "value": 0.23840603400000002
  },
  {
    "from": "PRT",
    "to": "NLD",
    "value": 2.389394438
  },
  {
    "from": "PRT",
    "to": "NOR",
    "value": 0.24200512899999999
  },
  {
    "from": "PRT",
    "to": "POL",
    "value": 0.884118537
  },
  {
    "from": "PRT",
    "to": "ROU",
    "value": 0.558205549
  },
  {
    "from": "PRT",
    "to": "RUS",
    "value": 0.316982088
  },
  {
    "from": "PRT",
    "to": "SAU",
    "value": 0.160609155
  },
  {
    "from": "PRT",
    "to": "SGP",
    "value": 0.190630156
  },
  {
    "from": "PRT",
    "to": "SVK",
    "value": 0.40266223100000004
  },
  {
    "from": "PRT",
    "to": "SVN",
    "value": 0.110717836
  },
  {
    "from": "PRT",
    "to": "SWE",
    "value": 0.7197719810000001
  },
  {
    "from": "PRT",
    "to": "TUR",
    "value": 0.765980368
  },
  {
    "from": "PRT",
    "to": "USA",
    "value": 3.309289
  },
  {
    "from": "PRT",
    "to": "ZAF",
    "value": 0.190299772
  },
  {
    "from": "PRY",
    "to": "ARG",
    "value": 2.127273594
  },
  {
    "from": "PRY",
    "to": "BRA",
    "value": 3.023729875
  },
  {
    "from": "PRY",
    "to": "CHL",
    "value": 0.772208367
  },
  {
    "from": "PRY",
    "to": "GBR",
    "value": 0.116220011
  },
  {
    "from": "PRY",
    "to": "IND",
    "value": 0.165598843
  },
  {
    "from": "PRY",
    "to": "ISR",
    "value": 0.124742915
  },
  {
    "from": "PRY",
    "to": "PER",
    "value": 0.100484093
  },
  {
    "from": "PRY",
    "to": "RUS",
    "value": 0.487291266
  },
  {
    "from": "PRY",
    "to": "TWN",
    "value": 0.121892957
  },
  {
    "from": "PRY",
    "to": "URY",
    "value": 0.105173271
  },
  {
    "from": "PRY",
    "to": "USA",
    "value": 0.179387016
  },
  {
    "from": "PSE",
    "to": "ISR",
    "value": 0.886049555
  },
  {
    "from": "QAT",
    "to": "ARE",
    "value": 0.111709819
  },
  {
    "from": "QAT",
    "to": "AUS",
    "value": 0.18035733799999998
  },
  {
    "from": "QAT",
    "to": "BEL",
    "value": 0.276474008
  },
  {
    "from": "QAT",
    "to": "BRA",
    "value": 0.469373383
  },
  {
    "from": "QAT",
    "to": "CHE",
    "value": 0.490014919
  },
  {
    "from": "QAT",
    "to": "CHN",
    "value": 7.077560813
  },
  {
    "from": "QAT",
    "to": "DEU",
    "value": 1.151705977
  },
  {
    "from": "QAT",
    "to": "DNK",
    "value": 0.123750083
  },
  {
    "from": "QAT",
    "to": "ESP",
    "value": 0.38479543
  },
  {
    "from": "QAT",
    "to": "FRA",
    "value": 0.482105125
  },
  {
    "from": "QAT",
    "to": "GBR",
    "value": 1.0637742190000001
  },
  {
    "from": "QAT",
    "to": "HKG",
    "value": 0.657903672
  },
  {
    "from": "QAT",
    "to": "IDN",
    "value": 0.660794641
  },
  {
    "from": "QAT",
    "to": "IND",
    "value": 7.226876688
  },
  {
    "from": "QAT",
    "to": "ITA",
    "value": 1.017792922
  },
  {
    "from": "QAT",
    "to": "JPN",
    "value": 8.034354563
  },
  {
    "from": "QAT",
    "to": "KOR",
    "value": 5.931515718999999
  },
  {
    "from": "QAT",
    "to": "MYS",
    "value": 0.21616
  },
  {
    "from": "QAT",
    "to": "NLD",
    "value": 0.250990804
  },
  {
    "from": "QAT",
    "to": "OMN",
    "value": 0.170168326
  },
  {
    "from": "QAT",
    "to": "PAK",
    "value": 1.3390109920000002
  },
  {
    "from": "QAT",
    "to": "PHL",
    "value": 0.182870961
  },
  {
    "from": "QAT",
    "to": "SGP",
    "value": 2.771406875
  },
  {
    "from": "QAT",
    "to": "SWE",
    "value": 0.195276323
  },
  {
    "from": "QAT",
    "to": "THA",
    "value": 1.7919243440000001
  },
  {
    "from": "QAT",
    "to": "TUR",
    "value": 0.28696892599999996
  },
  {
    "from": "QAT",
    "to": "TWN",
    "value": 2.041399828
  },
  {
    "from": "QAT",
    "to": "USA",
    "value": 0.911645563
  },
  {
    "from": "QAT",
    "to": "VNM",
    "value": 0.159701508
  },
  {
    "from": "ROU",
    "to": "ARE",
    "value": 0.294897539
  },
  {
    "from": "ROU",
    "to": "AUS",
    "value": 0.14063119
  },
  {
    "from": "ROU",
    "to": "AUT",
    "value": 1.775655359
  },
  {
    "from": "ROU",
    "to": "BEL",
    "value": 1.3709093589999999
  },
  {
    "from": "ROU",
    "to": "BGR",
    "value": 2.588056875
  },
  {
    "from": "ROU",
    "to": "BIH",
    "value": 0.108984654
  },
  {
    "from": "ROU",
    "to": "BRA",
    "value": 0.212541836
  },
  {
    "from": "ROU",
    "to": "CAN",
    "value": 0.232718103
  },
  {
    "from": "ROU",
    "to": "CHE",
    "value": 0.832245969
  },
  {
    "from": "ROU",
    "to": "CHN",
    "value": 1.030355051
  },
  {
    "from": "ROU",
    "to": "COL",
    "value": 0.10069151900000001
  },
  {
    "from": "ROU",
    "to": "CYP",
    "value": 0.105689117
  },
  {
    "from": "ROU",
    "to": "CZE",
    "value": 2.268549316
  },
  {
    "from": "ROU",
    "to": "DEU",
    "value": 15.855774094000001
  },
  {
    "from": "ROU",
    "to": "DNK",
    "value": 0.36533456
  },
  {
    "from": "ROU",
    "to": "EGY",
    "value": 0.553742203
  },
  {
    "from": "ROU",
    "to": "ESP",
    "value": 2.079999875
  },
  {
    "from": "ROU",
    "to": "FIN",
    "value": 0.281894666
  },
  {
    "from": "ROU",
    "to": "FRA",
    "value": 4.662926640999999
  },
  {
    "from": "ROU",
    "to": "GBR",
    "value": 2.335883773
  },
  {
    "from": "ROU",
    "to": "GEO",
    "value": 0.11616838099999999
  },
  {
    "from": "ROU",
    "to": "GIB",
    "value": 0.1687294
  },
  {
    "from": "ROU",
    "to": "GRC",
    "value": 0.80403
  },
  {
    "from": "ROU",
    "to": "HRV",
    "value": 0.30992485200000003
  },
  {
    "from": "ROU",
    "to": "HUN",
    "value": 3.243728156
  },
  {
    "from": "ROU",
    "to": "IND",
    "value": 0.22193638300000001
  },
  {
    "from": "ROU",
    "to": "IRL",
    "value": 0.14219562100000002
  },
  {
    "from": "ROU",
    "to": "ISR",
    "value": 0.473964719
  },
  {
    "from": "ROU",
    "to": "ITA",
    "value": 7.462471156
  },
  {
    "from": "ROU",
    "to": "JOR",
    "value": 0.461604168
  },
  {
    "from": "ROU",
    "to": "JPN",
    "value": 0.676981455
  },
  {
    "from": "ROU",
    "to": "KOR",
    "value": 0.359414695
  },
  {
    "from": "ROU",
    "to": "LBN",
    "value": 0.227234691
  },
  {
    "from": "ROU",
    "to": "LTU",
    "value": 0.130604962
  },
  {
    "from": "ROU",
    "to": "MAR",
    "value": 0.695692309
  },
  {
    "from": "ROU",
    "to": "MDA",
    "value": 1.0298023440000001
  },
  {
    "from": "ROU",
    "to": "MEX",
    "value": 0.355642032
  },
  {
    "from": "ROU",
    "to": "MKD",
    "value": 0.225275646
  },
  {
    "from": "ROU",
    "to": "NLD",
    "value": 2.485623031
  },
  {
    "from": "ROU",
    "to": "NOR",
    "value": 0.6750770330000001
  },
  {
    "from": "ROU",
    "to": "PHL",
    "value": 0.129225086
  },
  {
    "from": "ROU",
    "to": "POL",
    "value": 2.590353242
  },
  {
    "from": "ROU",
    "to": "PRT",
    "value": 0.32064457799999996
  },
  {
    "from": "ROU",
    "to": "RUS",
    "value": 1.137015
  },
  {
    "from": "ROU",
    "to": "SAU",
    "value": 0.5498874220000001
  },
  {
    "from": "ROU",
    "to": "SRB",
    "value": 0.827556141
  },
  {
    "from": "ROU",
    "to": "SVK",
    "value": 1.53236643
  },
  {
    "from": "ROU",
    "to": "SVN",
    "value": 0.47144697999999996
  },
  {
    "from": "ROU",
    "to": "SWE",
    "value": 0.5914391489999999
  },
  {
    "from": "ROU",
    "to": "THA",
    "value": 0.10616104700000001
  },
  {
    "from": "ROU",
    "to": "TUN",
    "value": 0.16984973
  },
  {
    "from": "ROU",
    "to": "TUR",
    "value": 2.583005063
  },
  {
    "from": "ROU",
    "to": "UKR",
    "value": 0.709861398
  },
  {
    "from": "ROU",
    "to": "USA",
    "value": 1.516000471
  },
  {
    "from": "ROU",
    "to": "ZAF",
    "value": 0.20921620600000002
  },
  {
    "from": "RUS",
    "to": "AFG",
    "value": 0.150917891
  },
  {
    "from": "RUS",
    "to": "ALB",
    "value": 0.13346195300000002
  },
  {
    "from": "RUS",
    "to": "ARE",
    "value": 2.586440875
  },
  {
    "from": "RUS",
    "to": "ARG",
    "value": 0.12124061500000001
  },
  {
    "from": "RUS",
    "to": "ARM",
    "value": 1.477006188
  },
  {
    "from": "RUS",
    "to": "AUS",
    "value": 0.157294047
  },
  {
    "from": "RUS",
    "to": "AUT",
    "value": 0.646885719
  },
  {
    "from": "RUS",
    "to": "AZE",
    "value": 2.029748688
  },
  {
    "from": "RUS",
    "to": "BEL",
    "value": 5.743141625
  },
  {
    "from": "RUS",
    "to": "BGD",
    "value": 1.515748938
  },
  {
    "from": "RUS",
    "to": "BGR",
    "value": 2.148517
  },
  {
    "from": "RUS",
    "to": "BHS",
    "value": 0.161438029
  },
  {
    "from": "RUS",
    "to": "BIH",
    "value": 0.18842497700000002
  },
  {
    "from": "RUS",
    "to": "BLR",
    "value": 15.748465
  },
  {
    "from": "RUS",
    "to": "BRA",
    "value": 2.205236219
  },
  {
    "from": "RUS",
    "to": "CAN",
    "value": 0.6118532809999999
  },
  {
    "from": "RUS",
    "to": "CHE",
    "value": 2.883900031
  },
  {
    "from": "RUS",
    "to": "CHN",
    "value": 49.306184
  },
  {
    "from": "RUS",
    "to": "CMR",
    "value": 0.12273848600000001
  },
  {
    "from": "RUS",
    "to": "COD",
    "value": 0.143381127
  },
  {
    "from": "RUS",
    "to": "COL",
    "value": 0.15425751000000001
  },
  {
    "from": "RUS",
    "to": "CYP",
    "value": 0.23700595300000002
  },
  {
    "from": "RUS",
    "to": "CZE",
    "value": 2.644613813
  },
  {
    "from": "RUS",
    "to": "DEU",
    "value": 14.1639775
  },
  {
    "from": "RUS",
    "to": "DNK",
    "value": 1.426378656
  },
  {
    "from": "RUS",
    "to": "DZA",
    "value": 0.92185907
  },
  {
    "from": "RUS",
    "to": "ECU",
    "value": 0.25218762100000003
  },
  {
    "from": "RUS",
    "to": "EGY",
    "value": 5.13278525
  },
  {
    "from": "RUS",
    "to": "ESP",
    "value": 2.351772375
  },
  {
    "from": "RUS",
    "to": "EST",
    "value": 2.28288675
  },
  {
    "from": "RUS",
    "to": "FIN",
    "value": 6.81673825
  },
  {
    "from": "RUS",
    "to": "FRA",
    "value": 4.922167
  },
  {
    "from": "RUS",
    "to": "GBR",
    "value": 25.33165125
  },
  {
    "from": "RUS",
    "to": "GEO",
    "value": 1.048946219
  },
  {
    "from": "RUS",
    "to": "GHA",
    "value": 0.119423371
  },
  {
    "from": "RUS",
    "to": "GIB",
    "value": 0.597807587
  },
  {
    "from": "RUS",
    "to": "GRC",
    "value": 2.6822045
  },
  {
    "from": "RUS",
    "to": "HKG",
    "value": 1.417122641
  },
  {
    "from": "RUS",
    "to": "HRV",
    "value": 0.6466921090000001
  },
  {
    "from": "RUS",
    "to": "HUN",
    "value": 2.144551406
  },
  {
    "from": "RUS",
    "to": "IDN",
    "value": 0.6706036879999999
  },
  {
    "from": "RUS",
    "to": "IND",
    "value": 5.9351535
  },
  {
    "from": "RUS",
    "to": "IRL",
    "value": 0.250257594
  },
  {
    "from": "RUS",
    "to": "IRQ",
    "value": 0.127226629
  },
  {
    "from": "RUS",
    "to": "ISR",
    "value": 1.006663563
  },
  {
    "from": "RUS",
    "to": "ITA",
    "value": 11.5371875
  },
  {
    "from": "RUS",
    "to": "JOR",
    "value": 0.29602655499999997
  },
  {
    "from": "RUS",
    "to": "JPN",
    "value": 9.3103285
  },
  {
    "from": "RUS",
    "to": "KAZ",
    "value": 13.833307375
  },
  {
    "from": "RUS",
    "to": "KEN",
    "value": 0.282601391
  },
  {
    "from": "RUS",
    "to": "KGZ",
    "value": 1.504371156
  },
  {
    "from": "RUS",
    "to": "KOR",
    "value": 12.51163775
  },
  {
    "from": "RUS",
    "to": "KWT",
    "value": 0.780814051
  },
  {
    "from": "RUS",
    "to": "LBN",
    "value": 0.5981465159999999
  },
  {
    "from": "RUS",
    "to": "LBY",
    "value": 0.121248227
  },
  {
    "from": "RUS",
    "to": "LKA",
    "value": 0.178640047
  },
  {
    "from": "RUS",
    "to": "LTU",
    "value": 2.391705563
  },
  {
    "from": "RUS",
    "to": "LVA",
    "value": 2.821510875
  },
  {
    "from": "RUS",
    "to": "MAR",
    "value": 1.351224063
  },
  {
    "from": "RUS",
    "to": "MDA",
    "value": 0.495439527
  },
  {
    "from": "RUS",
    "to": "MEX",
    "value": 1.226460117
  },
  {
    "from": "RUS",
    "to": "MKD",
    "value": 0.11900031600000001
  },
  {
    "from": "RUS",
    "to": "MLT",
    "value": 2.041014359
  },
  {
    "from": "RUS",
    "to": "MMR",
    "value": 0.119002361
  },
  {
    "from": "RUS",
    "to": "MNG",
    "value": 1.389023875
  },
  {
    "from": "RUS",
    "to": "MYS",
    "value": 1.127827
  },
  {
    "from": "RUS",
    "to": "NGA",
    "value": 1.0157440629999999
  },
  {
    "from": "RUS",
    "to": "NLD",
    "value": 22.5543805
  },
  {
    "from": "RUS",
    "to": "NOR",
    "value": 1.098075563
  },
  {
    "from": "RUS",
    "to": "NZL",
    "value": 0.256970292
  },
  {
    "from": "RUS",
    "to": "OMN",
    "value": 0.209111035
  },
  {
    "from": "RUS",
    "to": "PAK",
    "value": 0.6989427970000001
  },
  {
    "from": "RUS",
    "to": "PER",
    "value": 0.22720609400000003
  },
  {
    "from": "RUS",
    "to": "PHL",
    "value": 0.5766482340000001
  },
  {
    "from": "RUS",
    "to": "POL",
    "value": 8.64878375
  },
  {
    "from": "RUS",
    "to": "PRT",
    "value": 0.370519328
  },
  {
    "from": "RUS",
    "to": "QAT",
    "value": 0.273893787
  },
  {
    "from": "RUS",
    "to": "ROU",
    "value": 2.111116063
  },
  {
    "from": "RUS",
    "to": "SAU",
    "value": 1.582248375
  },
  {
    "from": "RUS",
    "to": "SDN",
    "value": 0.354711328
  },
  {
    "from": "RUS",
    "to": "SEN",
    "value": 0.5745106600000001
  },
  {
    "from": "RUS",
    "to": "SGP",
    "value": 1.320656891
  },
  {
    "from": "RUS",
    "to": "SRB",
    "value": 1.2765115
  },
  {
    "from": "RUS",
    "to": "SVK",
    "value": 3.287983188
  },
  {
    "from": "RUS",
    "to": "SVN",
    "value": 0.48738066399999996
  },
  {
    "from": "RUS",
    "to": "SWE",
    "value": 1.2161839380000001
  },
  {
    "from": "RUS",
    "to": "TGO",
    "value": 0.292314063
  },
  {
    "from": "RUS",
    "to": "THA",
    "value": 1.503387375
  },
  {
    "from": "RUS",
    "to": "TJK",
    "value": 0.736990047
  },
  {
    "from": "RUS",
    "to": "TKM",
    "value": 0.648750215
  },
  {
    "from": "RUS",
    "to": "TUN",
    "value": 0.373629906
  },
  {
    "from": "RUS",
    "to": "TUR",
    "value": 13.056398
  },
  {
    "from": "RUS",
    "to": "TWN",
    "value": 2.926382875
  },
  {
    "from": "RUS",
    "to": "TZA",
    "value": 0.17777690599999998
  },
  {
    "from": "RUS",
    "to": "UKR",
    "value": 6.3109295
  },
  {
    "from": "RUS",
    "to": "USA",
    "value": 11.827014
  },
  {
    "from": "RUS",
    "to": "UZB",
    "value": 4.290159968999999
  },
  {
    "from": "RUS",
    "to": "VNM",
    "value": 1.7774795
  },
  {
    "from": "RUS",
    "to": "YEM",
    "value": 0.23826896900000002
  },
  {
    "from": "RUS",
    "to": "ZAF",
    "value": 0.505822828
  },
  {
    "from": "RWA",
    "to": "ARE",
    "value": 0.593970872
  },
  {
    "from": "SAU",
    "to": "ARE",
    "value": 9.176871062999998
  },
  {
    "from": "SAU",
    "to": "AUS",
    "value": 0.81750395
  },
  {
    "from": "SAU",
    "to": "AUT",
    "value": 0.10327391000000001
  },
  {
    "from": "SAU",
    "to": "BEL",
    "value": 1.3717009839999998
  },
  {
    "from": "SAU",
    "to": "BGD",
    "value": 0.581726936
  },
  {
    "from": "SAU",
    "to": "BHR",
    "value": 1.8454602420000001
  },
  {
    "from": "SAU",
    "to": "BRA",
    "value": 1.766949625
  },
  {
    "from": "SAU",
    "to": "BRN",
    "value": 0.10596402099999999
  },
  {
    "from": "SAU",
    "to": "CAN",
    "value": 1.090716547
  },
  {
    "from": "SAU",
    "to": "CHE",
    "value": 0.688657273
  },
  {
    "from": "SAU",
    "to": "CHN",
    "value": 34.417849
  },
  {
    "from": "SAU",
    "to": "DEU",
    "value": 1.016998031
  },
  {
    "from": "SAU",
    "to": "DJI",
    "value": 0.113650868
  },
  {
    "from": "SAU",
    "to": "DZA",
    "value": 0.540452209
  },
  {
    "from": "SAU",
    "to": "EGY",
    "value": 3.5771605
  },
  {
    "from": "SAU",
    "to": "ESP",
    "value": 2.5061495
  },
  {
    "from": "SAU",
    "to": "ETH",
    "value": 0.284108375
  },
  {
    "from": "SAU",
    "to": "FRA",
    "value": 2.914201594
  },
  {
    "from": "SAU",
    "to": "GBR",
    "value": 1.265024656
  },
  {
    "from": "SAU",
    "to": "GRC",
    "value": 0.614326922
  },
  {
    "from": "SAU",
    "to": "HKG",
    "value": 0.41800990600000004
  },
  {
    "from": "SAU",
    "to": "IDN",
    "value": 2.316656844
  },
  {
    "from": "SAU",
    "to": "IND",
    "value": 16.84975275
  },
  {
    "from": "SAU",
    "to": "IRQ",
    "value": 0.70582975
  },
  {
    "from": "SAU",
    "to": "ITA",
    "value": 3.17806125
  },
  {
    "from": "SAU",
    "to": "JOR",
    "value": 2.3675136880000003
  },
  {
    "from": "SAU",
    "to": "JPN",
    "value": 16.3440935
  },
  {
    "from": "SAU",
    "to": "KEN",
    "value": 0.6192210779999999
  },
  {
    "from": "SAU",
    "to": "KOR",
    "value": 14.474886938
  },
  {
    "from": "SAU",
    "to": "KWT",
    "value": 1.750870273
  },
  {
    "from": "SAU",
    "to": "LBN",
    "value": 0.199424863
  },
  {
    "from": "SAU",
    "to": "LBY",
    "value": 0.133751609
  },
  {
    "from": "SAU",
    "to": "LKA",
    "value": 0.181275297
  },
  {
    "from": "SAU",
    "to": "LTU",
    "value": 0.178236146
  },
  {
    "from": "SAU",
    "to": "MAR",
    "value": 0.849374313
  },
  {
    "from": "SAU",
    "to": "MLT",
    "value": 0.103184799
  },
  {
    "from": "SAU",
    "to": "MOZ",
    "value": 0.10382893700000001
  },
  {
    "from": "SAU",
    "to": "MYS",
    "value": 3.547515125
  },
  {
    "from": "SAU",
    "to": "NGA",
    "value": 0.36434554700000005
  },
  {
    "from": "SAU",
    "to": "NLD",
    "value": 1.6787941880000001
  },
  {
    "from": "SAU",
    "to": "NZL",
    "value": 0.22248916800000001
  },
  {
    "from": "SAU",
    "to": "OMN",
    "value": 0.956620577
  },
  {
    "from": "SAU",
    "to": "PAK",
    "value": 1.79714175
  },
  {
    "from": "SAU",
    "to": "PHL",
    "value": 0.530431781
  },
  {
    "from": "SAU",
    "to": "POL",
    "value": 1.278854438
  },
  {
    "from": "SAU",
    "to": "PRT",
    "value": 0.462257469
  },
  {
    "from": "SAU",
    "to": "RUS",
    "value": 0.19933389499999998
  },
  {
    "from": "SAU",
    "to": "SDN",
    "value": 0.644434719
  },
  {
    "from": "SAU",
    "to": "SGP",
    "value": 4.62286525
  },
  {
    "from": "SAU",
    "to": "THA",
    "value": 3.696170375
  },
  {
    "from": "SAU",
    "to": "TUN",
    "value": 0.162077844
  },
  {
    "from": "SAU",
    "to": "TUR",
    "value": 1.818053822
  },
  {
    "from": "SAU",
    "to": "TWN",
    "value": 4.415219813
  },
  {
    "from": "SAU",
    "to": "TZA",
    "value": 0.155774127
  },
  {
    "from": "SAU",
    "to": "UGA",
    "value": 0.23162918799999999
  },
  {
    "from": "SAU",
    "to": "UKR",
    "value": 0.100368629
  },
  {
    "from": "SAU",
    "to": "USA",
    "value": 9.02628825
  },
  {
    "from": "SAU",
    "to": "VNM",
    "value": 0.8517927319999999
  },
  {
    "from": "SAU",
    "to": "YEM",
    "value": 1.066359413
  },
  {
    "from": "SAU",
    "to": "ZAF",
    "value": 2.746904313
  },
  {
    "from": "SDN",
    "to": "ARE",
    "value": 1.858264988
  },
  {
    "from": "SDN",
    "to": "CHN",
    "value": 0.7662375699999999
  },
  {
    "from": "SDN",
    "to": "EGY",
    "value": 0.143143877
  },
  {
    "from": "SDN",
    "to": "IND",
    "value": 0.254225768
  },
  {
    "from": "SDN",
    "to": "ITA",
    "value": 0.163743453
  },
  {
    "from": "SDN",
    "to": "SAU",
    "value": 0.241359813
  },
  {
    "from": "SDN",
    "to": "TUR",
    "value": 0.105463063
  },
  {
    "from": "SEN",
    "to": "AUS",
    "value": 0.206814482
  },
  {
    "from": "SEN",
    "to": "CHE",
    "value": 0.494109653
  },
  {
    "from": "SEN",
    "to": "CHN",
    "value": 0.271941215
  },
  {
    "from": "SEN",
    "to": "CIV",
    "value": 0.191660856
  },
  {
    "from": "SEN",
    "to": "ESP",
    "value": 0.131502805
  },
  {
    "from": "SEN",
    "to": "GIN",
    "value": 0.148279381
  },
  {
    "from": "SEN",
    "to": "GMB",
    "value": 0.124500746
  },
  {
    "from": "SEN",
    "to": "IND",
    "value": 0.33976122999999997
  },
  {
    "from": "SEN",
    "to": "MLI",
    "value": 0.825035781
  },
  {
    "from": "SEN",
    "to": "USA",
    "value": 0.123866072
  },
  {
    "from": "SGP",
    "to": "AGO",
    "value": 0.117681492
  },
  {
    "from": "SGP",
    "to": "ARE",
    "value": 2.243685781
  },
  {
    "from": "SGP",
    "to": "ARG",
    "value": 0.1456495
  },
  {
    "from": "SGP",
    "to": "AUS",
    "value": 6.2751425
  },
  {
    "from": "SGP",
    "to": "AUT",
    "value": 0.215658771
  },
  {
    "from": "SGP",
    "to": "BEL",
    "value": 3.444800258
  },
  {
    "from": "SGP",
    "to": "BGD",
    "value": 2.2880275
  },
  {
    "from": "SGP",
    "to": "BRA",
    "value": 0.9609809930000001
  },
  {
    "from": "SGP",
    "to": "BRN",
    "value": 0.838525281
  },
  {
    "from": "SGP",
    "to": "CAN",
    "value": 1.163888918
  },
  {
    "from": "SGP",
    "to": "CHE",
    "value": 4.062016014
  },
  {
    "from": "SGP",
    "to": "CHL",
    "value": 0.16591925800000001
  },
  {
    "from": "SGP",
    "to": "CHN",
    "value": 41.863162625
  },
  {
    "from": "SGP",
    "to": "COL",
    "value": 0.12311299099999999
  },
  {
    "from": "SGP",
    "to": "CZE",
    "value": 0.305846458
  },
  {
    "from": "SGP",
    "to": "DEU",
    "value": 5.302957452999999
  },
  {
    "from": "SGP",
    "to": "DNK",
    "value": 0.17473788
  },
  {
    "from": "SGP",
    "to": "EGY",
    "value": 0.262939016
  },
  {
    "from": "SGP",
    "to": "ESP",
    "value": 0.47602207
  },
  {
    "from": "SGP",
    "to": "ETH",
    "value": 0.29103675
  },
  {
    "from": "SGP",
    "to": "FIN",
    "value": 0.13997220300000002
  },
  {
    "from": "SGP",
    "to": "FJI",
    "value": 0.19044284
  },
  {
    "from": "SGP",
    "to": "FRA",
    "value": 2.396431906
  },
  {
    "from": "SGP",
    "to": "GBR",
    "value": 2.83980375
  },
  {
    "from": "SGP",
    "to": "GUM",
    "value": 0.22381476
  },
  {
    "from": "SGP",
    "to": "HKG",
    "value": 41.69679625
  },
  {
    "from": "SGP",
    "to": "HUN",
    "value": 0.372157843
  },
  {
    "from": "SGP",
    "to": "IDN",
    "value": 14.5184305
  },
  {
    "from": "SGP",
    "to": "IND",
    "value": 11.249483625
  },
  {
    "from": "SGP",
    "to": "IRL",
    "value": 0.5503271879999999
  },
  {
    "from": "SGP",
    "to": "ISR",
    "value": 1.083017594
  },
  {
    "from": "SGP",
    "to": "ITA",
    "value": 0.6257474120000001
  },
  {
    "from": "SGP",
    "to": "JPN",
    "value": 11.053978563
  },
  {
    "from": "SGP",
    "to": "KEN",
    "value": 0.111311672
  },
  {
    "from": "SGP",
    "to": "KHM",
    "value": 1.5883984690000001
  },
  {
    "from": "SGP",
    "to": "KOR",
    "value": 9.634335063
  },
  {
    "from": "SGP",
    "to": "KWT",
    "value": 0.12046141
  },
  {
    "from": "SGP",
    "to": "LKA",
    "value": 0.6477054059999999
  },
  {
    "from": "SGP",
    "to": "LUX",
    "value": 0.11619973
  },
  {
    "from": "SGP",
    "to": "MAC",
    "value": 0.140316647
  },
  {
    "from": "SGP",
    "to": "MAR",
    "value": 0.119768182
  },
  {
    "from": "SGP",
    "to": "MDV",
    "value": 0.16229942800000002
  },
  {
    "from": "SGP",
    "to": "MEX",
    "value": 2.344048967
  },
  {
    "from": "SGP",
    "to": "MLT",
    "value": 0.123431343
  },
  {
    "from": "SGP",
    "to": "MMR",
    "value": 2.6747695
  },
  {
    "from": "SGP",
    "to": "MOZ",
    "value": 0.35339544500000003
  },
  {
    "from": "SGP",
    "to": "MYS",
    "value": 22.6103325
  },
  {
    "from": "SGP",
    "to": "NCL",
    "value": 0.210991549
  },
  {
    "from": "SGP",
    "to": "NGA",
    "value": 0.523977641
  },
  {
    "from": "SGP",
    "to": "NLD",
    "value": 6.568675188
  },
  {
    "from": "SGP",
    "to": "NOR",
    "value": 0.455015138
  },
  {
    "from": "SGP",
    "to": "NPL",
    "value": 0.11539432300000001
  },
  {
    "from": "SGP",
    "to": "NZL",
    "value": 1.246637969
  },
  {
    "from": "SGP",
    "to": "OMN",
    "value": 0.189501965
  },
  {
    "from": "SGP",
    "to": "PAK",
    "value": 0.71663525
  },
  {
    "from": "SGP",
    "to": "PAN",
    "value": 0.414475669
  },
  {
    "from": "SGP",
    "to": "PHL",
    "value": 6.338676125
  },
  {
    "from": "SGP",
    "to": "PNG",
    "value": 0.515165906
  },
  {
    "from": "SGP",
    "to": "POL",
    "value": 0.543560365
  },
  {
    "from": "SGP",
    "to": "PRT",
    "value": 0.16970353
  },
  {
    "from": "SGP",
    "to": "PRY",
    "value": 0.343255016
  },
  {
    "from": "SGP",
    "to": "QAT",
    "value": 0.47968307400000004
  },
  {
    "from": "SGP",
    "to": "RUS",
    "value": 0.58931876
  },
  {
    "from": "SGP",
    "to": "SAU",
    "value": 1.474450906
  },
  {
    "from": "SGP",
    "to": "SVN",
    "value": 0.62965702
  },
  {
    "from": "SGP",
    "to": "SWE",
    "value": 0.160208397
  },
  {
    "from": "SGP",
    "to": "THA",
    "value": 9.17617675
  },
  {
    "from": "SGP",
    "to": "TUR",
    "value": 0.47986392499999997
  },
  {
    "from": "SGP",
    "to": "TWN",
    "value": 10.968975313
  },
  {
    "from": "SGP",
    "to": "USA",
    "value": 27.570221875
  },
  {
    "from": "SGP",
    "to": "VNM",
    "value": 7.9347735
  },
  {
    "from": "SGP",
    "to": "ZAF",
    "value": 0.397801109
  },
  {
    "from": "SGP",
    "to": "ZWE",
    "value": 0.5075342420000001
  },
  {
    "from": "SLB",
    "to": "CHN",
    "value": 0.316093277
  },
  {
    "from": "SLE",
    "to": "BEL",
    "value": 0.110491827
  },
  {
    "from": "SLE",
    "to": "CHN",
    "value": 0.142619799
  },
  {
    "from": "SLV",
    "to": "CHN",
    "value": 0.169882598
  },
  {
    "from": "SLV",
    "to": "CRI",
    "value": 0.234861876
  },
  {
    "from": "SLV",
    "to": "DOM",
    "value": 0.110379093
  },
  {
    "from": "SLV",
    "to": "GTM",
    "value": 0.87369668
  },
  {
    "from": "SLV",
    "to": "HND",
    "value": 0.778620006
  },
  {
    "from": "SLV",
    "to": "MEX",
    "value": 0.159067084
  },
  {
    "from": "SLV",
    "to": "NIC",
    "value": 0.36728783600000003
  },
  {
    "from": "SLV",
    "to": "USA",
    "value": 2.004982672
  },
  {
    "from": "SOM",
    "to": "ARE",
    "value": 0.14562987100000002
  },
  {
    "from": "SRB",
    "to": "ALB",
    "value": 0.201795277
  },
  {
    "from": "SRB",
    "to": "AUT",
    "value": 0.572200703
  },
  {
    "from": "SRB",
    "to": "BEL",
    "value": 0.23405336100000002
  },
  {
    "from": "SRB",
    "to": "BGR",
    "value": 0.652847063
  },
  {
    "from": "SRB",
    "to": "BIH",
    "value": 1.374766563
  },
  {
    "from": "SRB",
    "to": "CHE",
    "value": 0.19807453
  },
  {
    "from": "SRB",
    "to": "CHN",
    "value": 0.462008797
  },
  {
    "from": "SRB",
    "to": "CZE",
    "value": 0.7602163590000001
  },
  {
    "from": "SRB",
    "to": "DEU",
    "value": 2.551407695
  },
  {
    "from": "SRB",
    "to": "DZA",
    "value": 0.208297964
  },
  {
    "from": "SRB",
    "to": "ESP",
    "value": 0.326320367
  },
  {
    "from": "SRB",
    "to": "FRA",
    "value": 0.550421755
  },
  {
    "from": "SRB",
    "to": "GBR",
    "value": 0.377608773
  },
  {
    "from": "SRB",
    "to": "GRC",
    "value": 0.21899648600000002
  },
  {
    "from": "SRB",
    "to": "HRV",
    "value": 0.665651453
  },
  {
    "from": "SRB",
    "to": "HUN",
    "value": 0.947368809
  },
  {
    "from": "SRB",
    "to": "ITA",
    "value": 1.7069534450000001
  },
  {
    "from": "SRB",
    "to": "JPN",
    "value": 0.118601135
  },
  {
    "from": "SRB",
    "to": "KOR",
    "value": 0.163790576
  },
  {
    "from": "SRB",
    "to": "MKD",
    "value": 0.7397184529999999
  },
  {
    "from": "SRB",
    "to": "MNE",
    "value": 0.779384414
  },
  {
    "from": "SRB",
    "to": "NLD",
    "value": 0.425005625
  },
  {
    "from": "SRB",
    "to": "POL",
    "value": 0.6623084840000001
  },
  {
    "from": "SRB",
    "to": "ROU",
    "value": 1.286603
  },
  {
    "from": "SRB",
    "to": "RUS",
    "value": 0.975934313
  },
  {
    "from": "SRB",
    "to": "SVK",
    "value": 0.36862570400000005
  },
  {
    "from": "SRB",
    "to": "SVN",
    "value": 0.617036551
  },
  {
    "from": "SRB",
    "to": "SWE",
    "value": 0.316463944
  },
  {
    "from": "SRB",
    "to": "TUR",
    "value": 0.384281055
  },
  {
    "from": "SRB",
    "to": "UKR",
    "value": 0.13837247700000002
  },
  {
    "from": "SRB",
    "to": "USA",
    "value": 0.41454186
  },
  {
    "from": "SSD",
    "to": "CHN",
    "value": 0.676871968
  },
  {
    "from": "SUR",
    "to": "ARE",
    "value": 0.7041211310000001
  },
  {
    "from": "SUR",
    "to": "CHE",
    "value": 1.117751259
  },
  {
    "from": "SUR",
    "to": "USA",
    "value": 0.179434503
  },
  {
    "from": "SVK",
    "to": "ARE",
    "value": 0.220289875
  },
  {
    "from": "SVK",
    "to": "AUS",
    "value": 0.304646052
  },
  {
    "from": "SVK",
    "to": "AUT",
    "value": 4.5682930630000005
  },
  {
    "from": "SVK",
    "to": "BEL",
    "value": 1.269000805
  },
  {
    "from": "SVK",
    "to": "BGR",
    "value": 0.533992015
  },
  {
    "from": "SVK",
    "to": "BIH",
    "value": 0.11690510700000001
  },
  {
    "from": "SVK",
    "to": "BLR",
    "value": 0.121442803
  },
  {
    "from": "SVK",
    "to": "BRA",
    "value": 0.132291562
  },
  {
    "from": "SVK",
    "to": "CAN",
    "value": 0.360291888
  },
  {
    "from": "SVK",
    "to": "CHE",
    "value": 1.1534566540000002
  },
  {
    "from": "SVK",
    "to": "CHN",
    "value": 2.522573957
  },
  {
    "from": "SVK",
    "to": "CZE",
    "value": 8.741943563
  },
  {
    "from": "SVK",
    "to": "DEU",
    "value": 19.134865031
  },
  {
    "from": "SVK",
    "to": "DNK",
    "value": 0.730108953
  },
  {
    "from": "SVK",
    "to": "EGY",
    "value": 0.218563669
  },
  {
    "from": "SVK",
    "to": "ESP",
    "value": 2.094687949
  },
  {
    "from": "SVK",
    "to": "EST",
    "value": 0.11356564699999999
  },
  {
    "from": "SVK",
    "to": "FIN",
    "value": 0.297223042
  },
  {
    "from": "SVK",
    "to": "FRA",
    "value": 6.208510091
  },
  {
    "from": "SVK",
    "to": "GBR",
    "value": 3.726808714
  },
  {
    "from": "SVK",
    "to": "GRC",
    "value": 0.23682073199999998
  },
  {
    "from": "SVK",
    "to": "HRV",
    "value": 0.552625242
  },
  {
    "from": "SVK",
    "to": "HUN",
    "value": 5.362762813
  },
  {
    "from": "SVK",
    "to": "IND",
    "value": 0.101894854
  },
  {
    "from": "SVK",
    "to": "IRL",
    "value": 0.170200462
  },
  {
    "from": "SVK",
    "to": "ISR",
    "value": 0.251391182
  },
  {
    "from": "SVK",
    "to": "ITA",
    "value": 3.498457359
  },
  {
    "from": "SVK",
    "to": "JPN",
    "value": 0.281507513
  },
  {
    "from": "SVK",
    "to": "KOR",
    "value": 0.508462697
  },
  {
    "from": "SVK",
    "to": "KWT",
    "value": 0.117121577
  },
  {
    "from": "SVK",
    "to": "LTU",
    "value": 0.24238907999999998
  },
  {
    "from": "SVK",
    "to": "LUX",
    "value": 0.135380832
  },
  {
    "from": "SVK",
    "to": "LVA",
    "value": 0.157221731
  },
  {
    "from": "SVK",
    "to": "MAR",
    "value": 0.154301154
  },
  {
    "from": "SVK",
    "to": "MEX",
    "value": 0.219717394
  },
  {
    "from": "SVK",
    "to": "NLD",
    "value": 1.773887016
  },
  {
    "from": "SVK",
    "to": "NOR",
    "value": 0.345071698
  },
  {
    "from": "SVK",
    "to": "POL",
    "value": 5.861245969
  },
  {
    "from": "SVK",
    "to": "PRT",
    "value": 0.267255767
  },
  {
    "from": "SVK",
    "to": "ROU",
    "value": 2.203377781
  },
  {
    "from": "SVK",
    "to": "RUS",
    "value": 1.7002489760000001
  },
  {
    "from": "SVK",
    "to": "SAU",
    "value": 0.284617344
  },
  {
    "from": "SVK",
    "to": "SRB",
    "value": 0.404457125
  },
  {
    "from": "SVK",
    "to": "SVN",
    "value": 0.634036295
  },
  {
    "from": "SVK",
    "to": "SWE",
    "value": 1.150927858
  },
  {
    "from": "SVK",
    "to": "TUR",
    "value": 0.924214604
  },
  {
    "from": "SVK",
    "to": "UKR",
    "value": 0.782531656
  },
  {
    "from": "SVK",
    "to": "USA",
    "value": 3.747475267
  },
  {
    "from": "SVK",
    "to": "ZAF",
    "value": 0.158768133
  },
  {
    "from": "SVN",
    "to": "ARE",
    "value": 0.101974464
  },
  {
    "from": "SVN",
    "to": "AUS",
    "value": 0.136823634
  },
  {
    "from": "SVN",
    "to": "AUT",
    "value": 2.44121475
  },
  {
    "from": "SVN",
    "to": "BEL",
    "value": 0.43952564899999996
  },
  {
    "from": "SVN",
    "to": "BGR",
    "value": 0.283807969
  },
  {
    "from": "SVN",
    "to": "BIH",
    "value": 0.769016859
  },
  {
    "from": "SVN",
    "to": "CAN",
    "value": 0.17463682500000002
  },
  {
    "from": "SVN",
    "to": "CHE",
    "value": 3.502868012
  },
  {
    "from": "SVN",
    "to": "CHN",
    "value": 0.36219999599999997
  },
  {
    "from": "SVN",
    "to": "CZE",
    "value": 0.7831122850000001
  },
  {
    "from": "SVN",
    "to": "DEU",
    "value": 6.703987859000001
  },
  {
    "from": "SVN",
    "to": "DNK",
    "value": 0.43200655099999996
  },
  {
    "from": "SVN",
    "to": "ESP",
    "value": 0.523375709
  },
  {
    "from": "SVN",
    "to": "FIN",
    "value": 0.14207861
  },
  {
    "from": "SVN",
    "to": "FRA",
    "value": 1.9383464140000002
  },
  {
    "from": "SVN",
    "to": "GBR",
    "value": 0.6082161700000001
  },
  {
    "from": "SVN",
    "to": "GRC",
    "value": 0.17721192600000002
  },
  {
    "from": "SVN",
    "to": "HKG",
    "value": 0.130054313
  },
  {
    "from": "SVN",
    "to": "HRV",
    "value": 2.991249594
  },
  {
    "from": "SVN",
    "to": "HUN",
    "value": 1.1415640390000001
  },
  {
    "from": "SVN",
    "to": "IND",
    "value": 0.235221382
  },
  {
    "from": "SVN",
    "to": "ITA",
    "value": 3.545579375
  },
  {
    "from": "SVN",
    "to": "JPN",
    "value": 0.101197711
  },
  {
    "from": "SVN",
    "to": "KOR",
    "value": 0.104228962
  },
  {
    "from": "SVN",
    "to": "LTU",
    "value": 0.127386096
  },
  {
    "from": "SVN",
    "to": "MKD",
    "value": 0.212724929
  },
  {
    "from": "SVN",
    "to": "NLD",
    "value": 0.766293042
  },
  {
    "from": "SVN",
    "to": "NOR",
    "value": 0.13136667600000002
  },
  {
    "from": "SVN",
    "to": "POL",
    "value": 1.15303307
  },
  {
    "from": "SVN",
    "to": "PRT",
    "value": 0.131141736
  },
  {
    "from": "SVN",
    "to": "ROU",
    "value": 0.607134626
  },
  {
    "from": "SVN",
    "to": "RUS",
    "value": 1.0622719569999999
  },
  {
    "from": "SVN",
    "to": "SAU",
    "value": 0.169688763
  },
  {
    "from": "SVN",
    "to": "SRB",
    "value": 1.208197631
  },
  {
    "from": "SVN",
    "to": "SVK",
    "value": 0.5624916130000001
  },
  {
    "from": "SVN",
    "to": "SWE",
    "value": 0.41301631
  },
  {
    "from": "SVN",
    "to": "TUR",
    "value": 0.362667947
  },
  {
    "from": "SVN",
    "to": "UKR",
    "value": 0.247702358
  },
  {
    "from": "SVN",
    "to": "USA",
    "value": 0.662840131
  },
  {
    "from": "SWE",
    "to": "ARE",
    "value": 1.086660719
  },
  {
    "from": "SWE",
    "to": "ARG",
    "value": 0.14291753
  },
  {
    "from": "SWE",
    "to": "AUS",
    "value": 1.765578973
  },
  {
    "from": "SWE",
    "to": "AUT",
    "value": 1.414920746
  },
  {
    "from": "SWE",
    "to": "BEL",
    "value": 5.430262438
  },
  {
    "from": "SWE",
    "to": "BGR",
    "value": 0.184856326
  },
  {
    "from": "SWE",
    "to": "BRA",
    "value": 1.214791402
  },
  {
    "from": "SWE",
    "to": "CAN",
    "value": 1.294818137
  },
  {
    "from": "SWE",
    "to": "CHE",
    "value": 1.562790219
  },
  {
    "from": "SWE",
    "to": "CHL",
    "value": 0.354856222
  },
  {
    "from": "SWE",
    "to": "CHN",
    "value": 8.527324469
  },
  {
    "from": "SWE",
    "to": "COL",
    "value": 0.15070724
  },
  {
    "from": "SWE",
    "to": "CZE",
    "value": 1.256184122
  },
  {
    "from": "SWE",
    "to": "DEU",
    "value": 15.895136125
  },
  {
    "from": "SWE",
    "to": "DNK",
    "value": 11.599138813
  },
  {
    "from": "SWE",
    "to": "DZA",
    "value": 0.359671078
  },
  {
    "from": "SWE",
    "to": "EGY",
    "value": 0.939784547
  },
  {
    "from": "SWE",
    "to": "ESP",
    "value": 2.98777775
  },
  {
    "from": "SWE",
    "to": "EST",
    "value": 1.1612692420000001
  },
  {
    "from": "SWE",
    "to": "FIN",
    "value": 9.593842625
  },
  {
    "from": "SWE",
    "to": "FRA",
    "value": 6.353124125
  },
  {
    "from": "SWE",
    "to": "GBR",
    "value": 8.296649188
  },
  {
    "from": "SWE",
    "to": "GIB",
    "value": 0.101524226
  },
  {
    "from": "SWE",
    "to": "GRC",
    "value": 0.406329299
  },
  {
    "from": "SWE",
    "to": "HKG",
    "value": 0.37771431
  },
  {
    "from": "SWE",
    "to": "HRV",
    "value": 0.146776113
  },
  {
    "from": "SWE",
    "to": "HUN",
    "value": 0.678371286
  },
  {
    "from": "SWE",
    "to": "IDN",
    "value": 0.365231142
  },
  {
    "from": "SWE",
    "to": "IND",
    "value": 1.015796145
  },
  {
    "from": "SWE",
    "to": "IRL",
    "value": 0.607358328
  },
  {
    "from": "SWE",
    "to": "IRQ",
    "value": 0.112214341
  },
  {
    "from": "SWE",
    "to": "ISL",
    "value": 0.35572018800000005
  },
  {
    "from": "SWE",
    "to": "ISR",
    "value": 0.469431675
  },
  {
    "from": "SWE",
    "to": "ITA",
    "value": 4.231803578
  },
  {
    "from": "SWE",
    "to": "JPN",
    "value": 2.475727055
  },
  {
    "from": "SWE",
    "to": "KAZ",
    "value": 0.139487002
  },
  {
    "from": "SWE",
    "to": "KOR",
    "value": 1.608037291
  },
  {
    "from": "SWE",
    "to": "KWT",
    "value": 0.10092885400000001
  },
  {
    "from": "SWE",
    "to": "LTU",
    "value": 1.09260625
  },
  {
    "from": "SWE",
    "to": "LUX",
    "value": 0.10287829600000001
  },
  {
    "from": "SWE",
    "to": "LVA",
    "value": 0.580175355
  },
  {
    "from": "SWE",
    "to": "MAR",
    "value": 0.296023879
  },
  {
    "from": "SWE",
    "to": "MEX",
    "value": 0.648928995
  },
  {
    "from": "SWE",
    "to": "MYS",
    "value": 0.335869452
  },
  {
    "from": "SWE",
    "to": "NGA",
    "value": 0.204406435
  },
  {
    "from": "SWE",
    "to": "NLD",
    "value": 7.991601125
  },
  {
    "from": "SWE",
    "to": "NOR",
    "value": 14.4271725
  },
  {
    "from": "SWE",
    "to": "NZL",
    "value": 0.18690881
  },
  {
    "from": "SWE",
    "to": "OMN",
    "value": 0.177266315
  },
  {
    "from": "SWE",
    "to": "PAK",
    "value": 0.24017225
  },
  {
    "from": "SWE",
    "to": "PER",
    "value": 0.166452841
  },
  {
    "from": "SWE",
    "to": "PHL",
    "value": 0.184860499
  },
  {
    "from": "SWE",
    "to": "POL",
    "value": 5.086778906
  },
  {
    "from": "SWE",
    "to": "PRT",
    "value": 0.807580285
  },
  {
    "from": "SWE",
    "to": "QAT",
    "value": 0.226939945
  },
  {
    "from": "SWE",
    "to": "ROU",
    "value": 0.412528018
  },
  {
    "from": "SWE",
    "to": "RUS",
    "value": 2.0242248970000003
  },
  {
    "from": "SWE",
    "to": "SAU",
    "value": 1.527536906
  },
  {
    "from": "SWE",
    "to": "SGP",
    "value": 1.003378414
  },
  {
    "from": "SWE",
    "to": "SRB",
    "value": 0.163340077
  },
  {
    "from": "SWE",
    "to": "SVK",
    "value": 0.43388396500000004
  },
  {
    "from": "SWE",
    "to": "SVN",
    "value": 0.22734031899999999
  },
  {
    "from": "SWE",
    "to": "THA",
    "value": 0.618001186
  },
  {
    "from": "SWE",
    "to": "TUR",
    "value": 1.691029906
  },
  {
    "from": "SWE",
    "to": "TWN",
    "value": 0.62114431
  },
  {
    "from": "SWE",
    "to": "UKR",
    "value": 0.425525376
  },
  {
    "from": "SWE",
    "to": "USA",
    "value": 12.682874625
  },
  {
    "from": "SWE",
    "to": "VNM",
    "value": 0.256716771
  },
  {
    "from": "SWE",
    "to": "ZAF",
    "value": 0.723096027
  },
  {
    "from": "SWZ",
    "to": "KEN",
    "value": 0.129297897
  },
  {
    "from": "SWZ",
    "to": "NGA",
    "value": 0.14350137799999999
  },
  {
    "from": "SWZ",
    "to": "ZAF",
    "value": 1.1311903589999999
  },
  {
    "from": "SYC",
    "to": "BMU",
    "value": 0.18631773399999998
  },
  {
    "from": "SYC",
    "to": "CYM",
    "value": 0.117610766
  },
  {
    "from": "SYC",
    "to": "FRA",
    "value": 0.147133781
  },
  {
    "from": "SYR",
    "to": "SAU",
    "value": 0.193581266
  },
  {
    "from": "SYR",
    "to": "TUR",
    "value": 0.235534633
  },
  {
    "from": "TCD",
    "to": "ARE",
    "value": 0.216452056
  },
  {
    "from": "TCD",
    "to": "CHN",
    "value": 0.370159862
  },
  {
    "from": "TCD",
    "to": "DEU",
    "value": 0.239799652
  },
  {
    "from": "TCD",
    "to": "FRA",
    "value": 0.292840667
  },
  {
    "from": "TCD",
    "to": "IND",
    "value": 0.102724921
  },
  {
    "from": "TCD",
    "to": "TWN",
    "value": 0.197694546
  },
  {
    "from": "TGO",
    "to": "BEN",
    "value": 0.23251068
  },
  {
    "from": "TGO",
    "to": "BFA",
    "value": 0.149723144
  },
  {
    "from": "TGO",
    "to": "IND",
    "value": 0.218570377
  },
  {
    "from": "TGO",
    "to": "MLI",
    "value": 0.126911267
  },
  {
    "from": "THA",
    "to": "AGO",
    "value": 0.177058164
  },
  {
    "from": "THA",
    "to": "ARE",
    "value": 2.491031551
  },
  {
    "from": "THA",
    "to": "ARG",
    "value": 0.9740500259999999
  },
  {
    "from": "THA",
    "to": "AUS",
    "value": 10.349596898
  },
  {
    "from": "THA",
    "to": "AUT",
    "value": 0.441427566
  },
  {
    "from": "THA",
    "to": "BEL",
    "value": 1.4629866370000002
  },
  {
    "from": "THA",
    "to": "BEN",
    "value": 0.221910875
  },
  {
    "from": "THA",
    "to": "BGD",
    "value": 0.8573018050000001
  },
  {
    "from": "THA",
    "to": "BHR",
    "value": 0.124961815
  },
  {
    "from": "THA",
    "to": "BRA",
    "value": 1.4840045309999998
  },
  {
    "from": "THA",
    "to": "BRN",
    "value": 0.149467638
  },
  {
    "from": "THA",
    "to": "CAN",
    "value": 1.933319359
  },
  {
    "from": "THA",
    "to": "CHE",
    "value": 8.008589845
  },
  {
    "from": "THA",
    "to": "CHL",
    "value": 0.455482462
  },
  {
    "from": "THA",
    "to": "CHN",
    "value": 30.36258425
  },
  {
    "from": "THA",
    "to": "CIV",
    "value": 0.103497292
  },
  {
    "from": "THA",
    "to": "CMR",
    "value": 0.14071873000000001
  },
  {
    "from": "THA",
    "to": "COL",
    "value": 0.236009686
  },
  {
    "from": "THA",
    "to": "CZE",
    "value": 0.8101527049999999
  },
  {
    "from": "THA",
    "to": "DEU",
    "value": 4.869674875
  },
  {
    "from": "THA",
    "to": "DNK",
    "value": 0.369692643
  },
  {
    "from": "THA",
    "to": "ECU",
    "value": 0.20493902
  },
  {
    "from": "THA",
    "to": "EGY",
    "value": 1.013011707
  },
  {
    "from": "THA",
    "to": "ESP",
    "value": 1.0789315
  },
  {
    "from": "THA",
    "to": "ETH",
    "value": 0.108246016
  },
  {
    "from": "THA",
    "to": "FIN",
    "value": 0.26580734
  },
  {
    "from": "THA",
    "to": "FRA",
    "value": 1.7600495120000001
  },
  {
    "from": "THA",
    "to": "GBR",
    "value": 3.1979485
  },
  {
    "from": "THA",
    "to": "GHA",
    "value": 0.114072748
  },
  {
    "from": "THA",
    "to": "GRC",
    "value": 0.149457011
  },
  {
    "from": "THA",
    "to": "HKG",
    "value": 11.648918414
  },
  {
    "from": "THA",
    "to": "HUN",
    "value": 0.6079542410000001
  },
  {
    "from": "THA",
    "to": "IDN",
    "value": 7.743080328
  },
  {
    "from": "THA",
    "to": "IND",
    "value": 5.460217281
  },
  {
    "from": "THA",
    "to": "IRL",
    "value": 0.540024304
  },
  {
    "from": "THA",
    "to": "IRN",
    "value": 0.133474541
  },
  {
    "from": "THA",
    "to": "IRQ",
    "value": 0.209100699
  },
  {
    "from": "THA",
    "to": "ISR",
    "value": 0.564188684
  },
  {
    "from": "THA",
    "to": "ITA",
    "value": 1.538469508
  },
  {
    "from": "THA",
    "to": "JOR",
    "value": 0.13605341
  },
  {
    "from": "THA",
    "to": "JPN",
    "value": 23.327969875
  },
  {
    "from": "THA",
    "to": "KEN",
    "value": 0.161880351
  },
  {
    "from": "THA",
    "to": "KHM",
    "value": 5.740321625
  },
  {
    "from": "THA",
    "to": "KOR",
    "value": 4.764856875
  },
  {
    "from": "THA",
    "to": "KWT",
    "value": 0.32576938
  },
  {
    "from": "THA",
    "to": "LAO",
    "value": 3.361731438
  },
  {
    "from": "THA",
    "to": "LBY",
    "value": 0.177983301
  },
  {
    "from": "THA",
    "to": "LKA",
    "value": 0.363260941
  },
  {
    "from": "THA",
    "to": "MAR",
    "value": 0.12544697900000001
  },
  {
    "from": "THA",
    "to": "MEX",
    "value": 3.514758386
  },
  {
    "from": "THA",
    "to": "MMR",
    "value": 3.833176688
  },
  {
    "from": "THA",
    "to": "MOZ",
    "value": 0.127798951
  },
  {
    "from": "THA",
    "to": "MYS",
    "value": 8.719802625
  },
  {
    "from": "THA",
    "to": "NER",
    "value": 0.1213395
  },
  {
    "from": "THA",
    "to": "NGA",
    "value": 0.28706793199999997
  },
  {
    "from": "THA",
    "to": "NLD",
    "value": 4.250846086
  },
  {
    "from": "THA",
    "to": "NOR",
    "value": 0.30661222600000004
  },
  {
    "from": "THA",
    "to": "NZL",
    "value": 1.4400331929999999
  },
  {
    "from": "THA",
    "to": "OMN",
    "value": 0.364395022
  },
  {
    "from": "THA",
    "to": "PAK",
    "value": 1.084096953
  },
  {
    "from": "THA",
    "to": "PER",
    "value": 0.33138496999999995
  },
  {
    "from": "THA",
    "to": "PHL",
    "value": 5.16478957
  },
  {
    "from": "THA",
    "to": "PNG",
    "value": 0.126500328
  },
  {
    "from": "THA",
    "to": "POL",
    "value": 0.632435969
  },
  {
    "from": "THA",
    "to": "PRT",
    "value": 0.184656043
  },
  {
    "from": "THA",
    "to": "QAT",
    "value": 0.349391352
  },
  {
    "from": "THA",
    "to": "ROU",
    "value": 0.177868674
  },
  {
    "from": "THA",
    "to": "RUS",
    "value": 0.9161008519999999
  },
  {
    "from": "THA",
    "to": "SAU",
    "value": 2.039975684
  },
  {
    "from": "THA",
    "to": "SEN",
    "value": 0.110233964
  },
  {
    "from": "THA",
    "to": "SGP",
    "value": 10.243104313
  },
  {
    "from": "THA",
    "to": "SVK",
    "value": 0.214326082
  },
  {
    "from": "THA",
    "to": "SWE",
    "value": 0.412689656
  },
  {
    "from": "THA",
    "to": "TUR",
    "value": 1.16154057
  },
  {
    "from": "THA",
    "to": "TWN",
    "value": 4.082223109
  },
  {
    "from": "THA",
    "to": "UKR",
    "value": 0.14424573300000001
  },
  {
    "from": "THA",
    "to": "USA",
    "value": 35.125062188
  },
  {
    "from": "THA",
    "to": "UZB",
    "value": 0.1104115
  },
  {
    "from": "THA",
    "to": "VNM",
    "value": 11.200372063
  },
  {
    "from": "THA",
    "to": "YEM",
    "value": 0.225369397
  },
  {
    "from": "THA",
    "to": "ZAF",
    "value": 2.0137805660000003
  },
  {
    "from": "TJK",
    "to": "CHE",
    "value": 0.779005313
  },
  {
    "from": "TJK",
    "to": "KAZ",
    "value": 0.152789586
  },
  {
    "from": "TJK",
    "to": "TUR",
    "value": 0.212305563
  },
  {
    "from": "TKM",
    "to": "CHN",
    "value": 5.3363521579999995
  },
  {
    "from": "TKM",
    "to": "ITA",
    "value": 0.105415907
  },
  {
    "from": "TKM",
    "to": "RUS",
    "value": 0.31499297499999995
  },
  {
    "from": "TKM",
    "to": "TUR",
    "value": 0.306010344
  },
  {
    "from": "TKM",
    "to": "UZB",
    "value": 0.372326266
  },
  {
    "from": "TTO",
    "to": "BRA",
    "value": 0.186906109
  },
  {
    "from": "TTO",
    "to": "BRB",
    "value": 0.196442906
  },
  {
    "from": "TTO",
    "to": "CAN",
    "value": 0.203313094
  },
  {
    "from": "TTO",
    "to": "CHL",
    "value": 0.146469422
  },
  {
    "from": "TTO",
    "to": "CHN",
    "value": 0.291527359
  },
  {
    "from": "TTO",
    "to": "COL",
    "value": 0.101075966
  },
  {
    "from": "TTO",
    "to": "DOM",
    "value": 0.214498055
  },
  {
    "from": "TTO",
    "to": "ESP",
    "value": 0.51197302
  },
  {
    "from": "TTO",
    "to": "FRA",
    "value": 0.167486914
  },
  {
    "from": "TTO",
    "to": "GBR",
    "value": 0.162997853
  },
  {
    "from": "TTO",
    "to": "GUY",
    "value": 0.271200156
  },
  {
    "from": "TTO",
    "to": "IND",
    "value": 0.15671511300000002
  },
  {
    "from": "TTO",
    "to": "JAM",
    "value": 0.13282586999999998
  },
  {
    "from": "TTO",
    "to": "KOR",
    "value": 0.10529292200000001
  },
  {
    "from": "TTO",
    "to": "MAR",
    "value": 0.166208287
  },
  {
    "from": "TTO",
    "to": "MEX",
    "value": 0.137817484
  },
  {
    "from": "TTO",
    "to": "MLT",
    "value": 0.103856421
  },
  {
    "from": "TTO",
    "to": "NLD",
    "value": 0.215628305
  },
  {
    "from": "TTO",
    "to": "USA",
    "value": 2.256357125
  },
  {
    "from": "TUN",
    "to": "AUT",
    "value": 0.114247553
  },
  {
    "from": "TUN",
    "to": "BEL",
    "value": 0.177013359
  },
  {
    "from": "TUN",
    "to": "CAN",
    "value": 0.11078785199999999
  },
  {
    "from": "TUN",
    "to": "CHE",
    "value": 0.205174532
  },
  {
    "from": "TUN",
    "to": "CHN",
    "value": 0.218823766
  },
  {
    "from": "TUN",
    "to": "CZE",
    "value": 0.20179317000000002
  },
  {
    "from": "TUN",
    "to": "DEU",
    "value": 1.94932516
  },
  {
    "from": "TUN",
    "to": "ESP",
    "value": 0.714161906
  },
  {
    "from": "TUN",
    "to": "FRA",
    "value": 4.025183707
  },
  {
    "from": "TUN",
    "to": "GBR",
    "value": 0.188757199
  },
  {
    "from": "TUN",
    "to": "HUN",
    "value": 0.108723275
  },
  {
    "from": "TUN",
    "to": "IND",
    "value": 0.11827288400000001
  },
  {
    "from": "TUN",
    "to": "ITA",
    "value": 2.356925047
  },
  {
    "from": "TUN",
    "to": "MAR",
    "value": 0.19742585999999998
  },
  {
    "from": "TUN",
    "to": "NLD",
    "value": 0.217921574
  },
  {
    "from": "TUN",
    "to": "POL",
    "value": 0.301448623
  },
  {
    "from": "TUN",
    "to": "RUS",
    "value": 0.12335881200000001
  },
  {
    "from": "TUN",
    "to": "SVK",
    "value": 0.138677223
  },
  {
    "from": "TUN",
    "to": "TUR",
    "value": 0.14480484799999999
  },
  {
    "from": "TUN",
    "to": "USA",
    "value": 0.56530342
  },
  {
    "from": "TUR",
    "to": "AFG",
    "value": 0.207703259
  },
  {
    "from": "TUR",
    "to": "AGO",
    "value": 0.18305748000000002
  },
  {
    "from": "TUR",
    "to": "ALB",
    "value": 0.48962525
  },
  {
    "from": "TUR",
    "to": "ARE",
    "value": 2.745553406
  },
  {
    "from": "TUR",
    "to": "ARG",
    "value": 0.180910858
  },
  {
    "from": "TUR",
    "to": "ARM",
    "value": 0.225150059
  },
  {
    "from": "TUR",
    "to": "AUS",
    "value": 0.770983814
  },
  {
    "from": "TUR",
    "to": "AUT",
    "value": 1.2720698160000001
  },
  {
    "from": "TUR",
    "to": "AZE",
    "value": 2.027432734
  },
  {
    "from": "TUR",
    "to": "BEL",
    "value": 3.582602313
  },
  {
    "from": "TUR",
    "to": "BEN",
    "value": 0.12173336500000001
  },
  {
    "from": "TUR",
    "to": "BGD",
    "value": 0.34086249599999996
  },
  {
    "from": "TUR",
    "to": "BGR",
    "value": 2.630890969
  },
  {
    "from": "TUR",
    "to": "BHR",
    "value": 0.186997156
  },
  {
    "from": "TUR",
    "to": "BIH",
    "value": 0.48170146399999997
  },
  {
    "from": "TUR",
    "to": "BLR",
    "value": 0.6610029080000001
  },
  {
    "from": "TUR",
    "to": "BRA",
    "value": 0.720516549
  },
  {
    "from": "TUR",
    "to": "CAN",
    "value": 1.114153098
  },
  {
    "from": "TUR",
    "to": "CHE",
    "value": 1.494844697
  },
  {
    "from": "TUR",
    "to": "CHL",
    "value": 0.304026528
  },
  {
    "from": "TUR",
    "to": "CHN",
    "value": 2.9313485
  },
  {
    "from": "TUR",
    "to": "CIV",
    "value": 0.307379842
  },
  {
    "from": "TUR",
    "to": "CMR",
    "value": 0.158669645
  },
  {
    "from": "TUR",
    "to": "COL",
    "value": 0.24493336300000002
  },
  {
    "from": "TUR",
    "to": "CYP",
    "value": 0.761480609
  },
  {
    "from": "TUR",
    "to": "CZE",
    "value": 1.296309949
  },
  {
    "from": "TUR",
    "to": "DEU",
    "value": 16.326615125
  },
  {
    "from": "TUR",
    "to": "DJI",
    "value": 0.31959249
  },
  {
    "from": "TUR",
    "to": "DNK",
    "value": 1.054867916
  },
  {
    "from": "TUR",
    "to": "DOM",
    "value": 0.15558925
  },
  {
    "from": "TUR",
    "to": "DZA",
    "value": 1.447504352
  },
  {
    "from": "TUR",
    "to": "EGY",
    "value": 3.307741938
  },
  {
    "from": "TUR",
    "to": "ESP",
    "value": 6.890963031
  },
  {
    "from": "TUR",
    "to": "EST",
    "value": 0.11689090399999999
  },
  {
    "from": "TUR",
    "to": "ETH",
    "value": 0.301951305
  },
  {
    "from": "TUR",
    "to": "FIN",
    "value": 0.423823576
  },
  {
    "from": "TUR",
    "to": "FRA",
    "value": 7.362306891
  },
  {
    "from": "TUR",
    "to": "GBR",
    "value": 12.726726781
  },
  {
    "from": "TUR",
    "to": "GEO",
    "value": 1.480026219
  },
  {
    "from": "TUR",
    "to": "GHA",
    "value": 0.452404735
  },
  {
    "from": "TUR",
    "to": "GIB",
    "value": 0.103714898
  },
  {
    "from": "TUR",
    "to": "GIN",
    "value": 0.135749973
  },
  {
    "from": "TUR",
    "to": "GRC",
    "value": 1.8154243589999999
  },
  {
    "from": "TUR",
    "to": "HKG",
    "value": 0.84497375
  },
  {
    "from": "TUR",
    "to": "HRV",
    "value": 0.417638937
  },
  {
    "from": "TUR",
    "to": "HTI",
    "value": 0.164233861
  },
  {
    "from": "TUR",
    "to": "HUN",
    "value": 1.4165561
  },
  {
    "from": "TUR",
    "to": "IDN",
    "value": 0.26340005099999997
  },
  {
    "from": "TUR",
    "to": "IND",
    "value": 1.523626
  },
  {
    "from": "TUR",
    "to": "IRL",
    "value": 0.781560327
  },
  {
    "from": "TUR",
    "to": "IRN",
    "value": 2.1405281090000003
  },
  {
    "from": "TUR",
    "to": "IRQ",
    "value": 9.139300828
  },
  {
    "from": "TUR",
    "to": "ISR",
    "value": 4.6742595389999995
  },
  {
    "from": "TUR",
    "to": "ITA",
    "value": 8.230670563
  },
  {
    "from": "TUR",
    "to": "JAM",
    "value": 0.131223106
  },
  {
    "from": "TUR",
    "to": "JOR",
    "value": 0.645922214
  },
  {
    "from": "TUR",
    "to": "JPN",
    "value": 0.51452232
  },
  {
    "from": "TUR",
    "to": "KAZ",
    "value": 1.003350848
  },
  {
    "from": "TUR",
    "to": "KEN",
    "value": 0.24861409299999998
  },
  {
    "from": "TUR",
    "to": "KGZ",
    "value": 0.419396467
  },
  {
    "from": "TUR",
    "to": "KOR",
    "value": 1.141633281
  },
  {
    "from": "TUR",
    "to": "KWT",
    "value": 0.6132323980000001
  },
  {
    "from": "TUR",
    "to": "LBN",
    "value": 0.944993969
  },
  {
    "from": "TUR",
    "to": "LBR",
    "value": 0.148389941
  },
  {
    "from": "TUR",
    "to": "LBY",
    "value": 1.651460449
  },
  {
    "from": "TUR",
    "to": "LTU",
    "value": 0.278329461
  },
  {
    "from": "TUR",
    "to": "LUX",
    "value": 0.127535189
  },
  {
    "from": "TUR",
    "to": "LVA",
    "value": 0.113823084
  },
  {
    "from": "TUR",
    "to": "MAR",
    "value": 2.198741246
  },
  {
    "from": "TUR",
    "to": "MDA",
    "value": 0.364166116
  },
  {
    "from": "TUR",
    "to": "MEX",
    "value": 0.575344428
  },
  {
    "from": "TUR",
    "to": "MHL",
    "value": 0.304671945
  },
  {
    "from": "TUR",
    "to": "MKD",
    "value": 0.433700264
  },
  {
    "from": "TUR",
    "to": "MLT",
    "value": 0.36514805499999997
  },
  {
    "from": "TUR",
    "to": "MNE",
    "value": 0.112760909
  },
  {
    "from": "TUR",
    "to": "MRT",
    "value": 0.13107106500000001
  },
  {
    "from": "TUR",
    "to": "MYS",
    "value": 0.415167316
  },
  {
    "from": "TUR",
    "to": "NGA",
    "value": 0.7095945309999999
  },
  {
    "from": "TUR",
    "to": "NLD",
    "value": 5.148000438
  },
  {
    "from": "TUR",
    "to": "NOR",
    "value": 0.787527996
  },
  {
    "from": "TUR",
    "to": "NZL",
    "value": 0.119690746
  },
  {
    "from": "TUR",
    "to": "OMN",
    "value": 0.46557230800000005
  },
  {
    "from": "TUR",
    "to": "PAK",
    "value": 0.631028973
  },
  {
    "from": "TUR",
    "to": "PAN",
    "value": 0.13955827499999998
  },
  {
    "from": "TUR",
    "to": "PER",
    "value": 0.250798609
  },
  {
    "from": "TUR",
    "to": "PHL",
    "value": 0.10819808900000001
  },
  {
    "from": "TUR",
    "to": "POL",
    "value": 3.764768355
  },
  {
    "from": "TUR",
    "to": "PRT",
    "value": 0.917411529
  },
  {
    "from": "TUR",
    "to": "PSE",
    "value": 0.36974772100000003
  },
  {
    "from": "TUR",
    "to": "QAT",
    "value": 0.99675916
  },
  {
    "from": "TUR",
    "to": "ROU",
    "value": 3.96255975
  },
  {
    "from": "TUR",
    "to": "RUS",
    "value": 4.499916859
  },
  {
    "from": "TUR",
    "to": "SAU",
    "value": 2.626131391
  },
  {
    "from": "TUR",
    "to": "SDN",
    "value": 0.374248395
  },
  {
    "from": "TUR",
    "to": "SEN",
    "value": 0.391810477
  },
  {
    "from": "TUR",
    "to": "SGP",
    "value": 0.410441086
  },
  {
    "from": "TUR",
    "to": "SOM",
    "value": 0.26449608799999996
  },
  {
    "from": "TUR",
    "to": "SRB",
    "value": 1.3965548540000001
  },
  {
    "from": "TUR",
    "to": "SVK",
    "value": 0.60557487
  },
  {
    "from": "TUR",
    "to": "SVN",
    "value": 1.682476656
  },
  {
    "from": "TUR",
    "to": "SWE",
    "value": 1.374622477
  },
  {
    "from": "TUR",
    "to": "SYR",
    "value": 1.419053813
  },
  {
    "from": "TUR",
    "to": "TGO",
    "value": 0.145939668
  },
  {
    "from": "TUR",
    "to": "THA",
    "value": 0.34678331300000004
  },
  {
    "from": "TUR",
    "to": "TJK",
    "value": 0.183735984
  },
  {
    "from": "TUR",
    "to": "TKM",
    "value": 0.7863489690000001
  },
  {
    "from": "TUR",
    "to": "TUN",
    "value": 0.9173386480000001
  },
  {
    "from": "TUR",
    "to": "TWN",
    "value": 0.317539691
  },
  {
    "from": "TUR",
    "to": "TZA",
    "value": 0.19969478
  },
  {
    "from": "TUR",
    "to": "UKR",
    "value": 2.2400724690000002
  },
  {
    "from": "TUR",
    "to": "USA",
    "value": 10.300311531
  },
  {
    "from": "TUR",
    "to": "UZB",
    "value": 1.1780863359999998
  },
  {
    "from": "TUR",
    "to": "VEN",
    "value": 0.23620907500000002
  },
  {
    "from": "TUR",
    "to": "VNM",
    "value": 0.274865156
  },
  {
    "from": "TUR",
    "to": "YEM",
    "value": 0.8347646280000001
  },
  {
    "from": "TUR",
    "to": "ZAF",
    "value": 0.593719578
  },
  {
    "from": "TWN",
    "to": "ARE",
    "value": 1.3057966410000001
  },
  {
    "from": "TWN",
    "to": "ARG",
    "value": 0.276477539
  },
  {
    "from": "TWN",
    "to": "AUS",
    "value": 3.39738925
  },
  {
    "from": "TWN",
    "to": "AUT",
    "value": 0.627436958
  },
  {
    "from": "TWN",
    "to": "BEL",
    "value": 1.386101352
  },
  {
    "from": "TWN",
    "to": "BGD",
    "value": 0.843996625
  },
  {
    "from": "TWN",
    "to": "BGR",
    "value": 0.125488538
  },
  {
    "from": "TWN",
    "to": "BRA",
    "value": 1.6314687730000001
  },
  {
    "from": "TWN",
    "to": "CAN",
    "value": 2.963295553
  },
  {
    "from": "TWN",
    "to": "CHE",
    "value": 1.190540347
  },
  {
    "from": "TWN",
    "to": "CHL",
    "value": 0.23581406400000002
  },
  {
    "from": "TWN",
    "to": "CHN",
    "value": 103.582916375
  },
  {
    "from": "TWN",
    "to": "COL",
    "value": 0.328548318
  },
  {
    "from": "TWN",
    "to": "CRI",
    "value": 0.10921424800000001
  },
  {
    "from": "TWN",
    "to": "CZE",
    "value": 0.795363367
  },
  {
    "from": "TWN",
    "to": "DEU",
    "value": 7.606187672
  },
  {
    "from": "TWN",
    "to": "DNK",
    "value": 0.476655129
  },
  {
    "from": "TWN",
    "to": "ECU",
    "value": 0.16448865799999998
  },
  {
    "from": "TWN",
    "to": "EGY",
    "value": 0.409777738
  },
  {
    "from": "TWN",
    "to": "ESP",
    "value": 1.2184172930000001
  },
  {
    "from": "TWN",
    "to": "FIN",
    "value": 0.299211874
  },
  {
    "from": "TWN",
    "to": "FRA",
    "value": 1.8143625479999999
  },
  {
    "from": "TWN",
    "to": "GBR",
    "value": 3.776024355
  },
  {
    "from": "TWN",
    "to": "GRC",
    "value": 0.140079183
  },
  {
    "from": "TWN",
    "to": "GTM",
    "value": 0.131239
  },
  {
    "from": "TWN",
    "to": "HKG",
    "value": 49.969461343999996
  },
  {
    "from": "TWN",
    "to": "HUN",
    "value": 0.684805207
  },
  {
    "from": "TWN",
    "to": "IDN",
    "value": 2.702133055
  },
  {
    "from": "TWN",
    "to": "IND",
    "value": 2.829550133
  },
  {
    "from": "TWN",
    "to": "IRL",
    "value": 0.464377952
  },
  {
    "from": "TWN",
    "to": "ISR",
    "value": 0.876206684
  },
  {
    "from": "TWN",
    "to": "ITA",
    "value": 1.811079173
  },
  {
    "from": "TWN",
    "to": "JOR",
    "value": 0.26896101099999997
  },
  {
    "from": "TWN",
    "to": "JPN",
    "value": 24.541859063
  },
  {
    "from": "TWN",
    "to": "KEN",
    "value": 0.15240364799999997
  },
  {
    "from": "TWN",
    "to": "KHM",
    "value": 0.750983274
  },
  {
    "from": "TWN",
    "to": "KOR",
    "value": 16.08323625
  },
  {
    "from": "TWN",
    "to": "KWT",
    "value": 0.12380762699999999
  },
  {
    "from": "TWN",
    "to": "LKA",
    "value": 0.34768727899999996
  },
  {
    "from": "TWN",
    "to": "LTU",
    "value": 0.10005309
  },
  {
    "from": "TWN",
    "to": "MAC",
    "value": 0.123538582
  },
  {
    "from": "TWN",
    "to": "MEX",
    "value": 6.034649158
  },
  {
    "from": "TWN",
    "to": "MMR",
    "value": 0.244642697
  },
  {
    "from": "TWN",
    "to": "MYS",
    "value": 10.078002531
  },
  {
    "from": "TWN",
    "to": "NGA",
    "value": 0.143452836
  },
  {
    "from": "TWN",
    "to": "NLD",
    "value": 5.832951523
  },
  {
    "from": "TWN",
    "to": "NOR",
    "value": 0.35341599900000004
  },
  {
    "from": "TWN",
    "to": "NZL",
    "value": 0.499436491
  },
  {
    "from": "TWN",
    "to": "PAK",
    "value": 0.501179466
  },
  {
    "from": "TWN",
    "to": "PER",
    "value": 0.264264609
  },
  {
    "from": "TWN",
    "to": "PHL",
    "value": 5.642100188
  },
  {
    "from": "TWN",
    "to": "POL",
    "value": 1.2094316920000001
  },
  {
    "from": "TWN",
    "to": "PRT",
    "value": 0.473807644
  },
  {
    "from": "TWN",
    "to": "ROU",
    "value": 0.222524952
  },
  {
    "from": "TWN",
    "to": "RUS",
    "value": 1.210449914
  },
  {
    "from": "TWN",
    "to": "SAU",
    "value": 1.0143464690000001
  },
  {
    "from": "TWN",
    "to": "SGP",
    "value": 24.215642938000002
  },
  {
    "from": "TWN",
    "to": "SVK",
    "value": 0.220736315
  },
  {
    "from": "TWN",
    "to": "SVN",
    "value": 0.13417870499999998
  },
  {
    "from": "TWN",
    "to": "SWE",
    "value": 0.660865785
  },
  {
    "from": "TWN",
    "to": "THA",
    "value": 5.754244438
  },
  {
    "from": "TWN",
    "to": "TUR",
    "value": 1.279825615
  },
  {
    "from": "TWN",
    "to": "UKR",
    "value": 0.169632503
  },
  {
    "from": "TWN",
    "to": "USA",
    "value": 54.816745358999995
  },
  {
    "from": "TWN",
    "to": "VNM",
    "value": 11.350928406
  },
  {
    "from": "TWN",
    "to": "ZAF",
    "value": 0.5377677319999999
  },
  {
    "from": "TZA",
    "to": "ARE",
    "value": 0.8655840429999999
  },
  {
    "from": "TZA",
    "to": "BGR",
    "value": 0.12364691400000001
  },
  {
    "from": "TZA",
    "to": "CHE",
    "value": 0.7963882090000001
  },
  {
    "from": "TZA",
    "to": "CHN",
    "value": 0.389008203
  },
  {
    "from": "TZA",
    "to": "ESP",
    "value": 0.212308072
  },
  {
    "from": "TZA",
    "to": "HKG",
    "value": 0.107394867
  },
  {
    "from": "TZA",
    "to": "IND",
    "value": 0.886740918
  },
  {
    "from": "TZA",
    "to": "KEN",
    "value": 0.242139254
  },
  {
    "from": "TZA",
    "to": "PAK",
    "value": 0.112140779
  },
  {
    "from": "TZA",
    "to": "UGA",
    "value": 0.733796115
  },
  {
    "from": "TZA",
    "to": "USA",
    "value": 0.117944023
  },
  {
    "from": "TZA",
    "to": "VNM",
    "value": 0.17427410200000001
  },
  {
    "from": "UGA",
    "to": "ARE",
    "value": 3.499268344
  },
  {
    "from": "UGA",
    "to": "COD",
    "value": 0.265252194
  },
  {
    "from": "UGA",
    "to": "DEU",
    "value": 0.104402
  },
  {
    "from": "UGA",
    "to": "ITA",
    "value": 0.14423164600000002
  },
  {
    "from": "UGA",
    "to": "KEN",
    "value": 0.407258727
  },
  {
    "from": "UGA",
    "to": "SSD",
    "value": 0.35723209
  },
  {
    "from": "UKR",
    "to": "ARE",
    "value": 0.494191316
  },
  {
    "from": "UKR",
    "to": "ARM",
    "value": 0.113410807
  },
  {
    "from": "UKR",
    "to": "AUT",
    "value": 0.600937906
  },
  {
    "from": "UKR",
    "to": "AZE",
    "value": 0.349622768
  },
  {
    "from": "UKR",
    "to": "BEL",
    "value": 0.5615092340000001
  },
  {
    "from": "UKR",
    "to": "BGD",
    "value": 0.354596416
  },
  {
    "from": "UKR",
    "to": "BGR",
    "value": 0.574298086
  },
  {
    "from": "UKR",
    "to": "BLR",
    "value": 1.340551672
  },
  {
    "from": "UKR",
    "to": "CAN",
    "value": 0.11945057099999999
  },
  {
    "from": "UKR",
    "to": "CHE",
    "value": 0.205182246
  },
  {
    "from": "UKR",
    "to": "CHN",
    "value": 7.2562565
  },
  {
    "from": "UKR",
    "to": "CZE",
    "value": 0.903769719
  },
  {
    "from": "UKR",
    "to": "DEU",
    "value": 2.117706125
  },
  {
    "from": "UKR",
    "to": "DNK",
    "value": 0.208801414
  },
  {
    "from": "UKR",
    "to": "DZA",
    "value": 0.35148325
  },
  {
    "from": "UKR",
    "to": "EGY",
    "value": 2.389095625
  },
  {
    "from": "UKR",
    "to": "ESP",
    "value": 1.28032025
  },
  {
    "from": "UKR",
    "to": "EST",
    "value": 0.116206189
  },
  {
    "from": "UKR",
    "to": "ETH",
    "value": 0.170678043
  },
  {
    "from": "UKR",
    "to": "FRA",
    "value": 0.604895063
  },
  {
    "from": "UKR",
    "to": "GBR",
    "value": 0.6843504840000001
  },
  {
    "from": "UKR",
    "to": "GEO",
    "value": 0.380319555
  },
  {
    "from": "UKR",
    "to": "GRC",
    "value": 0.18190910200000002
  },
  {
    "from": "UKR",
    "to": "HKG",
    "value": 0.109767024
  },
  {
    "from": "UKR",
    "to": "HUN",
    "value": 1.512399094
  },
  {
    "from": "UKR",
    "to": "IDN",
    "value": 0.909555
  },
  {
    "from": "UKR",
    "to": "IND",
    "value": 2.045459182
  },
  {
    "from": "UKR",
    "to": "IRL",
    "value": 0.100985254
  },
  {
    "from": "UKR",
    "to": "IRN",
    "value": 0.258839439
  },
  {
    "from": "UKR",
    "to": "IRQ",
    "value": 0.596933621
  },
  {
    "from": "UKR",
    "to": "ISR",
    "value": 0.562917047
  },
  {
    "from": "UKR",
    "to": "ITA",
    "value": 1.956367281
  },
  {
    "from": "UKR",
    "to": "JOR",
    "value": 0.215528344
  },
  {
    "from": "UKR",
    "to": "JPN",
    "value": 0.19701101199999999
  },
  {
    "from": "UKR",
    "to": "KAZ",
    "value": 0.344696286
  },
  {
    "from": "UKR",
    "to": "KOR",
    "value": 0.38178058600000003
  },
  {
    "from": "UKR",
    "to": "LBN",
    "value": 0.439801625
  },
  {
    "from": "UKR",
    "to": "LBY",
    "value": 0.32805975
  },
  {
    "from": "UKR",
    "to": "LTU",
    "value": 0.433911039
  },
  {
    "from": "UKR",
    "to": "LVA",
    "value": 0.251514264
  },
  {
    "from": "UKR",
    "to": "MAR",
    "value": 0.381727375
  },
  {
    "from": "UKR",
    "to": "MDA",
    "value": 0.667677375
  },
  {
    "from": "UKR",
    "to": "MYS",
    "value": 0.20124725
  },
  {
    "from": "UKR",
    "to": "NLD",
    "value": 1.8135164380000002
  },
  {
    "from": "UKR",
    "to": "PAK",
    "value": 0.574483453
  },
  {
    "from": "UKR",
    "to": "PHL",
    "value": 0.171825656
  },
  {
    "from": "UKR",
    "to": "POL",
    "value": 3.2634459380000003
  },
  {
    "from": "UKR",
    "to": "PRT",
    "value": 0.235554523
  },
  {
    "from": "UKR",
    "to": "QAT",
    "value": 0.13440078700000002
  },
  {
    "from": "UKR",
    "to": "ROU",
    "value": 1.0644675940000001
  },
  {
    "from": "UKR",
    "to": "RUS",
    "value": 2.957998016
  },
  {
    "from": "UKR",
    "to": "SAU",
    "value": 0.863767609
  },
  {
    "from": "UKR",
    "to": "SEN",
    "value": 0.106631311
  },
  {
    "from": "UKR",
    "to": "SGP",
    "value": 0.172868098
  },
  {
    "from": "UKR",
    "to": "SRB",
    "value": 0.147885293
  },
  {
    "from": "UKR",
    "to": "SVK",
    "value": 0.453119414
  },
  {
    "from": "UKR",
    "to": "THA",
    "value": 0.182862984
  },
  {
    "from": "UKR",
    "to": "TUN",
    "value": 0.414775656
  },
  {
    "from": "UKR",
    "to": "TUR",
    "value": 2.500236563
  },
  {
    "from": "UKR",
    "to": "USA",
    "value": 1.111591008
  },
  {
    "from": "UKR",
    "to": "UZB",
    "value": 0.30898826799999995
  },
  {
    "from": "UKR",
    "to": "VNM",
    "value": 0.216882863
  },
  {
    "from": "UKR",
    "to": "YEM",
    "value": 0.17272077
  },
  {
    "from": "URY",
    "to": "ARG",
    "value": 0.360507219
  },
  {
    "from": "URY",
    "to": "BRA",
    "value": 1.023051891
  },
  {
    "from": "URY",
    "to": "CHN",
    "value": 1.787091813
  },
  {
    "from": "URY",
    "to": "DEU",
    "value": 0.20059814199999998
  },
  {
    "from": "URY",
    "to": "DZA",
    "value": 0.210161922
  },
  {
    "from": "URY",
    "to": "GTM",
    "value": 0.115075331
  },
  {
    "from": "URY",
    "to": "IND",
    "value": 0.111573485
  },
  {
    "from": "URY",
    "to": "ITA",
    "value": 0.271303652
  },
  {
    "from": "URY",
    "to": "KOR",
    "value": 0.105293086
  },
  {
    "from": "URY",
    "to": "MEX",
    "value": 0.134424395
  },
  {
    "from": "URY",
    "to": "NLD",
    "value": 0.38703164500000004
  },
  {
    "from": "URY",
    "to": "PER",
    "value": 0.127838264
  },
  {
    "from": "URY",
    "to": "PRY",
    "value": 0.115584615
  },
  {
    "from": "URY",
    "to": "RUS",
    "value": 0.105115453
  },
  {
    "from": "URY",
    "to": "TUR",
    "value": 0.209272336
  },
  {
    "from": "URY",
    "to": "USA",
    "value": 0.5582836189999999
  },
  {
    "from": "USA",
    "to": "ABW",
    "value": 0.339323637
  },
  {
    "from": "USA",
    "to": "AFG",
    "value": 0.6028829109999999
  },
  {
    "from": "USA",
    "to": "AGO",
    "value": 0.453210923
  },
  {
    "from": "USA",
    "to": "ARE",
    "value": 13.874526375
  },
  {
    "from": "USA",
    "to": "ARG",
    "value": 4.958328688
  },
  {
    "from": "USA",
    "to": "ATG",
    "value": 0.26863234399999997
  },
  {
    "from": "USA",
    "to": "AUS",
    "value": 24.15567025
  },
  {
    "from": "USA",
    "to": "AUT",
    "value": 4.21428475
  },
  {
    "from": "USA",
    "to": "AZE",
    "value": 0.273645942
  },
  {
    "from": "USA",
    "to": "BEL",
    "value": 22.661947
  },
  {
    "from": "USA",
    "to": "BEN",
    "value": 0.21262312
  },
  {
    "from": "USA",
    "to": "BFA",
    "value": 0.213833867
  },
  {
    "from": "USA",
    "to": "BGD",
    "value": 1.7907330940000001
  },
  {
    "from": "USA",
    "to": "BGR",
    "value": 0.437530164
  },
  {
    "from": "USA",
    "to": "BHR",
    "value": 0.635368523
  },
  {
    "from": "USA",
    "to": "BHS",
    "value": 2.57304075
  },
  {
    "from": "USA",
    "to": "BIH",
    "value": 0.196439688
  },
  {
    "from": "USA",
    "to": "BLR",
    "value": 0.337597191
  },
  {
    "from": "USA",
    "to": "BLZ",
    "value": 0.361530453
  },
  {
    "from": "USA",
    "to": "BMU",
    "value": 0.41000285
  },
  {
    "from": "USA",
    "to": "BOL",
    "value": 0.485612109
  },
  {
    "from": "USA",
    "to": "BRA",
    "value": 29.276177
  },
  {
    "from": "USA",
    "to": "BRB",
    "value": 0.555724094
  },
  {
    "from": "USA",
    "to": "BRN",
    "value": 0.204774227
  },
  {
    "from": "USA",
    "to": "CAN",
    "value": 223.16091
  },
  {
    "from": "USA",
    "to": "CHE",
    "value": 19.676143531
  },
  {
    "from": "USA",
    "to": "CHL",
    "value": 10.68864825
  },
  {
    "from": "USA",
    "to": "CHN",
    "value": 122.21211
  },
  {
    "from": "USA",
    "to": "CIV",
    "value": 0.203730729
  },
  {
    "from": "USA",
    "to": "CMR",
    "value": 0.18981432699999998
  },
  {
    "from": "USA",
    "to": "COD",
    "value": 1.374626523
  },
  {
    "from": "USA",
    "to": "COG",
    "value": 0.14633875899999998
  },
  {
    "from": "USA",
    "to": "COL",
    "value": 11.07566525
  },
  {
    "from": "USA",
    "to": "CRI",
    "value": 5.491038875
  },
  {
    "from": "USA",
    "to": "CUB",
    "value": 0.172059133
  },
  {
    "from": "USA",
    "to": "CUW",
    "value": 0.29819288299999996
  },
  {
    "from": "USA",
    "to": "CYM",
    "value": 0.5715854220000001
  },
  {
    "from": "USA",
    "to": "CZE",
    "value": 3.3826669380000003
  },
  {
    "from": "USA",
    "to": "DEU",
    "value": 58.4119175
  },
  {
    "from": "USA",
    "to": "DJI",
    "value": 0.167463419
  },
  {
    "from": "USA",
    "to": "DMA",
    "value": 0.106080891
  },
  {
    "from": "USA",
    "to": "DNK",
    "value": 2.80081675
  },
  {
    "from": "USA",
    "to": "DOM",
    "value": 7.458554625
  },
  {
    "from": "USA",
    "to": "DZA",
    "value": 0.70581718
  },
  {
    "from": "USA",
    "to": "ECU",
    "value": 4.241715875
  },
  {
    "from": "USA",
    "to": "EGY",
    "value": 4.759165
  },
  {
    "from": "USA",
    "to": "ESP",
    "value": 13.5444465
  },
  {
    "from": "USA",
    "to": "EST",
    "value": 0.424690142
  },
  {
    "from": "USA",
    "to": "ETH",
    "value": 0.5522165
  },
  {
    "from": "USA",
    "to": "FIN",
    "value": 1.885322344
  },
  {
    "from": "USA",
    "to": "FRA",
    "value": 23.19211625
  },
  {
    "from": "USA",
    "to": "GBR",
    "value": 48.7617
  },
  {
    "from": "USA",
    "to": "GEO",
    "value": 0.630900667
  },
  {
    "from": "USA",
    "to": "GHA",
    "value": 0.787197539
  },
  {
    "from": "USA",
    "to": "GIB",
    "value": 0.790164896
  },
  {
    "from": "USA",
    "to": "GIN",
    "value": 0.12041946799999999
  },
  {
    "from": "USA",
    "to": "GRC",
    "value": 1.148216063
  },
  {
    "from": "USA",
    "to": "GRD",
    "value": 0.12210654300000001
  },
  {
    "from": "USA",
    "to": "GTM",
    "value": 5.99166075
  },
  {
    "from": "USA",
    "to": "GUY",
    "value": 0.677097156
  },
  {
    "from": "USA",
    "to": "HKG",
    "value": 22.087389531
  },
  {
    "from": "USA",
    "to": "HND",
    "value": 3.919871
  },
  {
    "from": "USA",
    "to": "HRV",
    "value": 0.335041469
  },
  {
    "from": "USA",
    "to": "HTI",
    "value": 0.9760198440000001
  },
  {
    "from": "USA",
    "to": "HUN",
    "value": 2.130872227
  },
  {
    "from": "USA",
    "to": "IDN",
    "value": 7.59285225
  },
  {
    "from": "USA",
    "to": "IND",
    "value": 26.711664
  },
  {
    "from": "USA",
    "to": "IRL",
    "value": 12.5161865
  },
  {
    "from": "USA",
    "to": "IRQ",
    "value": 0.7293473540000001
  },
  {
    "from": "USA",
    "to": "ISL",
    "value": 0.320803209
  },
  {
    "from": "USA",
    "to": "ISR",
    "value": 7.992448813
  },
  {
    "from": "USA",
    "to": "ITA",
    "value": 18.27399
  },
  {
    "from": "USA",
    "to": "JAM",
    "value": 1.731713313
  },
  {
    "from": "USA",
    "to": "JOR",
    "value": 1.3489275
  },
  {
    "from": "USA",
    "to": "JPN",
    "value": 63.054698
  },
  {
    "from": "USA",
    "to": "KAZ",
    "value": 0.835453641
  },
  {
    "from": "USA",
    "to": "KEN",
    "value": 0.40895982000000003
  },
  {
    "from": "USA",
    "to": "KHM",
    "value": 0.396027848
  },
  {
    "from": "USA",
    "to": "KNA",
    "value": 0.11996594199999999
  },
  {
    "from": "USA",
    "to": "KOR",
    "value": 53.185976
  },
  {
    "from": "USA",
    "to": "KWT",
    "value": 2.257774422
  },
  {
    "from": "USA",
    "to": "LBN",
    "value": 0.853672109
  },
  {
    "from": "USA",
    "to": "LBY",
    "value": 0.291968854
  },
  {
    "from": "USA",
    "to": "LCA",
    "value": 0.561160688
  },
  {
    "from": "USA",
    "to": "LKA",
    "value": 0.457369219
  },
  {
    "from": "USA",
    "to": "LTU",
    "value": 0.793072234
  },
  {
    "from": "USA",
    "to": "LUX",
    "value": 0.77439577
  },
  {
    "from": "USA",
    "to": "LVA",
    "value": 0.20697131200000002
  },
  {
    "from": "USA",
    "to": "MAC",
    "value": 0.271755642
  },
  {
    "from": "USA",
    "to": "MAR",
    "value": 2.19929225
  },
  {
    "from": "USA",
    "to": "MEX",
    "value": 200.382112
  },
  {
    "from": "USA",
    "to": "MHL",
    "value": 0.128960566
  },
  {
    "from": "USA",
    "to": "MKD",
    "value": 0.213196267
  },
  {
    "from": "USA",
    "to": "MLT",
    "value": 0.1349935
  },
  {
    "from": "USA",
    "to": "MMR",
    "value": 0.38434460200000004
  },
  {
    "from": "USA",
    "to": "MNG",
    "value": 0.225719546
  },
  {
    "from": "USA",
    "to": "MOZ",
    "value": 0.167503434
  },
  {
    "from": "USA",
    "to": "MRT",
    "value": 0.134947468
  },
  {
    "from": "USA",
    "to": "MYS",
    "value": 12.427545625
  },
  {
    "from": "USA",
    "to": "NAM",
    "value": 0.132949488
  },
  {
    "from": "USA",
    "to": "NER",
    "value": 0.26713056900000004
  },
  {
    "from": "USA",
    "to": "NGA",
    "value": 4.487960188
  },
  {
    "from": "USA",
    "to": "NIC",
    "value": 1.4635683130000001
  },
  {
    "from": "USA",
    "to": "NLD",
    "value": 43.152642
  },
  {
    "from": "USA",
    "to": "NOR",
    "value": 4.118621344
  },
  {
    "from": "USA",
    "to": "NZL",
    "value": 2.933424938
  },
  {
    "from": "USA",
    "to": "OMN",
    "value": 1.080345313
  },
  {
    "from": "USA",
    "to": "PAK",
    "value": 2.797482875
  },
  {
    "from": "USA",
    "to": "PAN",
    "value": 5.42877175
  },
  {
    "from": "USA",
    "to": "PER",
    "value": 6.888076
  },
  {
    "from": "USA",
    "to": "PHL",
    "value": 6.844437875
  },
  {
    "from": "USA",
    "to": "POL",
    "value": 5.427578438
  },
  {
    "from": "USA",
    "to": "PRT",
    "value": 1.4901545
  },
  {
    "from": "USA",
    "to": "PRY",
    "value": 1.015984531
  },
  {
    "from": "USA",
    "to": "PYF",
    "value": 0.148841255
  },
  {
    "from": "USA",
    "to": "QAT",
    "value": 2.973534199
  },
  {
    "from": "USA",
    "to": "ROU",
    "value": 0.9800299840000001
  },
  {
    "from": "USA",
    "to": "RUS",
    "value": 5.556275406
  },
  {
    "from": "USA",
    "to": "SAU",
    "value": 10.778790187999999
  },
  {
    "from": "USA",
    "to": "SEN",
    "value": 0.306344203
  },
  {
    "from": "USA",
    "to": "SGP",
    "value": 25.49053775
  },
  {
    "from": "USA",
    "to": "SLV",
    "value": 2.70656425
  },
  {
    "from": "USA",
    "to": "SRB",
    "value": 0.36450355900000003
  },
  {
    "from": "USA",
    "to": "SUR",
    "value": 0.24602338099999999
  },
  {
    "from": "USA",
    "to": "SVK",
    "value": 0.6144254379999999
  },
  {
    "from": "USA",
    "to": "SVN",
    "value": 0.496226818
  },
  {
    "from": "USA",
    "to": "SWE",
    "value": 4.318941813
  },
  {
    "from": "USA",
    "to": "SXM",
    "value": 0.31837985100000005
  },
  {
    "from": "USA",
    "to": "TCA",
    "value": 0.15071108600000002
  },
  {
    "from": "USA",
    "to": "TGO",
    "value": 0.328534328
  },
  {
    "from": "USA",
    "to": "THA",
    "value": 11.292021
  },
  {
    "from": "USA",
    "to": "TTO",
    "value": 2.183573625
  },
  {
    "from": "USA",
    "to": "TUN",
    "value": 0.412112813
  },
  {
    "from": "USA",
    "to": "TUR",
    "value": 10.666103
  },
  {
    "from": "USA",
    "to": "TWN",
    "value": 28.945646
  },
  {
    "from": "USA",
    "to": "TZA",
    "value": 0.199677383
  },
  {
    "from": "USA",
    "to": "UGA",
    "value": 0.120132073
  },
  {
    "from": "USA",
    "to": "UKR",
    "value": 2.148675313
  },
  {
    "from": "USA",
    "to": "URY",
    "value": 1.0399458129999999
  },
  {
    "from": "USA",
    "to": "UZB",
    "value": 0.236701955
  },
  {
    "from": "USA",
    "to": "VEN",
    "value": 1.0905627660000001
  },
  {
    "from": "USA",
    "to": "VGB",
    "value": 0.176025525
  },
  {
    "from": "USA",
    "to": "VNM",
    "value": 10.10698925
  },
  {
    "from": "USA",
    "to": "YEM",
    "value": 0.30873170299999997
  },
  {
    "from": "USA",
    "to": "ZAF",
    "value": 4.200796875
  },
  {
    "from": "USA",
    "to": "ZMB",
    "value": 0.109135759
  },
  {
    "from": "UZB",
    "to": "AFG",
    "value": 0.588074188
  },
  {
    "from": "UZB",
    "to": "CAN",
    "value": 0.106202836
  },
  {
    "from": "UZB",
    "to": "CHN",
    "value": 1.291891875
  },
  {
    "from": "UZB",
    "to": "GBR",
    "value": 6.061653195
  },
  {
    "from": "UZB",
    "to": "IRN",
    "value": 0.137409258
  },
  {
    "from": "UZB",
    "to": "KAZ",
    "value": 0.749797227
  },
  {
    "from": "UZB",
    "to": "KGZ",
    "value": 0.757304789
  },
  {
    "from": "UZB",
    "to": "PAK",
    "value": 0.102629347
  },
  {
    "from": "UZB",
    "to": "RUS",
    "value": 1.741795766
  },
  {
    "from": "UZB",
    "to": "TJK",
    "value": 0.315877395
  },
  {
    "from": "UZB",
    "to": "TUR",
    "value": 1.005691975
  },
  {
    "from": "UZB",
    "to": "UKR",
    "value": 0.159695105
  },
  {
    "from": "VEN",
    "to": "CHN",
    "value": 0.464774648
  },
  {
    "from": "VEN",
    "to": "ESP",
    "value": 0.30304980099999995
  },
  {
    "from": "VEN",
    "to": "IND",
    "value": 2.037899834
  },
  {
    "from": "VEN",
    "to": "ITA",
    "value": 0.184858246
  },
  {
    "from": "VEN",
    "to": "MYS",
    "value": 0.389069702
  },
  {
    "from": "VEN",
    "to": "USA",
    "value": 0.170422535
  },
  {
    "from": "VGB",
    "to": "CYP",
    "value": 0.422441438
  },
  {
    "from": "VGB",
    "to": "SYC",
    "value": 0.177872516
  },
  {
    "from": "VNM",
    "to": "ARE",
    "value": 4.46683857
  },
  {
    "from": "VNM",
    "to": "ARG",
    "value": 0.696708332
  },
  {
    "from": "VNM",
    "to": "AUS",
    "value": 4.045962125
  },
  {
    "from": "VNM",
    "to": "AUT",
    "value": 2.333815233
  },
  {
    "from": "VNM",
    "to": "BEL",
    "value": 1.721425188
  },
  {
    "from": "VNM",
    "to": "BGD",
    "value": 0.6930358590000001
  },
  {
    "from": "VNM",
    "to": "BRA",
    "value": 1.988964408
  },
  {
    "from": "VNM",
    "to": "CAN",
    "value": 5.162695008
  },
  {
    "from": "VNM",
    "to": "CHE",
    "value": 2.307768648
  },
  {
    "from": "VNM",
    "to": "CHL",
    "value": 0.946937761
  },
  {
    "from": "VNM",
    "to": "CHN",
    "value": 49.978408
  },
  {
    "from": "VNM",
    "to": "CIV",
    "value": 0.266888811
  },
  {
    "from": "VNM",
    "to": "COL",
    "value": 0.5672876459999999
  },
  {
    "from": "VNM",
    "to": "CRI",
    "value": 0.13603242999999998
  },
  {
    "from": "VNM",
    "to": "CZE",
    "value": 0.829391795
  },
  {
    "from": "VNM",
    "to": "DEU",
    "value": 8.021239781
  },
  {
    "from": "VNM",
    "to": "DNK",
    "value": 0.33637825699999996
  },
  {
    "from": "VNM",
    "to": "DZA",
    "value": 0.148078141
  },
  {
    "from": "VNM",
    "to": "ECU",
    "value": 0.17602404800000002
  },
  {
    "from": "VNM",
    "to": "EGY",
    "value": 0.500658137
  },
  {
    "from": "VNM",
    "to": "ESP",
    "value": 2.498366516
  },
  {
    "from": "VNM",
    "to": "FIN",
    "value": 0.294088853
  },
  {
    "from": "VNM",
    "to": "FRA",
    "value": 3.678252398
  },
  {
    "from": "VNM",
    "to": "GBR",
    "value": 5.006028336
  },
  {
    "from": "VNM",
    "to": "GHA",
    "value": 0.363446187
  },
  {
    "from": "VNM",
    "to": "GRC",
    "value": 0.255278523
  },
  {
    "from": "VNM",
    "to": "GTM",
    "value": 0.19366374
  },
  {
    "from": "VNM",
    "to": "HKG",
    "value": 13.730005
  },
  {
    "from": "VNM",
    "to": "HUN",
    "value": 1.005068442
  },
  {
    "from": "VNM",
    "to": "IDN",
    "value": 3.0328021019999998
  },
  {
    "from": "VNM",
    "to": "IND",
    "value": 5.378743938
  },
  {
    "from": "VNM",
    "to": "IRL",
    "value": 0.215592905
  },
  {
    "from": "VNM",
    "to": "IRQ",
    "value": 0.298680807
  },
  {
    "from": "VNM",
    "to": "ISR",
    "value": 0.5485295139999999
  },
  {
    "from": "VNM",
    "to": "ITA",
    "value": 3.2445255630000003
  },
  {
    "from": "VNM",
    "to": "JOR",
    "value": 0.180615696
  },
  {
    "from": "VNM",
    "to": "JPN",
    "value": 20.28308575
  },
  {
    "from": "VNM",
    "to": "KAZ",
    "value": 0.300721672
  },
  {
    "from": "VNM",
    "to": "KHM",
    "value": 4.391344375
  },
  {
    "from": "VNM",
    "to": "KOR",
    "value": 19.466427938000002
  },
  {
    "from": "VNM",
    "to": "KWT",
    "value": 0.201769739
  },
  {
    "from": "VNM",
    "to": "LAO",
    "value": 0.565559164
  },
  {
    "from": "VNM",
    "to": "LKA",
    "value": 0.257488914
  },
  {
    "from": "VNM",
    "to": "LUX",
    "value": 0.133814109
  },
  {
    "from": "VNM",
    "to": "LVA",
    "value": 0.204109117
  },
  {
    "from": "VNM",
    "to": "MAR",
    "value": 0.215046549
  },
  {
    "from": "VNM",
    "to": "MEX",
    "value": 5.220765774
  },
  {
    "from": "VNM",
    "to": "MMR",
    "value": 0.662576254
  },
  {
    "from": "VNM",
    "to": "MYS",
    "value": 3.619685063
  },
  {
    "from": "VNM",
    "to": "NGA",
    "value": 0.195232318
  },
  {
    "from": "VNM",
    "to": "NLD",
    "value": 7.091844613
  },
  {
    "from": "VNM",
    "to": "NOR",
    "value": 0.6843005940000001
  },
  {
    "from": "VNM",
    "to": "NZL",
    "value": 0.578965789
  },
  {
    "from": "VNM",
    "to": "PAK",
    "value": 0.447088939
  },
  {
    "from": "VNM",
    "to": "PAN",
    "value": 0.309135184
  },
  {
    "from": "VNM",
    "to": "PER",
    "value": 0.42497418
  },
  {
    "from": "VNM",
    "to": "PHL",
    "value": 3.59823
  },
  {
    "from": "VNM",
    "to": "POL",
    "value": 2.466018688
  },
  {
    "from": "VNM",
    "to": "PRT",
    "value": 0.373595244
  },
  {
    "from": "VNM",
    "to": "QAT",
    "value": 0.42910127600000003
  },
  {
    "from": "VNM",
    "to": "ROU",
    "value": 0.22892480799999998
  },
  {
    "from": "VNM",
    "to": "RUS",
    "value": 3.135922313
  },
  {
    "from": "VNM",
    "to": "SAU",
    "value": 0.649272923
  },
  {
    "from": "VNM",
    "to": "SGP",
    "value": 3.4482206090000003
  },
  {
    "from": "VNM",
    "to": "SLV",
    "value": 0.10015466199999999
  },
  {
    "from": "VNM",
    "to": "SRB",
    "value": 0.217079906
  },
  {
    "from": "VNM",
    "to": "SVK",
    "value": 1.328644441
  },
  {
    "from": "VNM",
    "to": "SVN",
    "value": 0.248843411
  },
  {
    "from": "VNM",
    "to": "SWE",
    "value": 1.290074709
  },
  {
    "from": "VNM",
    "to": "TGO",
    "value": 0.175736854
  },
  {
    "from": "VNM",
    "to": "THA",
    "value": 5.13787475
  },
  {
    "from": "VNM",
    "to": "TUR",
    "value": 1.2159930120000002
  },
  {
    "from": "VNM",
    "to": "TWN",
    "value": 4.821064531
  },
  {
    "from": "VNM",
    "to": "UKR",
    "value": 0.374105424
  },
  {
    "from": "VNM",
    "to": "USA",
    "value": 77.521113031
  },
  {
    "from": "VNM",
    "to": "ZAF",
    "value": 0.795254478
  },
  {
    "from": "YEM",
    "to": "ARE",
    "value": 0.125017061
  },
  {
    "from": "YEM",
    "to": "CHN",
    "value": 0.598632619
  },
  {
    "from": "YEM",
    "to": "SAU",
    "value": 0.173723791
  },
  {
    "from": "ZAF",
    "to": "AGO",
    "value": 0.34848762099999997
  },
  {
    "from": "ZAF",
    "to": "ARE",
    "value": 3.689999688
  },
  {
    "from": "ZAF",
    "to": "ARG",
    "value": 0.14350375
  },
  {
    "from": "ZAF",
    "to": "AUS",
    "value": 0.772285439
  },
  {
    "from": "ZAF",
    "to": "AUT",
    "value": 0.220638984
  },
  {
    "from": "ZAF",
    "to": "BEL",
    "value": 3.09531875
  },
  {
    "from": "ZAF",
    "to": "BGD",
    "value": 0.21245060200000002
  },
  {
    "from": "ZAF",
    "to": "BRA",
    "value": 0.615816047
  },
  {
    "from": "ZAF",
    "to": "BWA",
    "value": 3.433088375
  },
  {
    "from": "ZAF",
    "to": "CAN",
    "value": 1.396875656
  },
  {
    "from": "ZAF",
    "to": "CHE",
    "value": 2.512976336
  },
  {
    "from": "ZAF",
    "to": "CHN",
    "value": 11.8919095
  },
  {
    "from": "ZAF",
    "to": "CIV",
    "value": 0.109829473
  },
  {
    "from": "ZAF",
    "to": "COD",
    "value": 0.783439234
  },
  {
    "from": "ZAF",
    "to": "CZE",
    "value": 0.6474193789999999
  },
  {
    "from": "ZAF",
    "to": "DEU",
    "value": 6.911641625
  },
  {
    "from": "ZAF",
    "to": "ESP",
    "value": 0.9618334449999999
  },
  {
    "from": "ZAF",
    "to": "ETH",
    "value": 0.140025816
  },
  {
    "from": "ZAF",
    "to": "FIN",
    "value": 0.152817832
  },
  {
    "from": "ZAF",
    "to": "FRA",
    "value": 0.602889766
  },
  {
    "from": "ZAF",
    "to": "GBR",
    "value": 7.505284016
  },
  {
    "from": "ZAF",
    "to": "GHA",
    "value": 0.34953255200000005
  },
  {
    "from": "ZAF",
    "to": "HKG",
    "value": 1.918800141
  },
  {
    "from": "ZAF",
    "to": "IDN",
    "value": 0.530529203
  },
  {
    "from": "ZAF",
    "to": "IND",
    "value": 7.88435725
  },
  {
    "from": "ZAF",
    "to": "IRL",
    "value": 0.121362241
  },
  {
    "from": "ZAF",
    "to": "ISR",
    "value": 0.20014609400000002
  },
  {
    "from": "ZAF",
    "to": "ITA",
    "value": 1.2709162809999999
  },
  {
    "from": "ZAF",
    "to": "JPN",
    "value": 3.986354375
  },
  {
    "from": "ZAF",
    "to": "KEN",
    "value": 0.514944398
  },
  {
    "from": "ZAF",
    "to": "KOR",
    "value": 1.5192665
  },
  {
    "from": "ZAF",
    "to": "KWT",
    "value": 0.10199013700000001
  },
  {
    "from": "ZAF",
    "to": "LKA",
    "value": 0.189877639
  },
  {
    "from": "ZAF",
    "to": "LSO",
    "value": 1.0710399529999999
  },
  {
    "from": "ZAF",
    "to": "MDG",
    "value": 0.134744857
  },
  {
    "from": "ZAF",
    "to": "MEX",
    "value": 0.22775264499999998
  },
  {
    "from": "ZAF",
    "to": "MOZ",
    "value": 3.063260375
  },
  {
    "from": "ZAF",
    "to": "MUS",
    "value": 0.304998477
  },
  {
    "from": "ZAF",
    "to": "MWI",
    "value": 0.548545385
  },
  {
    "from": "ZAF",
    "to": "MYS",
    "value": 0.420919875
  },
  {
    "from": "ZAF",
    "to": "NAM",
    "value": 2.67197725
  },
  {
    "from": "ZAF",
    "to": "NGA",
    "value": 0.49511965
  },
  {
    "from": "ZAF",
    "to": "NLD",
    "value": 3.324194875
  },
  {
    "from": "ZAF",
    "to": "NOR",
    "value": 0.210160672
  },
  {
    "from": "ZAF",
    "to": "PAK",
    "value": 0.7902147340000001
  },
  {
    "from": "ZAF",
    "to": "POL",
    "value": 0.346664785
  },
  {
    "from": "ZAF",
    "to": "PRT",
    "value": 0.198052597
  },
  {
    "from": "ZAF",
    "to": "RUS",
    "value": 0.5960775309999999
  },
  {
    "from": "ZAF",
    "to": "SAU",
    "value": 0.7658192659999999
  },
  {
    "from": "ZAF",
    "to": "SEN",
    "value": 0.11838114500000001
  },
  {
    "from": "ZAF",
    "to": "SGP",
    "value": 0.566248938
  },
  {
    "from": "ZAF",
    "to": "SVN",
    "value": 0.152310438
  },
  {
    "from": "ZAF",
    "to": "SWE",
    "value": 0.16305313000000002
  },
  {
    "from": "ZAF",
    "to": "SWZ",
    "value": 1.146607781
  },
  {
    "from": "ZAF",
    "to": "THA",
    "value": 0.424790311
  },
  {
    "from": "ZAF",
    "to": "TUR",
    "value": 0.684210922
  },
  {
    "from": "ZAF",
    "to": "TWN",
    "value": 0.491169391
  },
  {
    "from": "ZAF",
    "to": "TZA",
    "value": 0.336154315
  },
  {
    "from": "ZAF",
    "to": "UGA",
    "value": 0.187242322
  },
  {
    "from": "ZAF",
    "to": "USA",
    "value": 10.24473
  },
  {
    "from": "ZAF",
    "to": "VNM",
    "value": 1.038800047
  },
  {
    "from": "ZAF",
    "to": "ZMB",
    "value": 1.770816766
  },
  {
    "from": "ZAF",
    "to": "ZWE",
    "value": 2.306954969
  },
  {
    "from": "ZMB",
    "to": "ARE",
    "value": 0.619884291
  },
  {
    "from": "ZMB",
    "to": "CHE",
    "value": 3.461225313
  },
  {
    "from": "ZMB",
    "to": "CHN",
    "value": 1.5260232660000002
  },
  {
    "from": "ZMB",
    "to": "COD",
    "value": 0.9374605779999999
  },
  {
    "from": "ZMB",
    "to": "EGY",
    "value": 0.159366976
  },
  {
    "from": "ZMB",
    "to": "IND",
    "value": 0.317541542
  },
  {
    "from": "ZMB",
    "to": "LUX",
    "value": 0.10381537699999999
  },
  {
    "from": "ZMB",
    "to": "MWI",
    "value": 0.148852723
  },
  {
    "from": "ZMB",
    "to": "NAM",
    "value": 1.34873707
  },
  {
    "from": "ZMB",
    "to": "SGP",
    "value": 0.91315008
  },
  {
    "from": "ZMB",
    "to": "UGA",
    "value": 0.14443506099999998
  },
  {
    "from": "ZMB",
    "to": "ZAF",
    "value": 0.19702600399999998
  },
  {
    "from": "ZMB",
    "to": "ZWE",
    "value": 0.111415508
  },
  {
    "from": "ZWE",
    "to": "ARE",
    "value": 1.9161622660000002
  },
  {
    "from": "ZWE",
    "to": "BEL",
    "value": 0.172358969
  },
  {
    "from": "ZWE",
    "to": "CHN",
    "value": 0.195139477
  },
  {
    "from": "ZWE",
    "to": "MOZ",
    "value": 0.367874813
  },
  {
    "from": "ZWE",
    "to": "UGA",
    "value": 0.331054551
  },
  {
    "from": "ZWE",
    "to": "ZAF",
    "value": 0.575909938
  }
];

// Network views require metadata for both endpoints; preserve the full extract above.
const COUNTRY_IDS = new Set(COUNTRIES.map(country => country.id));
const NETWORK_TRADE_FLOWS = TRADE_FLOWS.filter(flow =>
    COUNTRY_IDS.has(flow.from) && COUNTRY_IDS.has(flow.to));
const OMITTED_TRADE_FLOWS = TRADE_FLOWS.filter(flow =>
    !COUNTRY_IDS.has(flow.from) || !COUNTRY_IDS.has(flow.to));
const OMITTED_TRADE_VOLUME = OMITTED_TRADE_FLOWS.reduce((sum, flow) => sum + flow.value, 0);
